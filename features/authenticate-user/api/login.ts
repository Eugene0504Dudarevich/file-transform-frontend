import type { AxiosResponse } from 'axios';
import type { LoginFormValues } from '../model';
import type { LoginResponse } from '../types';
import { apiClient } from '@/shared/api';

export const login = (
  credentials: LoginFormValues,
): Promise<AxiosResponse<LoginResponse>> => {
  return apiClient.post<LoginResponse>('/auth/login', credentials);
};
