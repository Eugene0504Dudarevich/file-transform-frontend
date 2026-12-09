import type { AxiosResponse } from 'axios';
import { apiClient } from '@/shared/api';
import type { Credentials } from '@/shared/auth';
import type { RegistrationResponse } from '../types';

export const register = (
  payload: Credentials,
): Promise<AxiosResponse<RegistrationResponse>> => {
  return apiClient.post<RegistrationResponse>('/auth/register', payload);
};
