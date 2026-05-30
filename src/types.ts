export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ActivityData {
  teamNames: string;
  lessonTitle: string;
  coText: string;
  debateAnswers: string[];
}
