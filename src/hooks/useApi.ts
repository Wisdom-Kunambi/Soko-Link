import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, type ApiResponse, type ApiError } from '@/lib/api';
import { useUiStore } from '@/store/uiStore';

interface UseApiQueryOptions<T> {
  enabled?: boolean;
  staleTime?: number;
  cacheTime?: number;
  refetchOnMount?: boolean;
  refetchOnWindowFocus?: boolean;
  retry?: number | boolean;
}

export function useApiQuery<T>(
  key: (string | number | boolean | null | undefined)[],
  endpoint: string,
  options?: UseApiQueryOptions<T>
) {
  return useQuery<ApiResponse<T>, ApiError>({
    queryKey: key,
    queryFn: () => apiClient.get<T>(endpoint),
    ...options,
  });
}

// Add debugging to your existing useApi.js
export function useApiMutation<TData = unknown, TVariables = unknown>(
  endpoint: string,
  method: 'post' | 'put' | 'patch' | 'delete' = 'post',
  options?: {
    onSuccess?: (data: ApiResponse<TData>) => void;
    onError?: (error: ApiError) => void;
    invalidateQueries?: (string | number | boolean | null | undefined)[][];
  }
) {
  const queryClient = useQueryClient();
  const { addNotification } = useUiStore();

  return useMutation<ApiResponse<TData>, ApiError, TVariables>({
    mutationFn: (variables: TVariables) => {
      switch (method) {
        case 'post':
          return apiClient.post<TData>(endpoint, variables);
        case 'put':
          return apiClient.put<TData>(endpoint, variables);
        case 'patch':
          return apiClient.patch<TData>(endpoint, variables);
        case 'delete':
          return apiClient.delete<TData>(endpoint);
        default:
          throw new Error(`Unsupported method: ${method}`);
      }
    },
    onSuccess: (data) => {
      // DEBUG: Log what useApiMutation receives
      console.log('🔧 useApiMutation onSuccess received:', data);
      console.log('🔧 Data structure:', JSON.stringify(data, null, 2));

      if (data.message) {
        addNotification({
          type: 'success',
          message: data.message,
        });
      }

      if (options?.invalidateQueries) {
        options.invalidateQueries.forEach((queryKey) => {
          queryClient.invalidateQueries({ queryKey });
        });
      }

      options?.onSuccess?.(data);
    },
    onError: (error) => {
      addNotification({
        type: 'error',
        message: error.message,
      });
      options?.onError?.(error);
    },
  });
}