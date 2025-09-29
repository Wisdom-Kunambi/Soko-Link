import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLogin } from "@/hooks/useAuth";

const Login = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();
  const loginMutation = useLogin();

  const handleSendOTP = async () => {
    if (!phoneNumber.trim()) {
      toast({
        title: "Error",
        description: "Please enter your phone number",
        variant: "destructive",
      });
      return;
    }

    // Format phone number for API (needs + prefix)
    let formattedPhone = phoneNumber.trim();

    // Remove any spaces and dashes
    formattedPhone = formattedPhone.replace(/[\s-]/g, '');

    // If it already starts with +255, use as is
    if (formattedPhone.startsWith('+255')) {
      // Keep as is
    }
    // If it starts with 255, add +
    else if (formattedPhone.startsWith('255')) {
      formattedPhone = '+' + formattedPhone;
    }
    // If it starts with 0, replace with +255
    else if (formattedPhone.startsWith('0')) {
      formattedPhone = '+255' + formattedPhone.substring(1);
    }
    // Otherwise, assume it needs +255 prefix
    else {
      const numericOnly = formattedPhone.replace(/\D/g, '');
      if (numericOnly.length === 9) {
        formattedPhone = '+255' + numericOnly;
      }
    }

    console.log('📱 Original phone:', phoneNumber);
    console.log('📱 Formatted phone:', formattedPhone);

    // Validate Tanzanian phone number format (with + prefix)
    if (!formattedPhone.match(/^\+255[67]\d{8}$/)) {
      toast({
        title: "Invalid Phone Number",
        description: "Please enter a valid Tanzanian phone number (e.g., +255 6XX XXX XXX or 0XXX XXX XXX)",
        variant: "destructive",
      });
      return;
    }

    console.log('📱 Sending OTP to:', formattedPhone);

    loginMutation.mutate(
      { phone: formattedPhone },
      {
        onSuccess: (response) => {
          console.log('✅ Login API Success:', response);
          toast({
            title: "OTP Sent",
            description: "Verification code has been sent to your phone",
          });
          navigate("/verify-otp", { state: { phoneNumber: formattedPhone } });
        },
        onError: (error) => {
          console.error('❌ Login API Error:', error);
          console.error('❌ Error details:', error.details);

          let errorMessage = error.message || "Failed to send OTP. Please try again.";

          // Check for validation errors
          if (error.details?.errors) {
            const validationErrors = Object.values(error.details.errors).flat();
            errorMessage = validationErrors.join(', ');
          }

          toast({
            title: "Error",
            description: errorMessage,
            variant: "destructive",
          });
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
          <CardTitle className="text-2xl font-bold text-green-700">Soko Link</CardTitle>
          <CardDescription>
            Access your SME dashboard to manage your business and connect to the marketplace
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+255 123 456 789"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="text-lg"
            />
          </div>
          <Button
            onClick={handleSendOTP}
            className="w-full text-lg py-6 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? "Sending OTP..." : "Send OTP"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
