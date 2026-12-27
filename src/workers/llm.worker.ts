/// <reference lib="webworker" />
import {
  env,
  pipeline,
  TextStreamer,
  type TextGenerationPipeline,
} from '@huggingface/transformers';

// Allow browser Cache API so downloaded model weights stay stored locally for offline reloads
env.allowLocalModels = false;
env.useBrowserCache = true;

interface LoadMessage {
  type: 'load';
  modelId: string;
  preferWebGPU: boolean;
}

interface GenerateMessage {
  type: 'generate';
  requestId: string;
  question: string;
  contextBlocks: { pageNumber: number; title: string; text: string }[];
  maxNewTokens?: number;
}

interface AbortMessage {
  type: 'abort';
}

type WorkerIncoming = LoadMessage | GenerateMessage | AbortMessage;

let generator: TextGenerationPipeline | null = null;
let loadedModelId: string | null = null;
let activeBackend: 'webgpu' | 'wasm' = 'wasm';
let shouldAbort = false;

async function detectWebGPU(): Promise<boolean> {
  try {
    const nav = self.navigator as Navigator & { gpu?: { requestAdapter: () => Promise<unknown> } };
    if (!nav.gpu) return false;
    const adapter = await nav.gpu.requestAdapter();
    return Boolean(adapter);
  } catch {
    return false;
  }
}

function post(payload: Record<string, unknown>) {
  self.postMessage(payload);
}

self.addEventListener('message', async (event: MessageEvent<WorkerIncoming>) => {
  const msg = event.data;

  if (msg.type === 'abort') {
    shouldAbort = true;
    return;
  }

  if (msg.type === 'load') {
    try {
      const hasWebGPU = msg.preferWebGPU && (await detectWebGPU());
      const device: 'webgpu' | 'wasm' = hasWebGPU ? 'webgpu' : 'wasm';
      activeBackend = device;

      post({
        type: 'status',
        status: 'loading',
        modelId: msg.modelId,
        backend: device,
        detail: `Initializing ${device.toUpperCase()} runtime…`,
      });

      // Dispose previous model instance cleanly when switching models
      if (generator && loadedModelId !== msg.modelId) {
        try {
          if (typeof generator.dispose === 'function') {
            await generator.dispose();
          }
        } catch {
          // Ignore disposal errors
        }
        generator = null;
      }

      const progressCallback = (data: {
        status?: string;
        file?: string;
        progress?: number;
        loaded?: number;
        total?: number;
      }) => {
        if (data.file && typeof data.progress === 'number') {
          post({
            type: 'progress',
            file: data.file,
            progress: Math.round(data.progress),
            loaded: data.loaded,
            total: data.total,
            status: data.status || 'downloading',
          });
        } else if (data.status === 'initiate' && data.file) {
          post({
            type: 'progress',
            file: data.file,
            progress: 0,
            status: 'initiate',
          });
        } else if (data.status === 'done' && data.file) {
          post({
            type: 'progress',
            file: data.file,
            progress: 100,
            status: 'done',
          });
        }
      };

      try {
        generator = (await pipeline('text-generation', msg.modelId, {
          dtype: 'q4',
          device,
          progress_callback: progressCallback,
        })) as unknown as TextGenerationPipeline;
      } catch (primaryErr) {
        // Automatic fallback from WebGPU to WASM if adapter rejects quantized kernels
        if (device === 'webgpu') {
          activeBackend = 'wasm';
          post({
            type: 'status',
            status: 'loading',
            modelId: msg.modelId,
            backend: 'wasm',
            detail: 'WebGPU unavailable for this model — switching to CPU WebAssembly…',
          });
          generator = (await pipeline('text-generation', msg.modelId, {
            dtype: 'q4',
            device: 'wasm',
            progress_callback: progressCallback,
          })) as unknown as TextGenerationPipeline;
        } else {
          throw primaryErr;
        }
      }

      loadedModelId = msg.modelId;
      post({
        type: 'status',
        status: 'ready',
        modelId: msg.modelId,
        backend: activeBackend,
        detail: `Loaded locally on ${activeBackend.toUpperCase()}`,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load local model weights.';
      post({
        type: 'status',
        status: 'error',
        modelId: msg.modelId,
        backend: activeBackend,
        error: message,
      });
    }
    return;
  }

  if (msg.type === 'generate') {
    if (!generator) {
      post({
        type: 'error',
        requestId: msg.requestId,
        error: 'No local model is loaded yet.',
      });
      return;
    }

    shouldAbort = false;
    const startedAt = performance.now();
    let streamed = '';
    let tokenCount = 0;

    try {
      const formattedContext = msg.contextBlocks
        .map((blk) => `[Page ${blk.pageNumber} — ${blk.title}]\n${blk.text.slice(0, 750)}`)
        .join('\n\n');

      const messages = [
        {
          role: 'system',
          content:
            'You are a careful academic document assistant running offline. Answer strictly using ONLY the provided document excerpts. Keep answers concise (3 to 6 sentences or short bullet lines) and cite page numbers inline like [p. 5] or [p. 35]. If the answer is not in the excerpts, say so plainly.',
        },
        {
          role: 'user',
          content: `Document excerpts:\n${formattedContext}\n\nQuestion: ${msg.question}`,
        },
      ];

      const streamer = new TextStreamer(generator.tokenizer, {
        skip_prompt: true,
        skip_special_tokens: true,
        callback_function: (text: string) => {
          if (shouldAbort) return;
          streamed += text;
          tokenCount += 1;
          post({
            type: 'token',
            requestId: msg.requestId,
            text,
            fullText: streamed,
            tokenCount,
          });
        },
      });

      await generator(messages, {
        max_new_tokens: msg.maxNewTokens ?? 260,
        do_sample: false,
        repetition_penalty: 1.08,
        streamer,
      });

      const latencyMs = Math.round(performance.now() - startedAt);
      post({
        type: 'done',
        requestId: msg.requestId,
        fullText: streamed.trim(),
        latencyMs,
        tokenCount,
        backend: activeBackend,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Local inference failed.';
      post({
        type: 'error',
        requestId: msg.requestId,
        error: message,
      });
    }
  }
});
