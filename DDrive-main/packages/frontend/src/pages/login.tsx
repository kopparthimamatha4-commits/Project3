import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { RoleSelection, UserRole } from '@/components/shared/RoleSelection';
import { OTPVerification } from '@/components/ui/OTPVerification';
import Link from 'next/link';
import { authService } from '@/services/auth.service';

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
            setStatus({ type: 'error', message: 'Please fix the errors above.' });
            return;
        }

        // For now, use dummy credentials - backend integration later
        setStep('otp');
    };

    const handleOTPVerify = async (otp: string) => {
        setLoading(true);

        // Simulate OTP verification
        setTimeout(() => {
            try {
                // In real app, verify OTP then login
                // authService.login(values);

                // BYPASS: Allow any OTP for now
                console.log('OTP Verified (Bypassed):', otp);

                setStatus({ type: 'success', message: 'Login successful! Redirecting...' });

                // Redirect to dashboard based on role
                // Note: In login, we might not know the role immediately if not selected, 
                // but here we have selectedRole state if they came from role selection.
                // If selectedRole is undefined (direct login), we might default or check logic.
                // For now, let's assume selectedRole is set or default to rider.

                const roleToRedirect = selectedRole || 'rider';
                const dashboardRoutes = {
                    rider: '/rider/dashboard',
                    driver: '/driver/dashboard',
                    admin: '/admin'
                };

                setTimeout(() => {
                    // @ts-ignore
                    router.push(dashboardRoutes[roleToRedirect]);
                }, 1500);

            } catch (error: any) {
                setStatus({
                    type: 'error',
                    message: error?.response?.data?.message || 'OTP verification failed. Please try again.'
                });
            } finally {
                setLoading(false);
            }
        }, 1500);
    };

    const handleResendOTP = () => {
        // Simulate resending OTP
        setStatus({ type: 'idle', message: 'OTP resent successfully!' });
    };

    return (
        <div
            className="min-h-screen py-10 flex items-center justify-center px-4"
            style={{ backgroundColor: '#F4F4F4' }}
        >
            <div
                className="mx-auto max-w-md w-full rounded-lg p-8 shadow-lg"
                style={{ backgroundColor: '#FFFFFF' }}
            >
                {step === 'role' && (
                    <RoleSelection
                        mode="login"
                        onRoleSelect={handleRoleSelect}
                        selectedRole={selectedRole}
                    />
                )}

                {step === 'form' && (
                    <>
                        <div className="mb-6">
                            <button
                                onClick={() => setStep('role')}
                                className="flex items-center gap-2 text-sm mb-4"
                                style={{ color: '#1A3A86' }}
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Back to role selection
                            </button>
                            <p
                                className="text-sm mb-1"
                                style={{ color: '#333333' }}
                            >
                                Logging in as: <span className="font-semibold capitalize" style={{ color: '#1A3A86' }}>{selectedRole}</span>
                            </p>
                        </div>

                        <form className="space-y-5" onSubmit={handleFormSubmit} noValidate>
                            <FormField
                                name="email"
                                type="email"
                                label="Email Address"
                                placeholder="Username@gmail.com"
                                value={values.email}
                                onChange={handleChange}
                                error={errors.email}
                                autoComplete="email"
                                required
                            />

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
                            />

                            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
                                Continue
                            </Button>

                            {status.type !== 'idle' && status.message && (
                                <div
                                    className="rounded-lg px-4 py-3 text-sm font-medium"
                                    style={{
                                        backgroundColor: status.type === 'success' ? '#D1FAE5' : '#FEE2E2',
                                        color: status.type === 'success' ? '#065F46' : '#991B1B'
                                    }}
                                >
                                    {status.message}
                                </div>
                            )}

                            <div
                                className="text-center text-sm pt-2"
                                style={{ color: '#333333' }}
                            >
                                <Link
                                    href="/signup"
                                    className="hover:underline font-medium"
                                    style={{ color: '#1A3A86' }}
                                >
                                    Don't have an account? Sign up
                                </Link>
                            </div>
                        </form>
                    </>
                )}

                {step === 'otp' && (
                    <>
                        <div className="mb-6">
                            <button
                                onClick={() => setStep('form')}
                                className="flex items-center gap-2 text-sm mb-4"
                                style={{ color: '#1A3A86' }}
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Back to login
                            </button>
                        </div>

                        <OTPVerification
                            phoneOrEmail={values.email}
                            onVerify={handleOTPVerify}
                            onResend={handleResendOTP}
                            loading={loading}
                        />

                        {status.type !== 'idle' && status.message && (
                            <div
                                className="mt-4 rounded-lg px-4 py-3 text-sm font-medium"
                                style={{
                                    backgroundColor: status.type === 'success' ? '#D1FAE5' : '#FEE2E2',
                                    color: status.type === 'success' ? '#065F46' : '#991B1B'
                                }}
                            >
                                {status.message}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
