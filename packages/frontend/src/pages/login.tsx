<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { RoleSelection, UserRole } from '@/components/ui/RoleSelection';
import Link from 'next/link';
import { authService } from '@/services/auth.service';
import { ArrowLeft, Loader2, AlertCircle, ChevronRight } from 'lucide-react';
import Head from 'next/head';
import { AuthBackgroundBlobs } from '@/components/auth/AuthBackgroundBlobs';
import { AnimatedAuthLines } from '@/components/auth/AnimatedAuthLines';
import { TypingTitle } from '@/components/ui/TypingTitle';
import { AuthSuccess } from '@/components/auth/AuthSuccess';

type Step = 'role' | 'form' | 'otp' | 'loading' | 'success';

export default function LoginPage() {
    const router = useRouter();
    const { setUser, setProfile } = useAuth();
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
            nextErrors.email = values.loginMethod === 'otp' ? 'Phone number is required.' : 'Mobile number or Email is required.';
        } else {
            // Basic validation - validate 10 digits for phone
            const cleanedInput = values.email.replace(/\D/g, '');
            if (/^\d+$/.test(values.email.trim())) {
                if (cleanedInput.length !== 10) {
                    nextErrors.email = 'Enter a valid 10-digit mobile number.';
                }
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
        console.log('[Login] Starting login flow with method:', values.loginMethod);

        try {
            if (values.loginMethod === 'password') {
                const response = await authService.loginWithPassword(
                    values.email.trim(),
                    values.password.trim()
                );
                console.log('[Login] API Response received:', response);

                if (typeof window !== 'undefined') {
                    // Store in local storage immediately
                    console.log('[Login] Storing auth data to localStorage');
                    authService.storeAuthData(response.token || '', response.user, response.profile);
                }

                setStatus({ type: 'idle' });
                console.log('[Login] Setting step to SUCCESS');
                setStep('success');

                // CRITICAL: Use actual user role from backend, NOT the selected role from UI
                const userRole = response.user?.role || 'rider';
                const dashboardRoutes: Record<string, string> = {
                    rider: '/rider/dashboard',
                    driver: '/driver/dashboard',
                    admin: '/admin'
                };

                console.log(`[Login] Scheduling redirect to ${dashboardRoutes[userRole]} in 5000ms`);
                setTimeout(() => {
                    console.log('[Login] Executing delayed redirect updates...');
                    // Update global state only when ready to redirect
                    setUser(response.user);
                    setProfile(response.profile);

                    router.push(dashboardRoutes[userRole] || '/rider/dashboard');
                }, 5000);

            }
            // OTP flow is handled inline via handleSendOtpInline
        } catch (error: any) {
            console.error('[Login] Error caught:', error);

            let message = 'Invalid credentials. Please try again.';

            // Try to extract readable message
            if (error?.response?.data) {
                const data = error.response.data;
                if (data.errors && Array.isArray(data.errors) && data.errors.length > 0) {
                    message = data.errors[0].msg || data.message;
                } else if (data.message) {
                    message = data.message;
                }
            } else if (error.message) {
                // Check if message is JSON
                try {
                    const parsed = JSON.parse(error.message);
                    if (parsed.message) message = parsed.message;
                    if (parsed.errors?.[0]?.msg) message = parsed.errors[0].msg;
                } catch (e) {
                    message = error.message;
                }
            }

            setStatus({
                type: 'error',
                message
            });
        } finally {
            // Only turn off loading if we are NOT in success state
            // Actually, for simplicity, we can turn it off, as 'success' step hides the form anyway.
            console.log('[Login] Finally block - stopping specific loading state');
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
            // Verify OTP and Login (no role needed for existing users)
            const response = await authService.verifyOtp(values.email, otpInput);

            if (response.success && response.token && response.user) {
                // Store auth data
                authService.storeAuthData(response.token, response.user, response.profile);

                setStatus({ type: 'idle' });
                setStep('success');

                const roleToRedirect = response.user.role || 'rider';
                const dashboardRoutes: Record<string, string> = {
                    rider: '/rider/dashboard',
                    driver: '/driver/dashboard',
                    admin: '/admin'
                };

                setTimeout(() => {
                    // Update global state only when ready to redirect
                    setUser(response.user); // Should potentially delay this too? 
                    // Let's keep it consistent:
                    // Only update global context if we want to trigger app-wide changes
                    // Ideally we delay it here too but OTP wasn't the complaint.
                    // Leaving as is for OTP since password was the issue.

                    router.push(dashboardRoutes[roleToRedirect] || '/rider/dashboard');
                }, 5000); // Updated to 5000ms for consistency
            } else {
                setStatus({ type: 'error', message: response.message || 'Login failed' });
            }

        } catch (error: any) {
            setStatus({ type: 'error', message: error.message || 'Invalid OTP' });
        } finally {
            setLoading(false);
        }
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
                    <button onClick={() => router.push('/')} className="h-16 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                        <img src="/ddrive-logo-H.png" alt="D-Drive" className="h-16 w-auto bg-transparent" />
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="relative z-10 mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className={`${step === 'role' ? 'p-0 sm:p-4' : 'bg-white/80 backdrop-blur-sm py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-xl sm:px-10 border border-white/50'}`}>

                    {step === 'loading' && (
                        <div className="flex flex-col justify-center items-center py-12 gap-4">
                            <Loader2 size={40} className="animate-spin text-slate-300" />
                            <p className="text-slate-500 text-sm font-medium">Loading...</p>
                        </div>
                    )}

                    {step === 'role' && (
                        <div className="space-y-6">
                            <h2 className="text-center text-3xl font-bold text-slate-800 tracking-tight">Choose the Role</h2>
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
                                    onClick={() => router.push('/login')}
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
                            message="Login successful"
                            subMessage="Welcome back!"
                            duration={5}
                        />
                    )}

                </div>
                {/* Footer Links - Only show on form step */}
                {step === 'form' && (
                    <div className="mt-6 flex justify-center space-x-6 text-xs text-slate-400">
                        <Link href="/terms" className="hover:text-slate-600">Terms of Use</Link>
                        <Link href="/privacy" className="hover:text-slate-600">Privacy Policy</Link>
                    </div>
                )}
            </div>
=======
import React from 'react';

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <h1 className="text-2xl">Login Page</h1>
>>>>>>> origin/feature/all-ui-updates
        </div>
    );
}
