import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { OTPInput } from '../components/forms/OTPInput';
import { Loader2, Phone, KeyRound, CheckCircle2 } from 'lucide-react';
import { useToast, ToastContainer } from '../components/common/Toast';

export const Login = () => {
  const navigate = useNavigate();
  const { login, sendOTP } = useAuth();
  const { toasts, addToast, removeToast } = useToast();
  
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [devOtp, setDevOtp] = useState<string | null>(null);

  // Validate Indian phone number format (10 digits starting with 6-9)
  const isValidPhone = (phoneNum: string) => /^[6-9]\d{9}$/.test(phoneNum);

  const handleSendOTP = async () => {
    if (!isValidPhone(phone)) {
      addToast('Please enter a valid 10-digit Indian phone number', 'error');
      return;
    }

    setLoading(true);
    try {
      const result = await sendOTP(phone);
      setOtpSent(true);
      if (typeof result === 'string') setDevOtp(result);
      addToast('OTP sent successfully! Check your SMS. (Dev users: see hint below)', 'success');
      
      // Start resend timer
      setResendTimer(30);
      const interval = setInterval(() => {
        setResendTimer((prev: number) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error) {
      addToast('Failed to send OTP. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (otp: string) => {
    setLoading(true);
    try {
      const result = await login(phone, otp);
      if (result.success) {
        if (result.isNewUser) {
          navigate('/role-selection', { state: { phone } });
        } else {
          addToast('Login successful!', 'success');
          // Navigate based on user role (will be handled by App routing)
          navigate('/');
        }
      }
    } catch (error) {
      addToast('Invalid OTP. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = () => {
    setOtpSent(false);
    handleSendOTP();
  };

  // Step indicator
  const currentStep = !otpSent ? 1 : 2;

  return (
    <>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary p-4">
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg animate-in zoom-in duration-300">
              <span className="text-3xl">🍚</span>
            </div>
            <div>
              <CardTitle className="text-2xl">Welcome to AnnSetu</CardTitle>
              <CardDescription className="mt-2">
                Food Redistribution Platform
              </CardDescription>
            </div>

            {/* Step Indicator */}
            <div className="flex items-center justify-center gap-3 pt-2">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${currentStep >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                  {currentStep > 1 ? <CheckCircle2 className="h-4 w-4" /> : <Phone className="h-4 w-4" />}
                </div>
                <span className={`text-xs font-medium ${currentStep >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>Mobile</span>
              </div>
              <div className={`h-0.5 w-12 transition-all ${currentStep >= 2 ? 'bg-primary' : 'bg-muted'}`} />
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${currentStep >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                  <KeyRound className="h-4 w-4" />
                </div>
                <span className={`text-xs font-medium ${currentStep >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>Verify</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="phone">Mobile Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Enter 10-digit mobile number (starts with 6-9)"
                value={phone}
                onChange={(e: any) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                disabled={otpSent || loading}
                maxLength={10}
                pattern="[6-9]{1}[0-9]{9}"
              />
            </div>

            {!otpSent ? (
              <Button
                onClick={handleSendOTP}
                disabled={!isValidPhone(phone) || loading}
                className="w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  'Send OTP'
                )}
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-center block">Enter OTP</Label>
                  <OTPInput onComplete={handleVerifyOTP} disabled={loading} />
                  <p className="text-xs text-center text-muted-foreground mt-2">
                    OTP sent to +91 {phone}
                  </p>
                </div>

                <div className="text-center">
                  {resendTimer > 0 ? (
                    <p className="text-sm text-muted-foreground">
                      Resend OTP in {resendTimer}s
                    </p>
                  ) : (
                    <Button variant="link" onClick={handleResendOTP} disabled={loading}>
                      Resend OTP
                    </Button>
                  )}
                  {devOtp && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Dev hint: OTP {devOtp}
                    </p>
                  )}
                </div>
              </div>
            )}

            {loading && otpSent && (
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Verifying OTP...
              </div>
            )}

            <div className="pt-4 border-t">
              <p className="text-xs text-center text-muted-foreground mb-2">
                Admin? Login separately
              </p>
              <Button
                variant="ghost"
                onClick={() => navigate('/admin/login')}
                className="w-full text-xs"
                type="button"
              >
                Admin Portal →
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};
