import { QueryClient } from '@tanstack/react-query';
import { useUiStore } from '@/store/uiStore';
import type { ApiError } from './api';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        const apiError = error as ApiError;
        if (apiError?.status === 401 || apiError?.status === 403) {
          return false;
        }
        return failureCount < 3;
      },
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
    mutations: {
      onError: (error) => {
        const apiError = error as ApiError;
        useUiStore.getState().addNotification({
          type: 'error',
          message: apiError.message || 'An error occurred',
        });
      },
    },
  },
});