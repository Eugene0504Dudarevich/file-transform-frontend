import type { AxiosResponse } from 'axios';
import { apiClient } from '@/shared/api';
import type { ResendLoginCodeRequest } from '../model';
import type { LoginResponse } from '../types';

export const resendLoginCode = (
  payload: ResendLoginCodeRequest,
): Promise<AxiosResponse<LoginResponse>> => {
  return apiClient.post<LoginResponse>('/auth/login/resend', payload);
};
