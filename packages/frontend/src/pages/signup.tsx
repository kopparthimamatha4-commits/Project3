import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { FormField } from '@/components/ui/FormField';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { RoleSelection, UserRole } from '@/components/ui/RoleSelection';
import Link from 'next/link';
import { authService } from '@/services/auth.service';
import { ArrowLeft, Loader2, AlertCircle, ChevronRight, CheckCircle, ChevronDown } from 'lucide-react';
import Head from 'next/head';
import { AuthBackgroundBlobs } from '@/components/auth/AuthBackgroundBlobs';
import { AnimatedAuthLines } from '@/components/auth/AnimatedAuthLines';
import { TypingTitle } from '@/components/ui/TypingTitle';
import { AuthSuccess } from '@/components/auth/AuthSuccess';

type Step = 'role' | 'form' | 'success' | 'loading';

export default function SignupPage() {
    const router = useRouter();
    const { setUser, setProfile } = useAuth();
    const [step, setStep] = useState<Step>(() => {
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            const role = params.get('role');
            if (role && ['rider', 'driver', 'admin'].includes(role)) return 'form';
            return 'role';
        }
        return 'loading';
    });
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedRole, setSelectedRole] = useState<UserRole | undefined>(() => {
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            const role = params.get('role') as UserRole;
            if (role && ['rider', 'driver', 'admin'].includes(role)) return role;
        }
        return undefined;
    });
    const [pendingAuth, setPendingAuth] = useState<{ user: any, profile: any } | null>(null);

    useEffect(() => {
        if (step === 'success') return;

        // Auto-redirect if already logged in - check immediately
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        const userStr = typeof window !== 'undefined' ? localStorage.getItem('user') : null;

        if (token && userStr && router.isReady) {
            try {
                const user = JSON.parse(userStr);
                const role = user.role || 'rider';
                const dashboardRoutes = {
                    rider: '/rider/dashboard',
                    driver: '/driver/dashboard',
                    admin: '/admin'
                };
                // @ts-ignore
                if (dashboardRoutes[role]) {
                    // @ts-ignore
                    router.replace(dashboardRoutes[role]);
                    return;
                }
            } catch (e) {
                console.error("Error parsing user for redirect", e);
            }
        }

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
            }
        }
    }, [router.isReady, router.query, selectedRole, step]);

    const [values, setValues] = useState({
        fullName: '',
        email: '',
        phone: '',
        gender: '',
        password: '',
        confirmPassword: '',
        acceptTerms: false
    });
    const [errors, setErrors] = useState<{
        fullName?: string;
        email?: string;
        phone?: string;
        gender?: string;
        password?: string;
        confirmPassword?: string;
        acceptTerms?: string;
    }>({});
    const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message?: string }>({
        type: 'idle'
    });
    const [loading, setLoading] = useState(false);

    // OTP State
    const [isOtpSent, setIsOtpSent] = useState(false);
    const [isOtpVerified, setIsOtpVerified] = useState(false);
    const [showOtpInput, setShowOtpInput] = useState(false);
    const [otpInput, setOtpInput] = useState('');
    const [isVerifyingPhone, setIsVerifyingPhone] = useState(false);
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

    const handleSendPhoneOtp = async () => {
        if (!values.phone) return;
        setIsVerifyingPhone(true);
        setStatus({ type: 'idle' });
        try {
            await authService.sendOtp(values.phone);
            setIsOtpSent(true);
            setShowOtpInput(true);
            setOtpTimer(120);
        } catch (error) {
            console.error(error);
            setStatus({ type: 'error', message: 'Failed to send OTP.' });
        } finally {
            setIsVerifyingPhone(false);
        }
    };

    const handleVerifyPhoneOtp = async () => {
        setIsVerifyingPhone(true);
        setStatus({ type: 'idle' });
        try {
            // Verify OTP with role for new user creation
            const response = await authService.verifyOtp(values.phone, otpInput, selectedRole);

            if (response.success && response.token) {
                // Store token and user data
                authService.storeAuthData(response.token, response.user, response.profile);
                setIsOtpVerified(true);
                setShowOtpInput(false);
                setErrors((prev) => ({ ...prev, phone: undefined }));
            } else {
                setStatus({ type: 'error', message: response.message || 'Verification failed' });
            }
        } catch (error: any) {
            console.error('OTP Verification Error:', error);
            setStatus({ type: 'error', message: error?.message || 'Invalid OTP. Please try again.' });
        } finally {
            setIsVerifyingPhone(false);
        }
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

    useEffect(() => {
        if (!router.isReady) return;
        const role = router.query.role as UserRole;
        if (role && ['rider', 'driver', 'admin'].includes(role)) {
            setSelectedRole(role);
            setStep('form');
        }
    }, [router.isReady, router.query.role]);

    const handleRoleSelect = (role: UserRole) => {
        router.push({
            pathname: router.pathname,
            query: { ...router.query, role }
        }, undefined, { shallow: true });
    };
    const theme = getRoleTheme();

    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = event.target;
        const checked = (event.target as HTMLInputElement).checked;

        setValues((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        setErrors((prev) => ({ ...prev, [name]: undefined }));
        setStatus({ type: 'idle' });
    };

    const validate = () => {
        const nextErrors: typeof errors = {};

        if (!values.fullName.trim()) {
            nextErrors.fullName = 'Full name is required.';
        } else if (!/^[a-zA-Z\s]+$/.test(values.fullName)) {
            nextErrors.fullName = 'Name should only contain letters.';
        }

        if (!values.email.trim()) {
            nextErrors.email = 'Email is required.';
        } else if (!/^[\w-.]+@([\w-]+\.)+[a-z]{2,}$/i.test(values.email)) {
            nextErrors.email = 'Enter a valid email address.';
        }

        if (!values.phone.trim()) {
            nextErrors.phone = 'Phone number is required.';
        } else if (!/^\d{10}$/.test(values.phone.replace(/\D/g, ''))) {
            nextErrors.phone = 'Enter a valid 10-digit phone number.';
        } else if (!isOtpVerified) {
            nextErrors.phone = 'Please verify your phone number.';
        }

        if (!values.gender) {
            nextErrors.gender = 'Please select a gender.';
        }

        if (!values.password) {
            nextErrors.password = 'Password is required.';
        } else if (values.password.length < 6) {
            nextErrors.password = 'Password must be at least 6 characters.';
        }
        if (values.password !== values.confirmPassword) {
            nextErrors.confirmPassword = 'Passwords do not match.';
        }

        if (!values.acceptTerms) {
            nextErrors.acceptTerms = 'You must accept the terms.';
        }

        return nextErrors;
    };

    const handleSuccessRedirect = () => {
        if (!pendingAuth) return;

        if (pendingAuth.user) {
            setUser(pendingAuth.user);
            setProfile(pendingAuth.profile);
        }

        const role = selectedRole;
        const dashboardRoutes = {
            rider: '/rider/dashboard',
            driver: '/driver/dashboard',
            admin: '/admin'
        } as const;

        if (role && dashboardRoutes[role as keyof typeof dashboardRoutes]) {
            router.push(dashboardRoutes[role as keyof typeof dashboardRoutes]);
        } else {
            router.push('/rider/dashboard');
        }
    };

    const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length) {
            setErrors(validationErrors);
            return;
        }

        if (!selectedRole) {
            setStatus({ type: 'error', message: 'Please select a role' });
            return;
        }

        setLoading(true);
        setStatus({ type: 'idle' });

        try {
            const response = await authService.completeSignup({
                fullName: values.fullName.trim(),
                email: values.email.trim(),
                phone: values.phone.trim(),
                password: values.password.trim(),
                role: selectedRole,
                gender: values.gender,
            });

            if (response.success) {
                // Update local storage with fresh profile data (name, email etc)
                // Use token from response (new signup) or existing token (legacy flow)
                const token = response.token || localStorage.getItem('token');

                if (token && response.user) {
                    authService.storeAuthData(token, response.user, response.profile);
                }

                setPendingAuth({ user: response.user, profile: response.profile });
                setStep('success');

            } else {
                setStatus({
                    type: 'error',
                    message: response.message || 'Signup failed. Please try again.'
                });
            }
        } catch (error: any) {
            let errorMessage = error?.message || 'Signup failed. Please try again.';
            if (errorMessage.includes('User already exists')) {
                setStatus({
                    type: 'error',
                    message: 'User already exists. Redirecting to login...'
                });
                setTimeout(() => {
                    router.push('/login');
                }, 1000);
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

    return (
        <div className={`min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 transition-colors duration-300 relative overflow-x-hidden ${step === 'role' ? 'bg-gradient-auth-mixed' : theme.bgClass}`}>
            <Head>
                <title>Sign Up | D-Drive</title>
            </Head>

            <AuthBackgroundBlobs role={selectedRole} />

            <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md my-6">
                <AnimatedAuthLines role={selectedRole || 'rider'} />
                <div className="flex justify-center relative z-10 w-full">
                    <button onClick={() => router.push('/')} className="h-16 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                        <img src="/ddrive-logo-H.png" alt="D-Drive" className="h-16 w-auto bg-transparent object-contain" />
                    </button>
                </div>
            </div>

            <div className={`relative z-10 mt-8 sm:mx-auto sm:w-full ${step === 'form' ? 'sm:max-w-xl' : 'sm:max-w-md'}`}>
                <div className={`${step === 'role' ? 'p-0 sm:p-4' : 'bg-white/80 backdrop-blur-sm py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-xl sm:px-10 border border-white/50'}`}>

                    {step === 'loading' && (
                        <div className="flex flex-col justify-center items-center py-12 gap-4">
                            <Loader2 size={40} className="animate-spin text-slate-300" />
                            <p className="text-slate-500 text-sm font-medium">Loading...</p>
                        </div>
                    )}

                    {step === 'role' && (
                        <div className="space-y-6">
                            <h2 className="text-center text-3xl font-bold text-slate-800 tracking-tight">
                                Choose the role
                            </h2>
                            <RoleSelection
                                mode="signup"
                                onRoleSelect={handleRoleSelect}
                                selectedRole={selectedRole}
                            />
                            <div className="mt-4 text-center">
                                <p className="text-sm text-slate-600">
                                    Already have an account?{' '}
                                    <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
                                        Log in
                                    </Link>
                                </p>
                            </div>
                        </div>
                    )}

                    {step === 'form' && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                            <TypingTitle
                                text="Create Account"
                                className={`text-center text-3xl font-semibold mb-6 ${selectedRole === 'driver' ? 'text-emerald-900' : selectedRole === 'admin' ? 'text-purple-900' : 'text-blue-900'}`}
                            />
                            <div className="mb-6 flex items-center justify-between">
                                <button
                                    onClick={() => router.push('/signup')}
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

                            <form className="space-y-5" onSubmit={handleFormSubmit} noValidate>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <FormField
                                        name="fullName"
                                        label="Full Name"
                                        placeholder="John Doe"
                                        value={values.fullName}
                                        onChange={handleChange}
                                        error={errors.fullName}
                                        autoComplete="name"
                                        required
                                        className={`${theme.focus}`}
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
                                        className={`${theme.focus}`}
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <FormField
                                        name="phone"
                                        type="tel"
                                        label="Phone Number"
                                        placeholder="+91 98765 43210"
                                        value={values.phone}
                                        onChange={(e) => {
                                            handleChange(e);
                                            setIsOtpVerified(false);
                                            setIsOtpSent(false);
                                            setShowOtpInput(false);
                                            setOtpTimer(0);
                                        }}
                                        error={errors.phone}
                                        autoComplete="tel"
                                        required
                                        className={`${theme.focus}`}
                                        suffixAction={
                                            isOtpVerified ? (
                                                <span className="text-emerald-600 font-medium text-xs flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
                                                    <CheckCircle size={12} /> Verified
                                                </span>
                                            ) : (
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
                                                        onClick={handleSendPhoneOtp}
                                                        disabled={!values.phone || values.phone.length < 10 || isVerifyingPhone}
                                                        className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${!values.phone || values.phone.length < 10
                                                            ? 'text-slate-400 bg-slate-100 cursor-not-allowed'
                                                            : 'text-blue-600 bg-blue-50 hover:bg-blue-100 active:bg-blue-200'
                                                            }`}
                                                    >
                                                        {isVerifyingPhone ? (
                                                            <Loader2 size={14} className="animate-spin" />
                                                        ) : (
                                                            isOtpSent ? "Resend OTP" : "Send OTP"
                                                        )}
                                                    </button>
                                                )
                                            )
                                        }
                                    />

                                    {/* Inline OTP Input - Standard Style */}
                                    {(showOtpInput || otpTimer > 0) && !isOtpVerified && (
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
                                                        onClick={handleVerifyPhoneOtp}
                                                        disabled={otpInput.length !== 6 || isVerifyingPhone}
                                                        className={`px-3 py-1 text-xs font-bold rounded uppercase tracking-wider transition-colors ${otpInput.length === 6
                                                            ? (selectedRole === 'driver' ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-blue-600 text-white hover:bg-blue-700')
                                                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                            }`}
                                                    >
                                                        {isVerifyingPhone ? <Loader2 size={12} className="animate-spin" /> : 'VERIFY'}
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
                                </div>

                                {/* Gender Selection */}
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-medium text-slate-700">Gender <span className="text-red-500">*</span></label>
                                    <div className="flex gap-4">
                                        {['Male', 'Female', 'Other'].map((g) => (
                                            <label key={g} className="flex items-center gap-2 cursor-pointer group">
                                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${values.gender === g ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-white'}`}>
                                                    {values.gender === g && <div className="w-2 h-2 rounded-full bg-blue-500" />}
                                                </div>
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value={g}
                                                    checked={values.gender === g}
                                                    onChange={handleChange}
                                                    className="hidden"
                                                />
                                                <span className={`text-sm ${values.gender === g ? 'text-slate-900 font-medium' : 'text-slate-600 group-hover:text-slate-800'}`}>{g}</span>
                                            </label>
                                        ))}
                                    </div>
                                    {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <FormField
                                        name="password"
                                        type="password"
                                        label="Password"
                                        placeholder="Min. 6 characters"
                                        value={values.password}
                                        onChange={handleChange}
                                        error={errors.password}
                                        autoComplete="new-password"
                                        required
                                        className={`${theme.focus}`}
                                    />
                                    <FormField
                                        name="confirmPassword"
                                        type="password"
                                        label="Confirm Password"
                                        placeholder="Retype password"
                                        value={values.confirmPassword}
                                        onChange={handleChange}
                                        error={errors.confirmPassword}
                                        autoComplete="new-password"
                                        required
                                        className={`${theme.focus}`}
                                    />
                                </div>

                                {/* Terms Checkbox */}
                                <div className="flex items-start gap-3 pt-2">
                                    <div className="flex items-center h-5">
                                        <input
                                            id="acceptTerms"
                                            name="acceptTerms"
                                            type="checkbox"
                                            checked={values.acceptTerms}
                                            onChange={handleChange}
                                            className={`h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer`}
                                        />
                                    </div>
                                    <div className="text-sm">
                                        <label htmlFor="acceptTerms" className="font-medium text-slate-700 cursor-pointer">
                                            I agree to the{' '}
                                            <a href="#" className={`${theme.link} font-semibold hover:underline`}>
                                                Terms of Service
                                            </a>{' '}
                                            and{' '}
                                            <a href="#" className={`${theme.link} font-semibold hover:underline`}>
                                                Privacy Policy
                                            </a>
                                        </label>
                                        {errors.acceptTerms && <p className="text-red-500 text-xs mt-1">{errors.acceptTerms}</p>}
                                    </div>
                                </div>

                                {status.message && (
                                    <div className={`p-4 rounded-lg flex items-start gap-2.5 animate-in fade-in slide-in-from-bottom-2 ${status.type === 'error' ? 'bg-red-50 text-red-900 border border-red-100' : 'bg-emerald-50 text-emerald-900 border border-emerald-100'}`}>
                                        <AlertCircle size={18} className={`shrink-0 mt-0.5 ${status.type === 'error' ? 'text-red-600' : 'text-emerald-600'}`} />
                                        <p className="text-sm font-medium leading-tight">{status.message}</p>
                                    </div>
                                )}

                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className={`w-full py-2.5 text-base shadow-lg hover:shadow-xl transition-all ${theme.btnClass}`}
                                    variant={theme.btnVariant}
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 size={18} className="animate-spin mr-2" />
                                            Creating Account...
                                        </>
                                    ) : (
                                        'Create Account'
                                    )}
                                </Button>

                                <div className="mt-6 text-center">
                                    <p className="text-sm text-slate-600">
                                        Already have an account?{' '}
                                        <Link href="/login" className={`font-medium transition-colors ${theme.link}`}>
                                            Login
                                        </Link>
                                    </p>
                                </div>
                            </form>
                        </div>
                    )}

                    {step === 'success' && (
                        <AuthSuccess
                            message="Signup successful"
                            subMessage="Welcome to D-Drive!"
                            duration={1.5}
                            onComplete={handleSuccessRedirect}
                        />
                    )}
                </div>
            </div>
        </div >
    );
}
