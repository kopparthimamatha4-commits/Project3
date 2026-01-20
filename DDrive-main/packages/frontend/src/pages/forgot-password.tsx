import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { OTPVerification } from '@/components/ui/OTPVerification';
import { authService } from '@/services/auth.service';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import Head from 'next/head';
import { AuthBackgroundBlobs } from '@/components/auth/AuthBackgroundBlobs';
import { TypingTitle } from '@/components/ui/TypingTitle';

type Step = 'phone' | 'otp' | 'reset';

export default function ForgotPasswordPage() {
    const router = useRouter();
    const [step, setStep] = useState<Step>('phone');
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message?: string }>({
        type: 'idle'
    });

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!phone || phone.length < 10) {
            setStatus({ type: 'error', message: 'Please enter a valid phone number.' });
            return;
        }

        setLoading(true);
        setStatus({ type: 'idle' });
        try {
            await authService.sendOtp(phone);
            setStep('otp');
        } catch (error: any) {
            setStatus({ type: 'error', message: error.message || 'Failed to send OTP.' });
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (code: string) => {
        setLoading(true);
        setStatus({ type: 'idle' });
        try {
            await authService.verifyOtp(phone, code);
            setOtp(code);
            setStep('reset');
        } catch (error: any) {
            setStatus({ type: 'error', message: 'Invalid OTP' });
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword.length < 6) {
            setStatus({ type: 'error', message: 'Password must be at least 6 characters.' });
            return;
        }
        if (newPassword !== confirmPassword) {
            setStatus({ type: 'error', message: 'Passwords do not match.' });
            return;
        }

        setLoading(true);
        try {
            await authService.resetPassword({ phone, otp, newPassword });
            setStatus({ type: 'success', message: 'Password reset successfully! Redirecting...' });
            setTimeout(() => {
                router.push('/login');
            }, 1500);
        } catch (error: any) {
            setStatus({ type: 'error', message: error.message || 'Failed to reset password.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gradient-auth-mixed relative">
            <Head>
                <title>Forgot Password | D-Drive</title>
            </Head>

            <AuthBackgroundBlobs />

            <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md my-6 flex justify-center">
                <img src="/ddrive-logo-H.png" alt="D-Drive" className="h-16 w-auto bg-transparent" />
            </div>

            <div className="relative z-10 mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white/80 backdrop-blur-sm py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-xl sm:px-10 border border-white/50">

                    <button
                        onClick={() => step === 'phone' ? router.push('/login') : setStep('phone')}
                        className="mb-6 text-sm text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors"
                    >
                        <ArrowLeft size={16} />
                        {step === 'phone' ? 'Back to Login' : 'Back'}
                    </button>

                    <TypingTitle
                        text={step === 'phone' ? 'Reset Password' : step === 'otp' ? 'Verify OTP' : 'New Password'}
                        className="text-center text-2xl font-bold text-slate-800 mb-2"
                    />

                    <p className="text-center text-slate-500 text-sm mb-8">
                        {step === 'phone' && "Enter your registered phone number to receive an OTP."}
                        {step === 'otp' && `Enter the OTP sent to ${phone}`}
                        {step === 'reset' && "Create a new strong password for your account."}
                    </p>

                    {step === 'phone' && (
                        <form onSubmit={handleSendOtp} className="space-y-6">
                            <FormField
                                label="Phone Number"
                                type="tel"
                                placeholder="+91 98765 43210"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                            <Button type="submit" className="w-full h-11" disabled={loading}>
                                {loading ? <Loader2 className="animate-spin mr-2" /> : 'Send OTP'}
                            </Button>
                        </form>
                    )}

                    {step === 'otp' && (
                        <OTPVerification
                            phoneOrEmail={phone}
                            onVerify={handleVerifyOtp}
                            onResend={() => handleSendOtp({ preventDefault: () => { } } as any)}
                            loading={loading}
                        />
                    )}

                    {step === 'reset' && (
                        <form onSubmit={handleResetPassword} className="space-y-4">
                            <FormField
                                label="New Password"
                                type="password"
                                placeholder="Min 6 chars"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                            />
                            <FormField
                                label="Confirm Password"
                                type="password"
                                placeholder="Re-enter password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                            <Button type="submit" className="w-full h-11" disabled={loading}>
                                {loading ? <Loader2 className="animate-spin mr-2" /> : 'Reset Password'}
                            </Button>
                        </form>
                    )}

                    {status.type !== 'idle' && (
                        <div className={`mt-4 p-3 rounded-lg text-sm flex items-center gap-2 ${status.type === 'success' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                            }`}>
                            <AlertCircle size={16} />
                            {status.message}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
