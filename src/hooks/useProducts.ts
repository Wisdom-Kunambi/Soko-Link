import { useApiMutation } from './useApi';
import { CreateProductRequest, CreateProductResponse } from '@/lib/product-api';
import { useNavigate } from 'react-router-dom';

export function useCreateProduct() {
  const navigate = useNavigate();

  return useApiMutation<CreateProductResponse, CreateProductRequest>(
    '/products',
    'post',
    {
      onSuccess: (data) => {
        console.log('✅ Product created successfully:', data);
      },
      onError: (error) => {
        console.error('❌ Product creation failed:', error);
      }
    }
  );
}