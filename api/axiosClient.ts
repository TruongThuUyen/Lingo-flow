import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import {
  getCookie,
  getSessionStorage,
  removeCookie,
  removeSessionStorage,
} from '@/utils/storage_actions';
import { STORAGE_KEY } from '@/contants/storagre';
import END_POINT from './endpoint';
import { emitUnauthorized } from '@/utils/auth_events';

const BASE_URL = '/api';

/** Request login/register trả 401 (sai mật khẩu...) không phải là hết phiên. */
const AUTH_REQUEST_PATHS: string[] = [END_POINT.AUTH.LOGIN, END_POINT.AUTH.REGISTER];

const isAuthRequest = (url?: string) =>
  !!url && AUTH_REQUEST_PATHS.some((path) => url.endsWith(path));

const getToken = () => {
  const userToken = getCookie(STORAGE_KEY.USER_TOKEN) ?? getSessionStorage(STORAGE_KEY.USER_TOKEN);
  return userToken || '';
};

const requestConfig = {
  baseURL: BASE_URL,
  timeout: 10000,
};

const AxiosClient = axios.create(requestConfig);

// Request Interceptor
const onRequest = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
  // Set Headers Here
  // Check Authentication Here
  // Set Loading Start Here
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
};

const onResponse = (response: AxiosResponse): AxiosResponse => {
  return response.data;
};

const onErrorResponse = (error: AxiosError | Error): Promise<AxiosError> => {
  if (axios.isAxiosError(error)) {
    const { response } = error;
    const { status } = response ?? {};

    // 401 = token sai/hết hạn => phiên chết, xoá token và quay về /login
    // (bỏ qua request login/register vì 401 ở đó chỉ là sai thông tin đăng nhập)
    if (status === 401 && !isAuthRequest(error.config?.url)) {
      removeCookie(STORAGE_KEY.USER_TOKEN);
      removeSessionStorage(STORAGE_KEY.USER_TOKEN);
      emitUnauthorized();
    }

    // 403 = đã đăng nhập nhưng không đủ quyền => KHÔNG xoá token.
    // Chỗ này chỉ nên show thông báo / xử lý UI tuỳ màn hình.
    // if (status === 403) { showForbiddenMessage(); }
  } else {
  }

  return Promise.reject(error);
};

AxiosClient.interceptors.request.use(onRequest, onErrorResponse);
AxiosClient.interceptors.response.use(onResponse, onErrorResponse);
export default AxiosClient;
