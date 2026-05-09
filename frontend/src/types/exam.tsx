export interface Question {
  id: number;
  domain: string;
  stem: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOptionIndex: number;
  explanation: string;
}

export interface ActiveSession {
  mode: 'BLITZ' | 'DOMAIN' | 'MOCK';
  domain?: string;
  questions: Question[];
  currentIdx: number;
  answers: { [key: number]: number }; // questionIndex -> selectedOptionIndex
  startTime: Date;
  strikes: number;
}

export interface ReviewItem {
  stem: string;
  options: string[];
  userAnswerIndex: number;
  correctAnswerIndex: number;
  explanation: string;
  isCorrect: boolean;
}

export interface ReviewData {
  score: number;
  totalItems: number;
  spEarned: number;
  items: ReviewItem[];
  isAutoSubmit: boolean;
}

export interface ProfileData {
  fullName: string;
  email: string;
  profilePhoto: string;
}