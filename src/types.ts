export interface DocumentPage {
  pageNumber: number;
  section: string;
  title: string;
  text: string;
  tableData?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface LoadedDocument {
  id: string;
  title: string;
  subtitle: string;
  sourceLabel: string;
  totalPages: number;
  pages: DocumentPage[];
  isCustomUpload: boolean;
  fileSizeBytes?: number;
}

export interface PassageChunk {
  id: string;
  pageNumber: number;
  section: string;
  title: string;
  text: string;
  startOffset: number;
  endOffset: number;
}

export interface RetrievedCitation {
  rank: number;
  chunkId: string;
  pageNumber: number;
  section: string;
  title: string;
  excerpt: string;
  fullText: string;
  score: number;
  matchedTerms: string[];
}

export type AnswerMode = 'local-llm' | 'extractive';

export interface QAMessage {
  id: string;
  question: string;
  answer: string;
  citations: RetrievedCitation[];
  mode: AnswerMode;
  modelName: string;
  backendLabel: string;
  latencyMs: number;
  tokenCount?: number;
  createdAt: number;
  error?: string;
}

export interface LocalModelSpec {
  id: string;
  label: string;
  shortName: string;
  huggingFaceId: string;
  parameters: string;
  parameterBillions: number;
  license: string;
  approxDownloadMB: number;
  quantization: string;
  recommendedBackend: 'webgpu' | 'wasm';
  summary: string;
  ollamaEquivalent: string;
}

export type ModelStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface DownloadProgressFile {
  file: string;
  progress: number;
  loaded?: number;
  total?: number;
  status: string;
}

export type ActiveTab = 'home' | 'assistant' | 'document' | 'evaluate' | 'universities' | 'model';
