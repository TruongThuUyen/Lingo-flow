import {
  BriefcaseIcon,
  ConversationIcon,
  GraduationCapIcon,
  PencilIcon,
} from "@/app/_components/icons";
import { DailyGoal, EnglishLevel, LearningGoal } from "@/type/user-learning";
import type { ReactNode } from "react";

export type ChoiceOption<TId extends string> = {
  id: TId;
  title: string;
  description: string;
};

export type GoalOption = ChoiceOption<LearningGoal> & {
  icon: ReactNode;
};

export type DailyGoalOption = {
  id: DailyGoal;
  label: string;
};

export const TOTAL_ONBOARDING_STEPS = 3;

export const GOAL_OPTIONS: readonly GoalOption[] = [
  {
    id: "work",
    title: "English for Work",
    description: "Meetings, work messages and professional communication",
    icon: <BriefcaseIcon />,
  },
  {
    id: "conversation",
    title: "Daily Conversation",
    description: "Speak naturally in everyday situations",
    icon: <ConversationIcon />,
  },
  {
    id: "writing",
    title: "Writing Skills",
    description: "Improve grammar, vocabulary and sentence structure",
    icon: <PencilIcon />,
  },
  {
    id: "exam",
    title: "Exam Preparation",
    description: "Practice for English proficiency exams",
    icon: <GraduationCapIcon />,
  },
];

export const LEVEL_OPTIONS: readonly ChoiceOption<EnglishLevel>[] = [
  {
    id: "beginner",
    title: "Beginner",
    description: "I know basic words and simple sentences.",
  },
  {
    id: "intermediate",
    title: "Intermediate",
    description: "I can communicate but often make mistakes.",
  },
  {
    id: "advanced",
    title: "Advanced",
    description: "I communicate well and want to refine my English.",
  },
];

export const DAILY_GOAL_OPTIONS: readonly DailyGoalOption[] = [
  { id: 5, label: "5 min" },
  { id: 10, label: "10 min" },
  { id: 15, label: "15 min" },
  { id: 20, label: "20 min" },
];
