import axios, { AxiosError, AxiosResponse } from 'axios';
import { emitUnauthorized } from '@/utils/auth_events';

/**
 * The access token lives in an HttpOnly cookie, so no Authorization header is built here.
 * `proxy.ts` reads the cookie on the server and attaches `Bearer <token>` before the
 * request is forwarded to the backend.
 */
const AxiosClient = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

const onResponse = (response: AxiosResponse): AxiosResponse => response.data;

const onErrorResponse = (error: AxiosError | Error): Promise<AxiosError> => {
  if (axios.isAxiosError(error) && error.response?.status === 401) {
    emitUnauthorized();
  }

  return Promise.reject(error);
};

AxiosClient.interceptors.response.use(onResponse, onErrorResponse);
export default AxiosClient;
