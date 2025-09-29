export interface LoginRequest {
  phone: string;
}

export interface LoginResponse {
  status: boolean;
  message: string;
  code: number;
  data?: any;
}

export interface VerifyOtpRequest {
  phone: string;
  otp: string;
}

export interface VerifyOtpResponse {
  status: boolean;
  message: string;
  code: number;
  data: {
    token: string;
    user: User;
  };
}

// Add interface for auth check response
export interface AuthCheckResponse {
  status: boolean;
  message: string;
  code: number;
  data?: {
    user: User;
    authenticated: boolean;
  };
}

export interface User {
  id: number;
  name: string | null;
  phone: string;
  email: string | null;
  email_verified_at: string | null;
  phone_verified_at: string | null;
  role: string;
  status: string;
  deleted_at: string | null;
  last_login_at: string;
  created_at: string;
  updated_at: string;
  created_by: string | null;
}