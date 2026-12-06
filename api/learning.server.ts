import { UserLearningPath } from '@/type/user-learning';
import { apiGet, apiPost } from '.';
import END_POINT from './endpoint';
import { SERVER_ERROR_MESSAGES } from '@/app/(protected)/onboarding/_data/error_message';

export const saveLearningPath = async (learningPath: UserLearningPath) => {
  const result = await apiPost(END_POINT.LEARNING_PROFILE.ADD_PROFILE, learningPath);

  if (result.ok) {
    return result.data ?? null;
  }

  throw new Error(result.message ?? SERVER_ERROR_MESSAGES.NETWORK_ERROR);
};

export const getLearningPathByUserId = async (userId: string) => {
  const result = await apiGet(END_POINT.LEARNING_PROFILE.GET_PROFILE.replace('/:id', userId));

  if (result.ok) {
    return result.data ?? null;
  }

  throw new Error(result.message ?? SERVER_ERROR_MESSAGES.NETWORK_ERROR);
};

export const getTestDefinitionByLearningPathId = async (learningPathId: string) => {
  const result = await apiGet(
    END_POINT.TEST_DEFINITION.GET_BY_LEARNING_PATH_ID.replace('/:id', learningPathId),
  );

  if (result.ok) {
    return result.data ?? null;
  }

  throw new Error(result.message ?? SERVER_ERROR_MESSAGES.NETWORK_ERROR);
};
