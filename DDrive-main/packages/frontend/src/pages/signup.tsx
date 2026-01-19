import React, { useState, useEffect } from 'react';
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
            return;
        }
        setStep('otp');
    };

    const handleOTPVerify = async (otp: string) => {
        setLoading(true);
        setStatus({ type: 'idle' });

        try {
            const response = await authService.signup({
                name: values.fullName.trim(),
                email: values.email.trim(),
                phone: values.phone.trim(),
                password: values.password.trim(),
                role: selectedRole
            });

            try {
                if (typeof window !== 'undefined') {
                    localStorage.setItem('token', response.token);
                    localStorage.setItem('user', JSON.stringify(response.user));
                }
            } catch (storageError) {
                console.warn('Failed to save to localStorage:', storageError);
            }

            setStatus({ type: 'success', message: 'Account created successfully! Redirecting...' });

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
            if (errorMessage.includes('User already exists')) {
                setStatus({
                    type: 'error',
                    message: 'User already exists. Redirecting to login...'
                });
                setTimeout(() => {
                    router.push('/login');
                }, 1500);
            } else {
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
        setStatus({ type: 'idle', message: 'OTP resent successfully!' });
    };

    const getRoleSpecificFields = () => {
        if (selectedRole === 'driver') {
            return (
                <FormField
                    name="licenseNumber"
                    label="Driver License Number"
                    placeholder="Enter your license number"
                    helperText="Required for driver verification"
                    className="bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:ring-blue-500"
                />
            );
        }
        return null;
    };

    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
            <Head>
                <title>Sign Up | D-Drive</title>
            </Head>

            {/* Header */}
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

                    <div className="w-10" />
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col px-6 pb-6 overflow-y-auto">
                <div className="max-w-md w-full mx-auto my-auto">
                    {step === 'role' && (
                        <RoleSelection
                            mode="signup"
                            onRoleSelect={handleRoleSelect}
                            selectedRole={selectedRole}
                        />
                    )}

                    {step === 'form' && (
                        <div className="animate-in fade-in slide-in-from-right-8 duration-300">
                            <div className="text-center mb-8">
                                <h1 className="text-2xl font-bold mb-2">Create Account</h1>
                                <p className="text-slate-500 dark:text-slate-400">
                                    Signing up as <span className="font-semibold text-blue-600 capitalize">{selectedRole}</span>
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
                                    className="h-12 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:ring-blue-500"
                                />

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

                                <FormField
                                    name="phone"
                                    type="tel"
                                    label="Phone Number"
                                    placeholder="+91 98765 43210"
                                    value={values.phone}
                                    onChange={handleChange}
                                    error={errors.phone}
                                    autoComplete="tel"
                                    required
                                    className="h-12 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:ring-blue-500"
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
                                    className="h-12 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:ring-blue-500"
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
                                    className="h-12 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:ring-blue-500"
                                />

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
                                    Continue
                                </Button>

                                <div className="text-center mt-6">
                                    <p className="text-sm text-slate-500 dark:text-slate-400">
                                        Already have an account?{' '}
                                        <Link href="/login" className="font-semibold text-blue-600 hover:text-blue-700">
                                            Login
                                        </Link>
                                    </p>
                                </div>
                            </form>
                        </div>
                    )}

                    {step === 'otp' && (
                        <div className="animate-in fade-in slide-in-from-right-8 duration-300">
                            <OTPVerification
                                phoneOrEmail={values.phone || values.email}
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

            {/* Footer Links */}
            <div className="p-6 text-center text-xs text-slate-400 dark:text-slate-600">
                <Link href="/terms" className="hover:text-slate-600 dark:hover:text-slate-300">Terms of Use</Link>
                <span className="mx-2">•</span>
                <Link href="/privacy" className="hover:text-slate-600 dark:hover:text-slate-300">Privacy Policy</Link>
            </div>
        </div>
    );
}
