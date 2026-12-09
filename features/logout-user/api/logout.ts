import type { AxiosResponse } from 'axios';
import { apiClient } from '@/shared/api';

export const logout = (): Promise<AxiosResponse<{ success: boolean }>> => {
  return apiClient.post<{ success: boolean }>('/auth/logout');
};
