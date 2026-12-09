import type { AxiosResponse } from 'axios';
import { apiClient } from '@/shared/api';
import { VerifyRegistrationRequest } from '../model';
import { VerifyRegistrationResponse } from '../types';

export const verifyRegistration = (
  payload: VerifyRegistrationRequest,
): Promise<AxiosResponse<VerifyRegistrationResponse>> => {
  return apiClient.post<VerifyRegistrationResponse>(
    '/auth/register/verify',
    payload,
  );
};
