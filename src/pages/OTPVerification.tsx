import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useVerifyOtp, useLogin } from "@/hooks/useAuth";
import { useAuth } from "@/contexts/AuthContext";

const OTPVerification = () => {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const verifyOtpMutation = useVerifyOtp();
  const loginMutation = useLogin();

  const phoneNumber = location.state?.phoneNumber || "";

  console.log('📱 OTP Verification - Phone number from state:', phoneNumber);
  console.log('📱 OTP Verification - Location state:', location.state);
  console.log('📱 OTP Verification - Is Authenticated:', isAuthenticated);
  console.log('📱 OTP Verification - Phone number length:', phoneNumber.length);
  console.log('📱 OTP Verification - Phone number truthy:', !!phoneNumber);

  // Handle redirects with useEffect instead of immediate returns
  const [shouldRedirect, setShouldRedirect] = useState<string | null>(null);

  useEffect(() => {
    console.log('🔍 Checking redirect conditions:', { isAuthenticated, phoneNumber, phoneNumberLength: phoneNumber.length });

    if (isAuthenticated) {
      console.log('✅ User already authenticated, will redirect to overview');
      setShouldRedirect('/overview');
    } else if (!phoneNumber || phoneNumber.trim().length === 0) {
      console.log('❌ No valid phone number, will redirect to login');
      setShouldRedirect('/login');
    } else {
      console.log('✅ Valid phone number found, showing OTP form');
      setShouldRedirect(null);
    }
  }, [isAuthenticated, phoneNumber]);

  useEffect(() => {
    if (shouldRedirect) {
      const timer = setTimeout(() => {
        navigate(shouldRedirect, { replace: true });
      }, 2000); // Give user time to see the message
      return () => clearTimeout(timer);
    }
  }, [shouldRedirect, navigate]);

  // Show loading/redirect message if needed
  if (shouldRedirect) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 px-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardContent className="p-6 text-center">
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl flex items-center justify-center">
                <span className="text-white font-bold text-2xl">SL</span>
              </div>
              {shouldRedirect === '/overview' ? (
                <p>Already authenticated. Redirecting to dashboard...</p>
              ) : (
                <p>No phone number found. Redirecting to login...</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Force show OTP form if we have a phone number and not authenticated
  console.log('📺 Rendering OTP form with phone:', phoneNumber);

  const handleVerifyOTP = async () => {
    console.log('🔄 Starting OTP verification...');
    console.log('📱 Phone:', phoneNumber);
    console.log('🔢 OTP:', otp);
    
    if (otp.length !== 6) {
      console.log('❌ OTP length invalid:', otp.length);
      return;
    }

    const payload = {
      phone: phoneNumber,
      otp: otp.trim()
    };
    
    console.log('📤 Sending payload:', payload);
    
    verifyOtpMutation.mutate(payload);
  };

  const handleResendOTP = async () => {
    console.log('🔄 Resending OTP to:', phoneNumber);
    
    loginMutation.mutate(
      { phone: phoneNumber },
      {
        onSuccess: () => {
          console.log('✅ OTP resent successfully');
        },
        onError: (error) => {
          console.error('❌ Failed to resend OTP:', error);
        }
      }
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 px-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
            <span className="text-white font-bold text-2xl">SL</span>
          </div>
          <CardTitle className="text-2xl font-bold text-green-700">Verify OTP</CardTitle>
          <CardDescription>
            Enter the 6-digit code sent to {phoneNumber}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-center">
            <InputOTP
              maxLength={6}
              value={otp}
              onChange={(value) => {
                console.log('📝 OTP input changed:', value);
                setOtp(value);
              }}
              disabled={verifyOtpMutation.isPending}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>
          
          <div className="space-y-3">
            <Button 
              onClick={handleVerifyOTP} 
              className="w-full text-lg py-6 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
              disabled={verifyOtpMutation.isPending || otp.length !== 6}
            >
              {verifyOtpMutation.isPending ? "Verifying..." : "Verify OTP"}
            </Button>
            
            <Button 
              variant="outline" 
              onClick={handleResendOTP}
              className="w-full"
              disabled={loginMutation.isPending || verifyOtpMutation.isPending}
            >
              {loginMutation.isPending ? "Resending..." : "Resend OTP"}
            </Button>

            <Button 
              variant="ghost" 
              onClick={() => navigate('/login')}
              className="w-full text-sm"
              disabled={verifyOtpMutation.isPending || loginMutation.isPending}
            >
              Back to Login
            </Button>
          </div>
          
        </CardContent>
      </Card>
    </div>
  );
};

export default OTPVerification;