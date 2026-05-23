export interface Student {
  nisn: string;
  name: string;
  schoolClass: string;
}

export interface Question {
  id: number;
  number: number;
  stem: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D' | 'E';
    text: string;
  }[];
  correctAnswer: 'A' | 'B' | 'C' | 'D' | 'E';
  explanation: string;
}

export interface ExamSubject {
  id: string;
  title: string;
  description: string;
  category: string;
  durationMinutes: number;
  requiredToken: string;
  questions: Question[];
}

export interface AnswerState {
  selectedOption: 'A' | 'B' | 'C' | 'D' | 'E' | null;
  isDoubtful: boolean;
}

export type ExamStatus = 'LOGIN' | 'PORTAL' | 'INSTRUCTION' | 'TESTING' | 'SUBMITTED';
