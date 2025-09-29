import { useApiMutation } from './useApi';
import { LoginRequest, VerifyOtpRequest } from '@/lib/auth-api';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export function useLogin() {
  return useApiMutation<any, LoginRequest>(
    '/auth/login',
    'post',
    {
      onSuccess: (data) => {
        console.log('✅ Login API Success - Full Response:', data);
      },
      onError: (error) => {
        console.error('❌ Login API Error:', error);
      }
    }
  );
}

// src/hooks/useAuth.ts
export function useVerifyOtp() {
  const { login } = useAuth();
  const navigate = useNavigate();

  return useApiMutation<any, VerifyOtpRequest>(
    '/auth/verify/otp',
    'post',
    {
      onSuccess: (apiResponse: any) => {
        console.log('✅ OTP Verification Success:', apiResponse);
        console.log('🔍 Response structure debug:');
        console.log('- apiResponse.data:', apiResponse?.data);
        console.log('- apiResponse.data.data:', apiResponse?.data?.data);

        // Try multiple possible API response structures
        let token = null;
        let user = null;

        // Structure 1: apiResponse.data.token & apiResponse.data.user
        if (apiResponse?.data?.token && apiResponse?.data?.user) {
          token = apiResponse.data.token;
          user = apiResponse.data.user;
          console.log('🔑 Found token/user in data level');
        }
        // Structure 2: apiResponse.data.data.token & apiResponse.data.data.user
        else if (apiResponse?.data?.data?.token && apiResponse?.data?.data?.user) {
          token = apiResponse.data.data.token;
          user = apiResponse.data.data.user;
          console.log('🔑 Found token/user in data.data level');
        }
        // Structure 3: Direct in apiResponse
        else if (apiResponse?.token && apiResponse?.user) {
          token = apiResponse.token;
          user = apiResponse.user;
          console.log('🔑 Found token/user at root level');
        }

        if (token && user) {
          console.log('🔑 Token found:', token.substring(0, 20) + '...');
          console.log('👤 User found:', user.name || user.phone || 'User data present');

          // Login the user with the received data
          login(user, token);

          // Navigate to the main app
          navigate('/overview', { replace: true });
        } else {
          console.error('❌ Missing token or user data in response');
          console.log('🔍 Available data structure:');
          console.log('- apiResponse:', Object.keys(apiResponse || {}));
          console.log('- apiResponse.data:', Object.keys(apiResponse?.data || {}));
          console.log('- apiResponse.data.data:', Object.keys(apiResponse?.data?.data || {}));
        }
      },
      onError: (error) => {
        console.error('❌ OTP Verification Error:', error);
      }
    }
  );
}