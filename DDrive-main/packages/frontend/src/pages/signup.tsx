import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { RoleSelection, UserRole } from '@/components/ui/RoleSelection';
import { OTPVerification } from '@/components/ui/OTPVerification';
import Link from 'next/link';
import { authService } from '@/services/auth.service';

type Step = 'role' | 'form' | 'otp';

export default function SignupPage() {
    const router = useRouter();
    const [step, setStep] = useState<Step>('role');
    const [selectedRole, setSelectedRole] = useState<UserRole | undefined>();

    useEffect(() => {
        if (router.query.role) {
            const role = router.query.role as UserRole;
            if (['rider', 'driver', 'admin'].includes(role)) {
                setSelectedRole(role);
                setStep('form');
            }
        }
    }, [router.query]);

    const [values, setValues] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState<{
        fullName?: string;
        email?: string;
        phone?: string;
        password?: string;
        confirmPassword?: string;
    }>({});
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

        if (!values.fullName.trim()) {
            nextErrors.fullName = 'Full name is required.';
        } else if (values.fullName.trim().length < 2) {
            nextErrors.fullName = 'Full name must be at least 2 characters.';
        }

        if (!values.email.trim()) {
            nextErrors.email = 'Email is required.';
        } else if (!/^[\w-.]+@([\w-]+\.)+[a-z]{2,}$/i.test(values.email)) {
            nextErrors.email = 'Enter a valid email address.';
        }

        if (!values.phone.trim()) {
            nextErrors.phone = 'Phone number is required.';
        } else if (!/^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/.test(values.phone)) {
            nextErrors.phone = 'Enter a valid phone number.';
        }

        if (!values.password) {
            nextErrors.password = 'Password is required.';
        } else if (values.password.length < 6) {
            nextErrors.password = 'Password must be at least 6 characters.';
        }

        if (!values.confirmPassword) {
            nextErrors.confirmPassword = 'Please confirm your password.';
        } else if (values.password !== values.confirmPassword) {
            nextErrors.confirmPassword = 'Passwords do not match.';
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

        try {
            // Register user via API
            const response = await authService.signup({
                name: values.fullName.trim(),
                email: values.email.trim(),
                phone: values.phone.trim(),
                password: values.password.trim(),
                role: selectedRole
            });

            // Store credentials
            try {
                if (typeof window !== 'undefined') {
                    localStorage.setItem('token', response.token);
                    localStorage.setItem('user', JSON.stringify(response.user));
                }
            } catch (storageError) {
                console.warn('Failed to save to localStorage:', storageError);
            }

            console.log('Signup Successful', response);

            setStatus({ type: 'success', message: 'Account created successfully! Redirecting...' });

            // Redirect to dashboard based on role
            setTimeout(() => {
                const dashboardRoutes = {
                    rider: '/rider/dashboard',
                    driver: '/driver/dashboard',
                    admin: '/admin'
                };
                if (selectedRole) {
                    if (selectedRole === 'rider') {
                        router.push('/rider/verify-vehicle');
                    } else {
                        router.push(dashboardRoutes[selectedRole]);
                    }
                }
            }, 1000);

        } catch (error: any) {
            let errorMessage = error?.message || 'Signup failed. Please try again.';

            // Try to parse JSON error message from backend
            try {
                const parsed = JSON.parse(errorMessage);
                if (parsed && parsed.error) {
                    errorMessage = parsed.error;
                }
            } catch (e) {
                // Not JSON, check if it's the raw string we know
            }

            // Handle duplicate user error specifically
            if (errorMessage.includes('User already exists') || JSON.stringify(errorMessage).includes('User already exists')) {
                // Don't log as error to console, it's a handled business case
                console.log('Signup: User already exists, redirecting to login...');

                setStatus({
                    type: 'error',
                    message: 'User already exists. Redirecting to login...'
                });

                // Redirect immediately/quickly
                setTimeout(() => {
                    router.push('/login');
                }, 1500);
            } else {
                console.error('Signup Error:', error);
                setStatus({
                    type: 'error',
                    message: errorMessage
                });
            }
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = () => {
        // Simulate resending OTP
        setStatus({ type: 'idle', message: 'OTP resent successfully!' });
    };

    const getRoleSpecificFields = () => {
        if (selectedRole === 'driver') {
            return (
                <>
                    <FormField
                        name="licenseNumber"
                        label="Driver License Number"
                        placeholder="Enter your license number"
                        helperText="Required for driver verification"
                    />
                </>
            );
        }
        return null;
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
                        mode="signup"
                        onRoleSelect={handleRoleSelect}
                        selectedRole={selectedRole}
                    />
                )}

                {step === 'form' && (
                    <>
                        <div className="mb-6">
                            <button
                                onClick={() => router.push('/choose-role')}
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
                                Signing up as: <span className="font-semibold capitalize" style={{ color: '#1A3A86' }}>{selectedRole}</span>
                            </p>
                        </div>

                        <form className="space-y-5" onSubmit={handleFormSubmit} noValidate>
                            <FormField
                                name="fullName"
                                label="Full Name"
                                placeholder="John Doe"
                                value={values.fullName}
                                onChange={handleChange}
                                error={errors.fullName}
                                autoComplete="name"
                                required
                            />

                            <FormField
                                name="email"
                                type="email"
                                label="Email Address"
                                placeholder="john@example.com"
                                value={values.email}
                                onChange={handleChange}
                                error={errors.email}
                                autoComplete="email"
                                required
                            />

                            <FormField
                                name="phone"
                                type="tel"
                                label="Phone Number"
                                placeholder="+1234567890"
                                value={values.phone}
                                onChange={handleChange}
                                error={errors.phone}
                                autoComplete="tel"
                                required
                            />

                            {getRoleSpecificFields()}

                            <FormField
                                name="password"
                                type="password"
                                label="Password"
                                placeholder="Create a password"
                                value={values.password}
                                onChange={handleChange}
                                error={errors.password}
                                helperText="At least 6 characters"
                                autoComplete="new-password"
                                required
                            />

                            <FormField
                                name="confirmPassword"
                                type="password"
                                label="Confirm Password"
                                placeholder="Re-enter your password"
                                value={values.confirmPassword}
                                onChange={handleChange}
                                error={errors.confirmPassword}
                                autoComplete="new-password"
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
                                    href="/login"
                                    className="hover:underline font-medium"
                                    style={{ color: '#1A3A86' }}
                                >
                                    Already have an account? Login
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
                                Back to signup
                            </button>
                        </div>

                        <OTPVerification
                            phoneOrEmail={values.phone || values.email}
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
