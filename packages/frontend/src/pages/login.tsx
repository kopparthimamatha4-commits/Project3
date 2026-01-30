import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { RoleSelection, UserRole } from '@/components/ui/RoleSelection';
import { OTPVerification } from '@/components/ui/OTPVerification';
import Link from 'next/link';
import { authService } from '@/services/auth.service';
import { ArrowLeft, Loader2, AlertCircle, ChevronDown, ChevronRight } from 'lucide-react';
import Head from 'next/head';
import { AuthBackgroundBlobs } from '@/components/auth/AuthBackgroundBlobs';
import { AnimatedAuthLines } from '@/components/auth/AnimatedAuthLines';
import { TypingTitle } from '@/components/ui/TypingTitle';
import { AuthSuccess } from '@/components/auth/AuthSuccess';

type Step = 'role' | 'form' | 'otp' | 'loading' | 'success';

export default function LoginPage() {
    const router = useRouter();
    const [step, setStep] = useState<Step>('loading');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedRole, setSelectedRole] = useState<UserRole | undefined>();

    useEffect(() => {
        if (!router.isReady) return;

        if (router.query.role) {
            const role = router.query.role as UserRole;
            if (['rider', 'driver', 'admin'].includes(role)) {
                if (selectedRole !== role) {
                    setSelectedRole(role);
                }
                if (step !== 'form') {
                    setStep('form');
                }
            } else {
                if (step !== 'role') setStep('role');
            }
        } else {
            if (step !== 'role') setStep('role');
        }
    }, [router.isReady, router.query, selectedRole, step]);

    const [values, setValues] = useState({
        email: '',
        password: '',
        rememberMe: false,
        loginMethod: 'password' as 'password' | 'otp'
    });
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
    const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message?: string }>({
        type: 'idle'
    });
    const [loading, setLoading] = useState(false);
    const [loginResponse, setLoginResponse] = useState<any>(null);

    // OTP State
    const [isOtpSent, setIsOtpSent] = useState(false);
    const [showOtpInput, setShowOtpInput] = useState(false);
    const [otpInput, setOtpInput] = useState('');
    const [otpTimer, setOtpTimer] = useState(0);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (otpTimer > 0) {
            interval = setInterval(() => {
                setOtpTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [otpTimer]);

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    };

    const getRoleTheme = () => {
        switch (selectedRole) {
            case 'driver':
                return {
                    text: 'text-emerald-600',
                    focus: 'focus:ring-emerald-500',
                    btnVariant: 'secondary' as const,
                    btnClass: 'shadow-emerald-500/20',
                    link: 'text-emerald-600 hover:text-emerald-700',
                    bgClass: 'bg-gradient-auth-driver'
                };
            case 'admin':
                return {
                    text: 'text-purple-600',
                    focus: 'focus:ring-purple-500',
                    btnVariant: 'primary' as const,
                    btnClass: '!bg-purple-600 !hover:bg-purple-700 shadow-purple-500/20',
                    link: 'text-purple-600 hover:text-purple-700',
                    bgClass: 'bg-gradient-auth-admin'
                };
            default:
                return {
                    text: 'text-blue-600',
                    focus: 'focus:ring-blue-500',
                    btnVariant: 'primary' as const,
                    btnClass: 'shadow-blue-500/20',
                    link: 'text-blue-600 hover:text-blue-700',
                    bgClass: 'bg-gradient-auth-rider'
                };
        }
    };


    const theme = getRoleTheme();

    const handleRoleSelect = (role: UserRole) => {
        router.push({
            pathname: router.pathname,
            query: { ...router.query, role }
        }, undefined, { shallow: true });
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = event.target;
        const checked = (event.target as HTMLInputElement).checked;
        setValues((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        setErrors((prev) => ({ ...prev, [name]: undefined }));
        setStatus({ type: 'idle' });

        // Reset OTP state if phone number changes in OTP mode
        if (name === 'email' && values.loginMethod === 'otp') {
            setIsOtpSent(false);
            setShowOtpInput(false);
            setOtpTimer(0);
        }
    };

    const validate = () => {
        const nextErrors: typeof errors = {};
        if (!values.email.trim()) {
            nextErrors.email = values.loginMethod === 'otp' ? 'Phone number is required.' : 'Email or Phone is required.';
        } else {
            // Basic validation
            if (values.loginMethod === 'otp') {
                if (values.email.replace(/\D/g, '').length < 10) nextErrors.email = 'Enter a valid phone number.';
            }
        }

        if (values.loginMethod === 'password') {
            if (!values.password) {
                nextErrors.password = 'Password is required.';
            } else if (values.password.length < 6) {
                nextErrors.password = 'Password must be at least 6 characters.';
            }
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
            if (values.loginMethod === 'password') {
                const response = await authService.login({
                    email: values.email.trim(),
                    password: values.password.trim()
                });
                // setStep('otp') removed; password login redirects directly.
                // Wait, if it's password login, do we force OTP?
                // The requirements say: "Login (Password) -> Credentials Verified -> App"
                // "Login (OTP) -> Phone -> OTP -> App"
                // The current code ALREADY redirects to 'otp' step after password login (maybe for 2FA?).
                // I should keep that if it was intended, OR checking the requirement:
                // "Login (Password) -> Login Form -> Credentials Verified -> Role-Based App"
                // So password flow usually doesn't need OTP unless 2FA is on. 
                // However, the previous code had `setStep('otp')`.
                // Let's look at `handleOTPVerify`: It logs the user in.

                // New Requirement: "Login with OTP" is a separate path.
                // If password login is successful, we should probably just redirect? 
                // OR maybe the previous dev intended 2FA.
                // Given the requirement "Login (Password) -> Login Form -> Credentials Verified -> Role-Based App", I will skip OTP for password login unless explicitly asked.
                // BUT, looking at the previous code, `handleFormSubmit` was setting `setStep('otp')`.
                // I'll assume for now Password Login -> Direct Success (or 2FA if backend enforced, but backend doesn't enforce it yet).
                // Wait, the "Login (OTP)" requirement says "User enters mobile -> Send OTP -> Enter OTP -> Verifies -> Logged in".

                // Let's make Password Login direct for now to match the "Final Flow Summary".

                if (typeof window !== 'undefined') {
                    localStorage.setItem('token', response.token);
                    localStorage.setItem('user', JSON.stringify(response.user));
                }

                setStatus({ type: 'idle' });
                setStep('success');

                const roleToRedirect = selectedRole || response.user.role || 'rider';
                const dashboardRoutes: Record<string, string> = {
                    rider: '/rider/dashboard',
                    driver: '/driver/dashboard',
                    admin: '/admin'
                };
                setTimeout(() => {
                    router.push(dashboardRoutes[roleToRedirect] || '/rider/dashboard');
                }, 1500);

            }
            // OTP flow is handled inline via handleSendOtpInline
        } catch (error: any) {
            console.error('Login Error:', error);
            const errorMsg = error?.message || 'Invalid credentials';
            setStatus({
                type: 'error',
                message: errorMsg.includes('Invalid credentials')
                    ? 'Invalid credentials. Please try again.'
                    : errorMsg
            });
        } finally {
            setLoading(false);
        }
    };

    const handleSendOtpInline = async () => {
        if (!values.email || values.email.replace(/\D/g, '').length < 10) return;
        setLoading(true);
        setStatus({ type: 'idle' });
        try {
            await authService.sendOtp(values.email);
            setIsOtpSent(true);
            setShowOtpInput(true);
            setOtpTimer(120);
        } catch (error: any) {
            setStatus({ type: 'error', message: error.message || 'Failed to send OTP.' });
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtpInline = async () => {
        setLoading(true);
        setStatus({ type: 'idle' });
        try {
            // Verify and Login
            const response = await authService.login({
                phone: values.email, // using email field as phone
                otp: otpInput
            });

            if (typeof window !== 'undefined') {
                localStorage.setItem('token', response.token);
                localStorage.setItem('user', JSON.stringify(response.user));
            }

            setStatus({ type: 'idle' });
            setStep('success');

            const roleToRedirect = selectedRole || response.user.role || 'rider';
            const dashboardRoutes: Record<string, string> = {
                rider: '/rider/dashboard',
                driver: '/driver/dashboard',
                admin: '/admin'
            };

            setTimeout(() => {
                router.push(dashboardRoutes[roleToRedirect]);
            }, 1500);

        } catch (error: any) {
            setStatus({ type: 'error', message: error.message || 'Invalid OTP' });
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = () => {
        setStatus({ type: 'idle', message: 'OTP resent successfully!' });
    };

    return (
        <div className={`min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 transition-colors duration-300 relative ${step === 'role' ? 'bg-gradient-auth-mixed' : theme.bgClass}`}>
            <Head>
                <title>Login | D-Drive</title>
            </Head>

            <AuthBackgroundBlobs role={selectedRole} />

            {/* Header / Brand Area */}
            <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md my-6">
                <AnimatedAuthLines role={selectedRole || 'rider'} />
                <div className="flex justify-center relative z-10">
                    <img src="/ddrive-logo-H.png" alt="D-Drive" className="h-16 w-auto bg-transparent" />
                </div>
            </div>

            {/* Main Content Area */}
            <div className="relative z-10 mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white/80 backdrop-blur-sm py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-xl sm:px-10 border border-white/50">

                    {step === 'loading' && (
                        <div className="flex flex-col justify-center items-center py-12 gap-4">
                            <Loader2 size={40} className="animate-spin text-slate-300" />
                            <p className="text-slate-500 text-sm font-medium">Loading...</p>
                        </div>
                    )}

                    {step === 'role' && (
                        <div className="space-y-6">
                            <h2 className="text-center text-2xl font-bold text-slate-900 mb-6">Log in to D-Drive</h2>
                            <RoleSelection
                                mode="login"
                                onRoleSelect={handleRoleSelect}
                                selectedRole={selectedRole}
                            />
                            <div className="mt-6 text-center">
                                <p className="text-sm text-slate-600">
                                    Don't have an account?{' '}
                                    <Link href="/signup" className="font-medium text-blue-600 hover:text-blue-500">
                                        Sign up
                                    </Link>
                                </p>
                            </div>
                        </div>
                    )}

                    {step === 'form' && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                            <TypingTitle
                                text="Welcome Back"
                                className={`text-center text-3xl font-semibold mb-6 ${selectedRole === 'driver' ? 'text-emerald-900' : selectedRole === 'admin' ? 'text-purple-900' : 'text-blue-900'}`}
                            />
                            <div className="mb-6 flex items-center justify-between">
                                <button
                                    onClick={() => router.push('/')}
                                    className="text-sm text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors"
                                >
                                    <ArrowLeft size={16} />
                                    Back
                                </button>
                                <div className="relative z-50">
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setIsDropdownOpen(!isDropdownOpen);
                                        }}
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-200 shadow-sm hover:bg-slate-50 transition-all text-slate-700 font-medium text-sm`}
                                    >
                                        <span className="capitalize">{selectedRole}</span>
                                        <ChevronRight size={14} className={`text-slate-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-90' : ''}`} />
                                    </button>

                                    {isDropdownOpen && (
                                        <div className="absolute top-0 left-full ml-2 z-[999] bg-white rounded-md border border-slate-100 shadow-lg min-w-[120px] overflow-hidden p-1 flex flex-col gap-0.5">
                                            {(['rider', 'driver'] as UserRole[]).map((role) => (
                                                <button
                                                    key={role}
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleRoleSelect(role);
                                                        setIsDropdownOpen(false);
                                                    }}
                                                    className={`w-full text-left px-3 py-2 rounded text-sm transition-colors flex items-center justify-between
                                                        ${selectedRole === role
                                                            ? `bg-slate-50 font-semibold ${role === 'driver' ? 'text-emerald-600' : 'text-blue-600'}`
                                                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                                        }`}
                                                >
                                                    <span className="capitalize">As {role}</span>
                                                    {selectedRole === role && <div className={`w-1.5 h-1.5 rounded-full ${role === 'driver' ? 'bg-emerald-500' : 'bg-blue-500'}`} />}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex bg-slate-100 p-1 rounded-lg mb-6">
                                <button
                                    type="button"
                                    onClick={() => setValues(prev => ({ ...prev, loginMethod: 'password' }))}
                                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${values.loginMethod === 'password' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    Password
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setValues(prev => ({ ...prev, loginMethod: 'otp' }))}
                                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${values.loginMethod === 'otp' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    OTP
                                </button>
                            </div>

                            <form className="space-y-6" onSubmit={handleFormSubmit} noValidate>
                                <div className="space-y-4">
                                    {values.loginMethod === 'password' ? (
                                        <>
                                            <FormField
                                                name="email"
                                                type="text"
                                                label="Email or Phone Number"
                                                placeholder="Email or Phone"
                                                value={values.email}
                                                onChange={handleChange}
                                                error={errors.email}
                                                autoComplete="username"
                                                required
                                                className={`${theme.focus}`}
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
                                                    className={`${theme.focus}`}
                                                />
                                                <div className="flex justify-between items-center pt-1">
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            id="rememberMe"
                                                            name="rememberMe"
                                                            type="checkbox"
                                                            checked={values.rememberMe}
                                                            onChange={handleChange}
                                                            className={`h-4 w-4 rounded border-slate-300 ${theme.text.replace('text-', 'text-').replace('600', '600')} focus:ring-opacity-50 cursor-pointer`}
                                                        />
                                                        <label htmlFor="rememberMe" className="text-sm text-slate-600 cursor-pointer select-none">Remember me</label>
                                                    </div>
                                                    <Link
                                                        href="/forgot-password"
                                                        className={`text-xs font-semibold ${theme.link}`}
                                                    >
                                                        Forgot Password?
                                                    </Link>
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <FormField
                                                name="email"
                                                type="tel"
                                                label="Mobile Number"
                                                placeholder="+91 98765 43210"
                                                value={values.email}
                                                onChange={handleChange}
                                                error={errors.email}
                                                autoComplete="tel"
                                                required
                                                className={`${theme.focus}`}
                                                suffixAction={
                                                    (otpTimer > 0) ? (
                                                        <button
                                                            type="button"
                                                            disabled
                                                            className="text-xs font-semibold px-3 py-1.5 rounded-md bg-slate-100 text-slate-500 cursor-not-allowed border border-slate-200"
                                                        >
                                                            {formatTime(otpTimer)}
                                                        </button>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            onClick={handleSendOtpInline}
                                                            disabled={!values.email || values.email.length < 10 || loading}
                                                            className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${!values.email || values.email.length < 10
                                                                ? 'text-slate-400 bg-slate-100 cursor-not-allowed'
                                                                : 'text-blue-600 bg-blue-50 hover:bg-blue-100 active:bg-blue-200'
                                                                }`}
                                                        >
                                                            {loading && !isOtpSent ? (
                                                                <Loader2 size={14} className="animate-spin" />
                                                            ) : (
                                                                isOtpSent ? "Resend OTP" : "Send OTP"
                                                            )}
                                                        </button>
                                                    )
                                                }
                                            />
                                            {(showOtpInput || otpTimer > 0) && (
                                                <div className="mt-4 animate-in fade-in duration-300">
                                                    <FormField
                                                        label="One-Time Password (OTP)"
                                                        placeholder="Enter 6-digit code"
                                                        value={otpInput}
                                                        onChange={(e) => {
                                                            const val = e.target.value.replace(/\D/g, '').slice(0, 6);
                                                            setOtpInput(val);
                                                        }}
                                                        maxLength={6}
                                                        className={`tracking-widest font-mono text-lg ${theme.focus}`}
                                                        suffixAction={
                                                            <button
                                                                type="button"
                                                                onClick={handleVerifyOtpInline}
                                                                disabled={otpInput.length !== 6 || loading}
                                                                className={`px-3 py-1 text-xs font-bold rounded uppercase tracking-wider transition-colors ${otpInput.length === 6
                                                                    ? (selectedRole === 'driver' ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-blue-600 text-white hover:bg-blue-700')
                                                                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                                    }`}
                                                            >
                                                                {loading && isOtpSent ? <Loader2 size={12} className="animate-spin" /> : 'VERIFY'}
                                                            </button>
                                                        }
                                                    />
                                                    <div className="mt-1 flex justify-between items-center px-1">
                                                        <p className="text-xs text-slate-500">
                                                            Enter the code sent to your phone.
                                                        </p>
                                                        <span className="text-xs font-mono text-slate-400 select-all">Test: 123456</span>
                                                    </div>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>

                                {status.type === 'error' && (
                                    <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm flex items-center gap-2 border border-red-100">
                                        <AlertCircle size={16} />
                                        {status.message}
                                    </div>
                                )}

                                {values.loginMethod === 'password' && (
                                    <Button
                                        type="submit"
                                        variant={theme.btnVariant}
                                        className={`w-full h-11 text-base font-semibold shadow-lg ${theme.btnClass}`}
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
                                )}
                            </form>

                            <div className="mt-6">
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-slate-200" />
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="bg-white px-2 text-slate-500">Or continue with</span>
                                    </div>
                                </div>
                                <div className="mt-6 text-center">
                                    <p className="text-sm text-slate-500">
                                        Don't have an account?{' '}
                                        <Link href={`/signup?role=${selectedRole || 'rider'}`} className={`font-semibold ${theme.link}`}>
                                            Sign up
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}



                    {step === 'success' && (
                        <AuthSuccess
                            message="Login Successful"
                            subMessage="Welcome back! Redirecting..."
                        />
                    )}

                </div>
                {/* Footer Links */}
                <div className="mt-6 flex justify-center space-x-6 text-xs text-slate-400">
                    <Link href="/terms" className="hover:text-slate-600">Terms of Use</Link>
                    <Link href="/privacy" className="hover:text-slate-600">Privacy Policy</Link>
                </div>
            </div>
        </div>
    );
}
