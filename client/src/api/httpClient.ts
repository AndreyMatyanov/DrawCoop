import axios from 'axios';
import { normalizeAxiosError } from './apiError';

// Time for database warm-up
const REQUEST_TIMEOUT_MS = 15_000;

export const httpClient = axios.create({
    baseURL: '/api',
    timeout: REQUEST_TIMEOUT_MS,
});

httpClient.interceptors.response.use(
    (response) => response,
    (error: unknown) => Promise.reject(normalizeAxiosError(error)),
);
