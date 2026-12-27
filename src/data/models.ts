import type { LocalModelSpec } from '../types';

/**
 * Curated open-source instruction-tuned small language models strictly under 4B parameters,
 * quantized to ONNX for direct in-browser execution via @huggingface/transformers (WebGPU / WASM).
 * No paid APIs and no cloud inference endpoints are used.
 */
export const LOCAL_MODELS: LocalModelSpec[] = [
  {
    id: 'smollm2-360m',
    label: 'SmolLM2 360M Instruct',
    shortName: 'SmolLM2 360M',
    huggingFaceId: 'onnx-community/SmolLM2-360M-Instruct-ONNX',
    parameters: '360M (0.36B)',
    parameterBillions: 0.36,
    license: 'Apache 2.0',
    approxDownloadMB: 270,
    quantization: 'q4',
    recommendedBackend: 'wasm',
    summary:
      'Smallest and fastest open-source model in this catalog. Ideal for laptops without dedicated GPUs or quick browser testing on CPU via WebAssembly.',
    ollamaEquivalent: 'smollm2:360m',
  },
  {
    id: 'qwen25-05b',
    label: 'Qwen2.5 0.5B Instruct',
    shortName: 'Qwen2.5 0.5B',
    huggingFaceId: 'onnx-community/Qwen2.5-0.5B-Instruct',
    parameters: '490M (0.49B)',
    parameterBillions: 0.49,
    license: 'Apache 2.0',
    approxDownloadMB: 380,
    quantization: 'q4',
    recommendedBackend: 'webgpu',
    summary:
      'Strong instruction following and structured citation adherence for its size. Balanced default for grounded question answering over academic syllabi.',
    ollamaEquivalent: 'qwen2.5:0.5b',
  },
  {
    id: 'qwen25-15b',
    label: 'Qwen2.5 1.5B Instruct',
    shortName: 'Qwen2.5 1.5B',
    huggingFaceId: 'onnx-community/Qwen2.5-1.5B-Instruct',
    parameters: '1.54B',
    parameterBillions: 1.54,
    license: 'Apache 2.0',
    approxDownloadMB: 1050,
    quantization: 'q4',
    recommendedBackend: 'webgpu',
    summary:
      'Highest comprehension accuracy under 2B parameters. Best choice when WebGPU hardware acceleration is available in Chrome or Edge.',
    ollamaEquivalent: 'qwen2.5:1.5b',
  },
];

export const DEFAULT_MODEL_ID = 'qwen25-05b';
