import { AuthUser } from './auth';

export const LEARNING_GOALS = ['work', 'conversation', 'writing', 'exam'] as const;

export const ENGLISH_LEVELS = ['beginner', 'intermediate', 'advanced'] as const;

export const DAILY_GOAL_OPTIONS = [5, 10, 15, 20] as const;

// ========================================================================= //
//                                   TYPES                                   //
// ========================================================================= //

export type LearningGoal = (typeof LEARNING_GOALS)[number];

export type EnglishLevel = (typeof ENGLISH_LEVELS)[number];

export type DailyGoal = (typeof DAILY_GOAL_OPTIONS)[number];

export interface UserLearningProfile {
  id: string;
  userId: string;
  learningGoal: LearningGoal;
  englishLevel: EnglishLevel;
  assessedLevel: EnglishLevel | null;
  dailyGoalMinutes: DailyGoal;
  onboardingCompletedAt: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export type UserProfile = AuthUser & {
  learningProfile: UserLearningProfile | null;
};

export type UserLearningPath = Pick<
  UserLearningProfile,
  'userId' | 'learningGoal' | 'englishLevel' | 'dailyGoalMinutes'
>;

export type UserLearningPathInput = Pick<
  UserLearningProfile,
  'learningGoal' | 'englishLevel' | 'dailyGoalMinutes'
>;
