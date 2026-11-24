import { UserLearningPath } from '@/type/user-learning';
import { create } from 'zustand';

interface LearningProfileState {
  userPath: UserLearningPath | null;
  setUserPath: (userPath: UserLearningPath | null) => void;
  clearUserPath: () => void;
}

export const useLearningProfileStore = create<LearningProfileState>((set) => ({
  userPath: null,

  setUserPath: (userPath) => set({ userPath }),

  clearUserPath: () => set({ userPath: null }),
}));
