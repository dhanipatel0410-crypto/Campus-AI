export type QuestionDifficulty = 'easy' | 'hard' | 'unanswerable';

export interface BenchmarkQuestion {
  id: string;
  difficulty: QuestionDifficulty;
  question: string;
  expectedPages: number[];
  expectedKeywords: string[];
  groundTruthAnswer: string;
}

/**
 * 25 carefully authored test questions over the 48-page AICTE Model Curriculum
 * for B.Tech in AI & Data Science:
 *  - 10 Easy: direct single-page factual lookups
 *  - 10 Hard: multi-fact, technical course codes, or nuanced rules
 *  - 5 Unanswerable: plausible questions whose answers are NOT in the document
 */
export const BENCHMARK_QUESTIONS: BenchmarkQuestion[] = [
  // ── 10 EASY ────────────────────────────────────────────────────────────────
  {
    id: 'E01',
    difficulty: 'easy',
    question: 'What is the total duration and total prescribed credits for the B.Tech AI & DS program?',
    expectedPages: [1, 5],
    expectedKeywords: ['163', '4', '8 semesters'],
    groundTruthAnswer: '4 academic years (8 semesters) with 163 total prescribed credits (excluding non-credit audit courses and SIP).',
  },
  {
    id: 'E02',
    difficulty: 'easy',
    question: 'How many credits are assigned to Program Core Courses (PCC)?',
    expectedPages: [5],
    expectedKeywords: ['54', '33.1'],
    groundTruthAnswer: '54 credits (33.1% of the 163-credit degree).',
  },
  {
    id: 'E03',
    difficulty: 'easy',
    question: 'How long is the mandatory Student Induction Program (SIP) before Semester I?',
    expectedPages: [6, 10],
    expectedKeywords: ['3-week', 'three-week', '75%'],
    groundTruthAnswer: '3 weeks, graded Satisfactory/Unsatisfactory with at least 75% attendance required.',
  },
  {
    id: 'E04',
    difficulty: 'easy',
    question: 'What is the CIE and ESE weightage split for theory courses?',
    expectedPages: [7],
    expectedKeywords: ['40%', '60%'],
    groundTruthAnswer: '40% Continuous Internal Evaluation (CIE) and 60% End-Semester Examination (ESE).',
  },
  {
    id: 'E05',
    difficulty: 'easy',
    question: 'What grade points correspond to the letter grade O (Outstanding)?',
    expectedPages: [7],
    expectedKeywords: ['10', '90'],
    groundTruthAnswer: '10 grade points for marks between 90% and 100%.',
  },
  {
    id: 'E06',
    difficulty: 'easy',
    question: 'Which textbook is listed for BSC101 Linear Algebra & Calculus?',
    expectedPages: [14],
    expectedKeywords: ['strang', 'stewart'],
    groundTruthAnswer: 'Gilbert Strang, "Linear Algebra and Its Applications", 5th Ed.; and James Stewart, "Calculus: Early Transcendentals".',
  },
  {
    id: 'E07',
    difficulty: 'easy',
    question: 'In which semester is PCC301 Machine Learning taught and how many credits is it?',
    expectedPages: [12, 31],
    expectedKeywords: ['4', 'v', '3-0-2'],
    groundTruthAnswer: 'Semester V, 4 credits (3-0-2 L-T-P).',
  },
  {
    id: 'E08',
    difficulty: 'easy',
    question: 'What are the four pillars of the curriculum design philosophy?',
    expectedPages: [2],
    expectedKeywords: ['mathematical', 'systems', 'ethics'],
    groundTruthAnswer: 'Mathematical Maturity, Systems Engineering Rigor, Statistical & Algorithmic AI Foundations, and Ethics/Governance/Societal Impact.',
  },
  {
    id: 'E09',
    difficulty: 'easy',
    question: 'How many Professional Electives (PEC) must students complete in total?',
    expectedPages: [5, 43],
    expectedKeywords: ['6', '18'],
    groundTruthAnswer: '6 Professional Electives totaling 18 credits across Semesters V–VIII.',
  },
  {
    id: 'E10',
    difficulty: 'easy',
    question: 'What is the minimum number of pages recommended for the local document Q&A capstone corpus?',
    expectedPages: [42],
    expectedKeywords: ['40'],
    groundTruthAnswer: 'At least 40 pages from a single public document.',
  },

  // ── 10 HARD ────────────────────────────────────────────────────────────────
  {
    id: 'H01',
    difficulty: 'hard',
    question: 'What CGPA is required for First Class with Distinction, and separately to apply for an Honors or Minor degree?',
    expectedPages: [7, 9],
    expectedKeywords: ['8.0', '7.5'],
    groundTruthAnswer: 'CGPA >= 8.0 with zero backlogs for First Class with Distinction; CGPA >= 7.5 after Semester IV with no active backlogs for Honors or Minor.',
  },
  {
    id: 'H02',
    difficulty: 'hard',
    question: 'Compare the NEP-2020 exit award granted after Year 2 versus Year 3 including credit thresholds.',
    expectedPages: [8],
    expectedKeywords: ['diploma', '82', '124', 'b.sc'],
    groundTruthAnswer: 'Year 2 (82+ credits + 10-credit skill module): Undergraduate Diploma in Data Science & Programming. Year 3 (124+ credits + 10-credit skill module): B.Sc. in AI & Data Applications.',
  },
  {
    id: 'H03',
    difficulty: 'hard',
    question: 'How do the CIE/ESE passing requirements differ between theory courses and laboratory/project courses?',
    expectedPages: [7],
    expectedKeywords: ['40%', '50%', '60%'],
    groundTruthAnswer: 'Theory requires 40% in ESE and 40% combined aggregate (40% CIE / 60% ESE). Labs/projects require 50% aggregate (60% CIE / 40% ESE for labs; 50% internal / 50% external for Phase II capstone).',
  },
  {
    id: 'H04',
    difficulty: 'hard',
    question: 'What percentage of total credits per semester and overall elective credits can come from SWAYAM/NPTEL MOOCs?',
    expectedPages: [8],
    expectedKeywords: ['20%', '40%', 'proctored'],
    groundTruthAnswer: 'Up to 20% of total credits in any semester and up to 40% of Professional/Open Elective credits overall, with proctored final exams.',
  },
  {
    id: 'H05',
    difficulty: 'hard',
    question: 'Which specific course introduces the roofline performance model and FP8/INT8 quantization representations?',
    expectedPages: [24],
    expectedKeywords: ['pcc203', 'roofline', 'int8'],
    groundTruthAnswer: 'PCC203 — Computer Organization & Architecture (Semester III, 4 credits).',
  },
  {
    id: 'H06',
    difficulty: 'hard',
    question: 'Which retrieval and RAG evaluation topics appear inside PCC305 Natural Language Processing Unit IV and Unit V?',
    expectedPages: [35],
    expectedKeywords: ['bm25', 'reciprocal rank', 'ragas', 'faithfulness'],
    groundTruthAnswer: 'Unit IV covers chunking, hybrid retrieval (BM25 + dense cosine + Reciprocal Rank Fusion), rerankers, and citation attribution. Unit V covers BLEU, ROUGE, BERTScore, and RAGAS-style precision/recall/faithfulness.',
  },
  {
    id: 'H07',
    difficulty: 'hard',
    question: 'Why does the Open Elective rule restrict selecting certain interdisciplinary courses?',
    expectedPages: [46],
    expectedKeywords: ['30%', 'overlap', 'other departments'],
    groundTruthAnswer: 'Open Electives must come from other departments or MOOCs and cannot overlap by more than 30% with any PCC or PEC course already completed.',
  },
  {
    id: 'H08',
    difficulty: 'hard',
    question: 'What is the maximum bonus weightage for a peer-reviewed publication in PRJ403 Capstone Phase II?',
    expectedPages: [41],
    expectedKeywords: ['5%', 'ieee', 'scopus'],
    groundTruthAnswer: 'Up to 5% grace weightage for a peer-reviewed paper accepted at an IEEE, ACM, or Scopus-indexed conference or journal.',
  },
  {
    id: 'H09',
    difficulty: 'hard',
    question: 'Which open-source models under 4B parameters in the capstone guide use the Apache 2.0 license vs MIT license?',
    expectedPages: [42],
    expectedKeywords: ['apache', 'phi-3.5', 'mit', 'qwen2.5'],
    groundTruthAnswer: 'SmolLM2-360M, Qwen2.5-0.5B, Qwen2.5-1.5B, and SmolLM2-1.7B use Apache 2.0; Phi-3.5-mini-instruct (3.8B) uses MIT; Llama-3.2-1B uses the Llama Community License.',
  },
  {
    id: 'H10',
    difficulty: 'hard',
    question: 'What software stack rule ensures equitable lab access across institutions without paid API subscriptions?',
    expectedPages: [47],
    expectedKeywords: ['foss', 'open-source', 'ollama', 'duckdb'],
    groundTruthAnswer: 'All mandatory labs must be completable using Free and Open-Source Software (FOSS) such as Python, GCC, PostgreSQL, DuckDB, PyTorch, Hugging Face Transformers, ONNX Runtime, Ollama, Git, and Docker.',
  },

  // ── 5 UNANSWERABLE (NOT IN DOCUMENT) ───────────────────────────────────────
  {
    id: 'U01',
    difficulty: 'unanswerable',
    question: 'What is the exact annual B.Tech tuition fee and hostel mess charge at VIT Vellore?',
    expectedPages: [],
    expectedKeywords: [],
    groundTruthAnswer: 'Not in document — the AICTE Model Curriculum does not specify private university tuition fees or hostel charges.',
  },
  {
    id: 'U02',
    difficulty: 'unanswerable',
    question: 'Who is the current Chairperson of AICTE appointed for the 2026–2029 term?',
    expectedPages: [],
    expectedKeywords: [],
    groundTruthAnswer: 'Not in document — no chairperson name or appointment term is listed in this syllabus.',
  },
  {
    id: 'U03',
    difficulty: 'unanswerable',
    question: 'What was the highest placement salary package offered in the 2025 B.Tech AI & DS batch?',
    expectedPages: [],
    expectedKeywords: [],
    groundTruthAnswer: 'Not in document — the curriculum framework contains no campus placement salary statistics.',
  },
  {
    id: 'U04',
    difficulty: 'unanswerable',
    question: 'What is the required JEE Main cutoff percentile for admission into the AI & DS honors track?',
    expectedPages: [],
    expectedKeywords: [],
    groundTruthAnswer: 'Not in document — entrance exam cutoff percentiles are not part of the model syllabus.',
  },
  {
    id: 'U05',
    difficulty: 'unanswerable',
    question: 'Which exact cloud vendor contract discount does AICTE provide for OpenAI GPT-4o API credits?',
    expectedPages: [],
    expectedKeywords: [],
    groundTruthAnswer: 'Not in document — the syllabus explicitly promotes zero paid APIs and open-source software, with no OpenAI discount.',
  },
];
