const END_POINT = {
  AUTH: {
    LOGIN: '/users/login',
    REGISTER: '/users/register',
    LOGOUT: '/users/logout',
    PROFILE: '/users/profile/:id',
  },
  LEARNING_PROFILE: {
    GET_PROFILE: '/users/learning-profiles/:id',
    ADD_PROFILE: '/users/learning-profiles',
    UPDATE_PROFILE: '/users/learning-profiles',
  },
  TEST_DEFINITION: {
    GET_TEST_DEFINITION: '/test-definitions/:id',
    GET_BY_LEARNING_PATH_ID: '/test-definitions/learning-path/:id',
    ADD_TEST_DEFINITION: '/test-definitions',
    UPDATE_TEST_DEFINITION: '/test-definitions',
  },
};

export default END_POINT;
