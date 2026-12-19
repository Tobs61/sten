export type SectionId =
  | 'prerequisites'
  | 'frontend'
  | 'backend'
  | 'services'
  | 'desktop'
  | 'build'
  | 'ship';

export interface CodeBlock {
  filename: string;
  language: string;
  code: string;
  explanation: string;
}

export interface LessonStep {
  title: string;
  body: string;
  code?: CodeBlock;
}

export interface CommonMistake {
  mistake: string;
  whyItBreaks: string;
  fix: string;
}

export interface Lesson {
  id: string;
  number: string;
  title: string;
  sectionId: SectionId;
  sectionLabel: string;
  readTime: string;
  difficulty: 'Beginner' | 'Intermediate';
  tagline: string;
  plainEnglish: string;
  whyItMatters: string;
  prerequisites: string[];
  steps: LessonStep[];
  commonMistake: CommonMistake;
}

export interface SectionMeta {
  id: SectionId;
  number: string;
  title: string;
  description: string;
}
