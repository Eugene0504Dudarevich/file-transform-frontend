import type { AxiosResponse } from 'axios';
import { apiClient } from '@/shared/api';
import type { VerifyLoginRequest } from '../model';
import type { LoginResponse } from '../types';

export const verifyLogin = (
  payload: VerifyLoginRequest,
): Promise<AxiosResponse<LoginResponse>> => {
  return apiClient.post<LoginResponse>('/auth/login/verify', payload);
};
