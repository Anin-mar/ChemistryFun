export type CurriculumId = 'merdeka' | 'ap' | 'ib' | 'cambridge';
export type Grade = 10 | 11 | 12;
export type Semester = 1 | 2;
export type Difficulty = 'Foundational' | 'Intermediate' | 'Advanced';
export type Language = 'en' | 'id';
export type MisconceptionTag = 'SUBSCRIPT_EDIT' | 'UNBALANCED_ATOMS' | 'RATIO_FLIP' | 'SIGN_ERROR' | 'UNIT_MISMATCH' | 'CONCEPT_CHECK';
export type VisualKind = 'balance' | 'shell' | 'energy' | 'moles' | 'ph';
export interface VisualSpec { kind: VisualKind; accent: string; }
export interface Bilingual { en: string; id: string; }
export interface Question { id: string; prompt: Bilingual; options: Bilingual[]; answer: number; explanation: Bilingual; misconception: MisconceptionTag; }
export interface TopicNode { id: string; title: Bilingual; description: Bilingual; grade: Grade; semester: Semester; difficulty: Difficulty; prerequisites: string[]; visual: VisualSpec; playable: boolean; scope: 'verified' | 'starter'; questions: Question[]; }
export interface Curriculum { id: CurriculumId; name: Bilingual; short: string; note: Bilingual; topics: TopicNode[]; }
