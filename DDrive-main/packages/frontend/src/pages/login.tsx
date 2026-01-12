import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { RoleSelection, UserRole } from '@/components/shared/RoleSelection';
import { OTPVerification } from '@/components/ui/OTPVerification';
import Link from 'next/link';
import { authService } from '@/services/auth.service';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import Head from 'next/head';

type Step = 'role' | 'form' | 'otp';

export default function LoginPage() {
    const router = useRouter();
    const [step, setStep] = useState<Step>('role');
    const [selectedRole, setSelectedRole] = useState<UserRole | undefined>();
    const [values, setValues] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
    const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message?: string }>({
        type: 'idle'
    });
    const [loading, setLoading] = useState(false);
    const [loginResponse, setLoginResponse] = useState<any>(null);

    const handleRoleSelect = (role: UserRole) => {
        setSelectedRole(role);
        setStep('form');
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: undefined }));
        setStatus({ type: 'idle' });
    };

    const validate = () => {
        const nextErrors: typeof errors = {};
        if (!values.email.trim()) {
            nextErrors.email = 'Email is required.';
        } else if (!/^[\w-.]+@([\w-]+\.)+[a-z]{2,}$/i.test(values.email)) {
            nextErrors.email = 'Enter a valid email address.';
        }
        if (!values.password) {
            nextErrors.password = 'Password is required.';
        } else if (values.password.length < 6) {
            nextErrors.password = 'Password must be at least 6 characters.';
        }
        return nextErrors;
    };


    const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);
        setStatus({ type: 'idle' });

        try {
            const response = await authService.login({
                email: values.email.trim(),
                password: values.password.trim()
            });

            setLoginResponse(response);
            setStep('otp');
        } catch (error: any) {
            console.error('Login Error:', error);
            const errorMsg = error?.message || 'Invalid credentials';
            setStatus({
                type: 'error',
                message: errorMsg.includes('Invalid credentials')
                    ? 'Invalid email or password. Please try again.'
                    : errorMsg
            });
        } finally {
            setLoading(false);
        }
    };

    const handleOTPVerify = async (otp: string) => {
        setLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));

            if (!loginResponse) {
                throw new Error('Session expired. Please login again.');
            }

            try {
                if (typeof window !== 'undefined') {
                    localStorage.setItem('token', loginResponse.token);
                    localStorage.setItem('user', JSON.stringify(loginResponse.user));
                }
            } catch (storageError) {
                console.warn('Failed to save to localStorage:', storageError);
            }

            setStatus({ type: 'success', message: 'Login successful! Redirecting...' });

            const roleToRedirect = selectedRole || loginResponse.user.role || 'rider';
            const dashboardRoutes: Record<string, string> = {
                rider: '/rider/dashboard',
                driver: '/driver/dashboard',
                admin: '/admin'
            };

            setTimeout(() => {
                router.push(dashboardRoutes[roleToRedirect] || '/rider/dashboard');
            }, 800);

        } catch (error: any) {
            setStatus({
                type: 'error',
                message: error?.message || 'OTP verification failed.'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = () => {
        setStatus({ type: 'idle', message: 'OTP resent successfully!' });
    };

    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
            <Head>
                <title>Login | D-Drive</title>
            </Head>

            {/* Header / Brand Area */}
            <div className="flex-none px-6 pt-8 pb-4">
                <div className="flex items-center justify-between">
                    {step !== 'role' ? (
                        <button
                            onClick={() => setStep(step === 'otp' ? 'form' : 'role')}
                            className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            <ArrowLeft size={24} className="text-slate-600 dark:text-slate-300" />
                        </button>
                    ) : (
                        <div className="w-10" />
                    )}

                    <img src="/ddrive-logo-H.png" alt="D-Drive" className="h-8 dark:brightness-0 dark:invert" />

                    <div className="w-10" /> {/* Spacer for balance */}
                </div>
            </div>

            {/* Main Content Area - Scrollable */}
            <div className="flex-1 flex flex-col px-6 pb-6 overflow-y-auto">
                <div className="max-w-md w-full mx-auto my-auto">

                    {step === 'role' && (
                        <RoleSelection
                            mode="login"
                            onRoleSelect={handleRoleSelect}
                            selectedRole={selectedRole}
                        />
                    )}

                    {step === 'form' && (
                        <div className="animate-in fade-in slide-in-from-right-8 duration-300">
                            <div className="text-center mb-8">
                                <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
                                <p className="text-slate-500 dark:text-slate-400">
                                    Logging in as <span className="font-semibold text-blue-600 capitalize">{selectedRole}</span>
                                </p>
                            </div>

                            <form className="space-y-6" onSubmit={handleFormSubmit} noValidate>
                                <div className="space-y-4">
                                    <FormField
                                        name="email"
                                        type="email"
                                        label="Email Address"
                                        placeholder="name@example.com"
                                        value={values.email}
                                        onChange={handleChange}
                                        error={errors.email}
                                        autoComplete="email"
                                        required
                                        className="h-12 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:ring-blue-500"
                                    />

                                    <div className="space-y-1">
                                        <FormField
                                            name="password"
                                            type="password"
                                            label="Password"
                                            placeholder="Enter your password"
                                            value={values.password}
                                            onChange={handleChange}
                                            error={errors.password}
                                            autoComplete="current-password"
                                            required
                                            className="h-12 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:ring-blue-500"
                                        />
                                        <div className="flex justify-end">
                                            <Link
                                                href="/forgot-password"
                                                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                                            >
                                                Forgot Password?
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                {status.type === 'error' && (
                                    <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm flex items-center gap-2">
                                        <AlertCircle size={16} />
                                        {status.message}
                                    </div>
                                )}

                                <Button
                                    type="submit"
                                    variant="primary"
                                    className="w-full h-12 text-base font-semibold shadow-lg shadow-blue-500/20"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <div className="flex items-center gap-2">
                                            <Loader2 size={20} className="animate-spin" />
                                            <span>Signing in...</span>
                                        </div>
                                    ) : (
                                        'Continue'
                                    )}
                                </Button>

                                <div className="text-center mt-6">
                                    <p className="text-sm text-slate-500 dark:text-slate-400">
                                        Don't have an account?{' '}
                                        <Link href="/signup" className="font-semibold text-blue-600 hover:text-blue-700">
                                            Sign up
                                        </Link>
                                    </p>
                                </div>
                            </form>
                        </div>
                    )}

                    {step === 'otp' && (
                        <div className="animate-in fade-in slide-in-from-right-8 duration-300">
                            <OTPVerification
                                phoneOrEmail={values.email}
                                onVerify={handleOTPVerify}
                                onResend={handleResendOTP}
                                loading={loading}
                            />
                            {status.type !== 'idle' && status.message && (
                                <div className={`mt-4 p-3 rounded-lg text-sm flex items-center gap-2 ${status.type === 'success'
                                    ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400'
                                    : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                                    }`}>
                                    {status.type === 'error' && <AlertCircle size={16} />}
                                    {status.message}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Footer Area - usually mostly empty on mobile or links */}
            <div className="p-6 text-center text-xs text-slate-400 dark:text-slate-600">
                <Link href="/terms" className="hover:text-slate-600 dark:hover:text-slate-300">Terms of Use</Link>
                <span className="mx-2">•</span>
                <Link href="/privacy" className="hover:text-slate-600 dark:hover:text-slate-300">Privacy Policy</Link>
            </div>
        </div>
    );
}
