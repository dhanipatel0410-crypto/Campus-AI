import type { LoadedDocument } from '../types';
import { AICTE_PAGES_PART_1 } from './aictePart1';
import { AICTE_PAGES_PART_2 } from './aictePart2';

export const AICTE_CURRICULUM_DOC: LoadedDocument = {
  id: 'aicte-ai-ds-48p',
  title: 'AICTE Model Curriculum — B.Tech in AI & Data Science',
  subtitle: 'All India Council for Technical Education · 4-Year Undergraduate Framework (163 Credits)',
  sourceLabel: 'Public curriculum reference · 48 pages',
  totalPages: AICTE_PAGES_PART_1.length + AICTE_PAGES_PART_2.length,
  pages: [...AICTE_PAGES_PART_1, ...AICTE_PAGES_PART_2],
  isCustomUpload: false,
};

export const SUGGESTED_QUESTIONS: string[] = [
  'How are the 163 total credits distributed across course categories?',
  'What is the passing threshold and CIE/ESE weightage for theory and lab courses?',
  'What topics are covered in Retrieval-Augmented Generation (RAG) and NLP?',
  'Which small language models under 4B parameters are recommended for local capstones?',
  'What are the mandatory internship durations and SWAYAM/MOOC credit limits?',
  'What does the NEP-2020 exit pathway require after Year 2 and Year 3?',
];
