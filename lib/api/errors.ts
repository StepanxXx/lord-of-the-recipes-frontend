import axios from 'axios';

type ApiErrorResponse = {
  message?: string;
};

const DEFAULT_ERROR_MESSAGE = 'Something went wrong. Please try again.';

export const isUnauthorizedError = (error: unknown): boolean =>
  axios.isAxiosError(error) && error.response?.status === 401;

export const isTransientError = (error: unknown): boolean =>
  axios.isAxiosError(error) &&
  error.code !== 'ECONNABORTED' &&
  (!error.response || error.response.status >= 500);

export const getApiErrorMessage = (error: unknown): string => {
  if (!axios.isAxiosError<ApiErrorResponse>(error)) {
    return error instanceof Error ? error.message : DEFAULT_ERROR_MESSAGE;
  }

  return error.response?.data?.message ?? DEFAULT_ERROR_MESSAGE;
};
