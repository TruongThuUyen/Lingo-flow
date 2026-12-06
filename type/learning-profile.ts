export type QuestionType = 'MULTIPLE_CHOICE' | 'TRUE_FALSE' | 'FILL_IN_THE_BLANK' | 'SHORT_ANSWER';

export interface QuestionOption {
  id: string;
  content: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  content: string;
  options?: QuestionOption[];
  correctAnswer: string | string[];
  explanation?: string;
  points: number;
}

export interface UserAnswer {
  questionId: string;
  answer: string | string[];
  isCorrect: boolean;
  earnedPoints: number;
}

export type TestStatus = 'GENERATED' | 'COMPLETED';

export type TestType = 'Pre_TEST' | 'POST_TEST';

/**
 * @entity `test_definitions`
 */
export interface TestDefinitionEntity {
  id: string;
  learningPathId: string;
  questions: Question[];
  totalQuestions: number;
  status: TestStatus;
  testType: TestType;
  createdAt: string;
}

export type TestDefinitionInput = {
  learningPathId: string;
  questions: Question[];
  testType: TestType;
  status?: TestStatus;
};

export type TestDefinitionUpdate = Partial<TestDefinitionInput> & {
  id: string;
};

/**
 * @entity `test_attempts`
 */
export interface TestAttemptEntity {
  id: string;
  testDefinitionId: string;
  userId: string;
  answers: UserAnswer[];
  score: number;
  correctCount: number;
  incorrectCount: number;
  submittedAt: string;
  testDefinition?: TestDefinitionEntity;
  // user?: UserEntity;
}
