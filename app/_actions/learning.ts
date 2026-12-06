'use server';

import { getCurrentUser } from '@/api/auth.server';
import {
  getLearningPathByUserId,
  getTestDefinitionByLearningPathId,
  saveLearningPath,
} from '@/api/learning.server';
import {
  CLIENT_ERROR_MESSAGE,
  SERVER_ERROR_MESSAGES,
} from '@/app/(protected)/onboarding/_data/error_message';
import { ROUTES } from '@/routes';
import { UserLearningPathInput } from '@/type/user-learning';
import { revalidatePath } from 'next/cache';

export const addLearningPath = async (learningPath: UserLearningPathInput) => {
  const user = await getCurrentUser();

  if (!user?.id) {
    return { error: CLIENT_ERROR_MESSAGE.SESSION_EXPIRED };
  }

  try {
    await saveLearningPath({ ...learningPath, userId: user.id });
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : SERVER_ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
    };
  }

  revalidatePath(ROUTES.ONBOARDING);
  return { error: null };
};

export const getLearningPath = async (userId: string) => {
  const user = await getCurrentUser();

  if (!user?.id) {
    return { error: CLIENT_ERROR_MESSAGE.SESSION_EXPIRED };
  }

  try {
    await getLearningPathByUserId(userId);
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : SERVER_ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
    };
  }

  return { error: null };
};

export const getTestDefinition = async (learningPathId: string) => {
  const user = await getCurrentUser();

  if (!user?.id) {
    return { data: null, error: CLIENT_ERROR_MESSAGE.SESSION_EXPIRED };
  }

  try {
    const data = await getTestDefinitionByLearningPathId(learningPathId);

    return { data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : SERVER_ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
    };
  }
};
