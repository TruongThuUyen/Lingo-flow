import AxiosClient from './axiosClient';
import END_POINT from './endpoint';

const login = async (data: any) => {
  return AxiosClient.post(END_POINT.AUTH.LOGIN, data);
};

const getUsers = async () => {
  return AxiosClient.get(END_POINT.USER.GET_USERS);
};

// Hàm nhanh: gọi API get all users và in ra console
const fetchAllUsers = async () => {
  try {
    const users = await getUsers();
    console.log('[getAllUsers] ⚠️ raw response:', users);
    console.table(users);
    return users;
  } catch (error) {
    console.error('[getAllUsers] ❌ error:', error);
    throw error;
  }
};

// const register = async (data: IRegister) => {
//   return AxiosClient.post(END_POINT.AUTH.REGISTER, data);
// };

// const getProfile = async () => {
//   return AxiosClient.get(END_POINT.AUTH.PROFILE);
// };

export { login, getUsers, fetchAllUsers };
