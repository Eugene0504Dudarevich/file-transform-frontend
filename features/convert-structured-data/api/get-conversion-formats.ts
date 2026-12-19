import 'server-only';

import { createAuthenticatedApiClient } from '@/shared/api/create-authenticated-api-client';
import { ConversionFormatsResponse } from '../types';

export const getConversionFormats = async () => {
  const client = await createAuthenticatedApiClient();
  const { data } =
    await client.get<ConversionFormatsResponse>('/convert/formats');

  return data;
};
