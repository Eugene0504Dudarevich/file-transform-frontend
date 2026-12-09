import type { AxiosResponse } from 'axios';
import type { LoginResponse } from '../types';
import type { Credentials } from '@/shared/auth';
import { apiClient } from '@/shared/api';

export const login = (
  credentials: Credentials,
): Promise<AxiosResponse<LoginResponse>> => {
  return apiClient.post<LoginResponse>('/auth/login', credentials);
};
