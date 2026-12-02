import 'server-only';
import axios from 'axios';

const baseUrl = process.env.BACKEND_API_URL;

if (!baseUrl) {
  throw new Error('BACKEND_API_URL environment variable is not configured');
}

export const apiClient = axios.create({
  baseURL: baseUrl,
  timeout: 10_000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});
