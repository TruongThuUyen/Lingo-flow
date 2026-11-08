const END_POINT = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile',
  },
  USER: {
    GET_USERS: '/users/all',
    GET_USER_BY_ID: (id: string) => `/users/${id}`,
  },
};

export default END_POINT;
