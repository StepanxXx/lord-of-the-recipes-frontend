import axios from 'axios';

type ApiErrorResponse = {
  message?: string;
};

const DEFAULT_ERROR_MESSAGE = 'Something went wrong. Please try again.';

export const getApiErrorMessage = (error: unknown): string => {
  if (!axios.isAxiosError<ApiErrorResponse>(error)) {
    return error instanceof Error ? error.message : DEFAULT_ERROR_MESSAGE;
  }

  return error.response?.data?.message ?? DEFAULT_ERROR_MESSAGE;
};
