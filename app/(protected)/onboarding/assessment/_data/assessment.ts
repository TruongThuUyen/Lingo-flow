export type QuestionSkill = "Grammar" | "Vocabulary" | "Reading";

export type AssessmentQuestion = {
  id: string;
  skill: QuestionSkill;
  context?: string;
  prompt: string;
  options: readonly string[];
  correctIndex: number;
  explanation: string;
};

export type AssessmentLevel = {
  id: "beginner" | "intermediate" | "advanced";
  label: string;
  cefr: string;
  description: string;
};

export const ASSESSMENT_QUESTIONS: readonly AssessmentQuestion[] = [
  {
    id: "present-simple",
    skill: "Grammar",
    prompt: "She ___ to work by bus every day.",
    options: ["go", "goes", "going", "gone"],
    correctIndex: 1,
    explanation: "Present simple with he/she/it adds -s to the verb: she goes.",
  },
  {
    id: "everyday-vocabulary",
    skill: "Vocabulary",
    prompt: "I'm really ___ — can I have a glass of water?",
    options: ["thirsty", "hungry", "sleepy", "angry"],
    correctIndex: 0,
    explanation: "'Thirsty' describes needing something to drink.",
  },
  {
    id: "past-simple",
    skill: "Grammar",
    prompt: "They ___ a movie last night.",
    options: ["watch", "watches", "watched", "watching"],
    correctIndex: 2,
    explanation: "'Last night' points to the past, so we use the past simple: watched.",
  },
  {
    id: "time-preposition",
    skill: "Grammar",
    prompt: "The meeting starts ___ 9 a.m.",
    options: ["in", "on", "at", "by"],
    correctIndex: 2,
    explanation: "Use 'at' with clock times: at 9 a.m.",
  },
  {
    id: "reading-comprehension",
    skill: "Reading",
    context:
      "Tom gets up at 6 a.m. He runs for 30 minutes, then has breakfast before leaving for work.",
    prompt: "What does Tom do before breakfast?",
    options: ["He watches TV", "He goes running", "He reads a book", "He drives to work"],
    correctIndex: 1,
    explanation: "The text says he runs for 30 minutes, then has breakfast.",
  },
];

export const TOTAL_ASSESSMENT_QUESTIONS = ASSESSMENT_QUESTIONS.length;

export function getResultForScore(score: number): AssessmentLevel {
  if (score <= 2) {
    return {
      id: "beginner",
      label: "Beginner",
      cefr: "A1–A2",
      description:
        "We will start with everyday words and simple sentence patterns, then build up step by step.",
    };
  }

  if (score <= 4) {
    return {
      id: "intermediate",
      label: "Intermediate",
      cefr: "B1–B2",
      description:
        "You can already communicate. Your plan will focus on accuracy, word choice and natural phrasing.",
    };
  }

  return {
    id: "advanced",
    label: "Advanced",
    cefr: "C1",
    description:
      "Strong foundation. Your plan will focus on nuance, fluency and more advanced structures.",
  };
}
