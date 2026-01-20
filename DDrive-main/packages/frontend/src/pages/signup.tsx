import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { RoleSelection, UserRole } from '@/components/shared/RoleSelection';
import { OTPVerification } from '@/components/ui/OTPVerification';
import Link from 'next/link';
import { authService } from '@/services/auth.service';
import { ArrowLeft, Loader2, AlertCircle, ChevronDown, ChevronRight, CheckCircle } from 'lucide-react';
import Head from 'next/head';
import { AuthBackgroundBlobs } from '@/components/auth/AuthBackgroundBlobs';
import { AnimatedAuthLines } from '@/components/auth/AnimatedAuthLines';
import { TypingTitle } from '@/components/ui/TypingTitle';

const VEHICLE_MODELS = {
    '2w': [
        'Access 125', 'Activa 6G', 'Apache RTR', 'Avenger', 'Burgman',
        'Dio', 'Fascino', 'Jupiter', 'Ola S1', 'Pulsar 150',
        'Royal Enfield Classic', 'Splendor Plus', 'Unicorn'
    ],
    '4w': [
        'Alto 800', 'Baleno', 'Brezza', 'City', 'Creta',
        'Ertiga', 'Fortuner', 'Grand i10', 'Innova Crysta', 'Kwid',
        'Nexon', 'Scorpio', 'Swift', 'Thar', 'Verna', 'Wagon R', 'XUV700'
    ]
};

type VehicleCategory = '2w' | '4w';

type Step = 'role' | 'form' | 'otp' | 'loading';

export default function SignupPage() {
    const router = useRouter();
    const [step, setStep] = useState<Step>('loading');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedRole, setSelectedRole] = useState<UserRole | undefined>();

    useEffect(() => {
        if (!router.isReady) return;

        if (router.query.role) {
            const role = router.query.role as UserRole;
            // Validate role
            if (['rider', 'driver', 'admin'].includes(role)) {
                // Only update if different to prevent re-renders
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
        fullName: '',
        email: '',
        phone: '',
        gender: '',
        password: '',
        confirmPassword: '',
        city: '',
        vehicleCategory: '4w' as VehicleCategory,
        vehicleType: 'Car',
        vehicleModel: '',
        vehicleNumber: '',
        fuelType: 'Petrol',
        transmission: 'Manual',
        licenseNumber: '',
        experience: '',
        acceptTerms: false
    });
    const [errors, setErrors] = useState<{
        fullName?: string;
        email?: string;
        phone?: string;
        gender?: string;
        password?: string;
        confirmPassword?: string;
        city?: string;
        vehicleCategory?: string;
        vehicleType?: string;
        vehicleModel?: string;
        vehicleNumber?: string;
        fuelType?: string;
        transmission?: string;
        licenseNumber?: string;
        experience?: string;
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
            await authService.verifyOtp(values.phone, otpInput);
            setIsOtpVerified(true);
            setShowOtpInput(false);
            setErrors((prev) => ({ ...prev, phone: undefined }));
        } catch (error) {
            console.error(error);
            setStatus({ type: 'error', message: 'Invalid OTP. Please try again.' });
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
    const theme = getRoleTheme();

    const handleRoleSelect = (role: UserRole) => {
        setSelectedRole(role);
        setStep('form');
        router.push(
            { pathname: router.pathname, query: { ...router.query, role } },
            undefined,
            { shallow: true }
        );
    };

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

        // Strict Name: Only letters and spaces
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

        // Strict Phone: 10 digits
        if (!values.phone.trim()) {
            nextErrors.phone = 'Phone number is required.';
        } else if (!/^\d{10}$/.test(values.phone.replace(/\D/g, ''))) {
            nextErrors.phone = 'Enter a valid 10-digit phone number.';
        } else if (!isOtpVerified) {
            nextErrors.phone = 'Please verify your phone number.';
        }

        // Gender Check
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

        if (selectedRole === 'rider') {
            // Strict Vehicle Number: alphanumeric
            if (!values.vehicleNumber.trim()) {
                nextErrors.vehicleNumber = 'Vehicle number is required.';
            } else if (!/^[A-Z0-9]+$/i.test(values.vehicleNumber.replace(/\s/g, ''))) {
                nextErrors.vehicleNumber = 'Invalid format (Use uppercase & numbers).';
            }

            if (!values.vehicleModel?.trim()) nextErrors.vehicleModel = 'Vehicle model is required.';
        }

        if (selectedRole === 'driver') {
            if (!values.city.trim()) nextErrors.city = 'City is required for drivers.';
            if (!values.licenseNumber?.trim()) nextErrors.licenseNumber = 'Driving license number is required.';
            if (!values.experience?.trim()) nextErrors.experience = 'Experience is required.';
        }

        if (!values.acceptTerms) {
            nextErrors.acceptTerms = 'You must accept the terms.';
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
                role: selectedRole,
                city: values.city.trim(),
                gender: values.gender,
                // Rider sends vehicle info
                vehicleCategory: selectedRole === 'rider' ? values.vehicleCategory : undefined,
                vehicleType: selectedRole === 'rider' ? values.vehicleType : undefined,
                vehicleNumber: selectedRole === 'rider' ? values.vehicleNumber.trim().toUpperCase() : undefined,
                // Additional fields
                transmission: selectedRole === 'rider' ? values.transmission : undefined,
                vehicleModel: selectedRole === 'rider' ? values.vehicleModel.trim() : undefined,
                fuelType: selectedRole === 'rider' ? values.fuelType : undefined,
                licenseNumber: selectedRole === 'driver' ? values.licenseNumber?.trim() : undefined,
                experience: selectedRole === 'driver' ? values.experience : undefined,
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
                    router.push(dashboardRoutes[selectedRole]);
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
                <div className="space-y-4">
                    <FormField
                        name="city"
                        label="Driving City"
                        placeholder="Hyderabad"
                        value={values.city}
                        onChange={handleChange}
                        error={errors.city}
                        required
                        className={`${theme.focus}`}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            name="licenseNumber"
                            label="Driving License Number"
                            placeholder="DL-1234567890"
                            value={values.licenseNumber || ''}
                            onChange={handleChange}
                            error={errors.licenseNumber}
                            required
                            className={`${theme.focus}`}
                        />
                        <FormField
                            name="experience"
                            label="Experience (Years)"
                            placeholder="e.g. 5"
                            type="number"
                            value={values.experience || ''}
                            onChange={handleChange}
                            error={errors.experience}
                            required
                            className={`${theme.focus}`}
                        />
                    </div>
                </div>
            );
        }

        // Rider now provides vehicle info for drivers to drive
        if (selectedRole === 'rider') {
            const availableModels = values.vehicleCategory ? VEHICLE_MODELS[values.vehicleCategory] : [];

            return (
                <div className="space-y-4">
                    <FormField
                        name="city"
                        label="City (Optional)"
                        placeholder="Hyderabad"
                        value={values.city}
                        onChange={handleChange}
                        className={`${theme.focus}`}
                    />
                    <div className="p-4 bg-slate-50/50 rounded-lg border border-slate-100 space-y-4">
                        <h4 className="text-sm font-semibold text-slate-700">Your Vehicle Details <span className="font-normal text-slate-500">(for driver to drive)</span></h4>

                        {/* Vehicle Category Selection */}
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Vehicle Category <span className="text-red-500">*</span></label>
                            <div className="flex gap-4 mt-1">
                                {[
                                    { value: '2w', label: 'Two-Wheeler' },
                                    { value: '4w', label: 'Four-Wheeler' }
                                ].map((cat) => (
                                    <label key={cat.value} className="flex items-center gap-2 cursor-pointer group">
                                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${values.vehicleCategory === cat.value ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-white'}`}>
                                            {values.vehicleCategory === cat.value && <div className="w-2 h-2 rounded-full bg-blue-500" />}
                                        </div>
                                        <input
                                            type="radio"
                                            name="vehicleCategory"
                                            value={cat.value}
                                            checked={values.vehicleCategory === cat.value}
                                            onChange={handleChange}
                                            className="hidden"
                                        />
                                        <span className={`text-sm ${values.vehicleCategory === cat.value ? 'text-slate-900 font-medium' : 'text-slate-600 group-hover:text-slate-800'}`}>{cat.label}</span>
                                    </label>
                                ))}
                            </div>
                            {errors.vehicleCategory && <p className="text-red-500 text-xs mt-1">{errors.vehicleCategory}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Dynamic Model Dropdown */}
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Vehicle Model <span className="text-red-500">*</span></label>
                                <select
                                    name="vehicleModel"
                                    value={values.vehicleModel}
                                    onChange={handleChange}
                                    className={`w-full h-11 rounded-lg px-3 bg-white border border-slate-300 outline-none transition-all ${theme.focus} text-sm text-slate-900 focus:border-transparent focus:ring-2`}
                                    disabled={!values.vehicleCategory}
                                >
                                    <option value="" disabled>Select Model</option>
                                    {availableModels.map((model) => (
                                        <option key={model} value={model}>{model}</option>
                                    ))}
                                </select>
                                {errors.vehicleModel && <p className="text-red-500 text-xs mt-1">{errors.vehicleModel}</p>}
                            </div>

                            <FormField
                                name="vehicleNumber"
                                label="Vehicle Number"
                                placeholder="TS09AB1234"
                                value={values.vehicleNumber}
                                onChange={handleChange}
                                error={errors.vehicleNumber}
                                required
                                className={`${theme.focus}`}
                            />
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Fuel Type <span className="text-red-500">*</span></label>
                                <select
                                    name="fuelType"
                                    value={values.fuelType}
                                    onChange={handleChange}
                                    className={`w-full h-11 rounded-lg px-3 bg-white border border-slate-300 outline-none transition-all ${theme.focus} text-sm text-slate-900 focus:border-transparent focus:ring-2`}
                                >
                                    <option value="Petrol">Petrol</option>
                                    <option value="Diesel">Diesel</option>
                                    <option value="CNG">CNG</option>
                                    <option value="EV">Electric (EV)</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Transmission <span className="text-red-500">*</span></label>
                            <div className="flex gap-4 mt-1">
                                {['Manual', 'Automatic'].map((type) => (
                                    <label key={type} className="flex items-center gap-2 cursor-pointer group">
                                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${values.transmission === type ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-white'}`}>
                                            {values.transmission === type && <div className="w-2 h-2 rounded-full bg-blue-500" />}
                                        </div>
                                        <input
                                            type="radio"
                                            name="transmission"
                                            value={type}
                                            checked={values.transmission === type}
                                            onChange={handleChange}
                                            className="hidden"
                                        />
                                        <span className={`text-sm ${values.transmission === type ? 'text-slate-900 font-medium' : 'text-slate-600 group-hover:text-slate-800'}`}>{type}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )
        }

        // Admin or other
        return (
            <FormField
                name="city"
                label="City (Optional)"
                placeholder="Hyderabad"
                value={values.city}
                onChange={handleChange}
                className={`${theme.focus}`}
            />
        );
    };

    return (
        <div className={`min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 transition-colors duration-300 relative ${step === 'role' ? 'bg-gradient-auth-mixed' : theme.bgClass}`}>
            <Head>
                <title>Sign Up | D-Drive</title>
            </Head>

            <AuthBackgroundBlobs role={selectedRole} />

            {/* Header Area */}
            <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md my-6">
                <AnimatedAuthLines role={selectedRole || 'rider'} />
                <div className="flex justify-center relative z-10">
                    <img src="/ddrive-logo-H.png" alt="D-Drive" className="h-16 w-auto bg-transparent" />
                </div>
            </div>

            {/* Main Card */}
            <div className={`relative z-10 mt-8 sm:mx-auto sm:w-full ${step === 'form' ? 'sm:max-w-xl' : 'sm:max-w-md'}`}>
                <div className="bg-white/80 backdrop-blur-sm py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-xl sm:px-10 border border-white/50">

                    {step === 'loading' && (
                        <div className="flex flex-col justify-center items-center py-12 gap-4">
                            <Loader2 size={40} className="animate-spin text-slate-300" />
                            <p className="text-slate-500 text-sm font-medium">Loading...</p>
                        </div>
                    )}

                    {step === 'role' && (
                        <div className="space-y-6">
                            <h2 className="text-center text-3xl font-bold text-slate-800">
                                Join D-Drive
                            </h2>
                            <p className="text-center text-slate-600 mb-6">Choose how you want to use D-Drive</p>
                            <RoleSelection
                                mode="signup"
                                onRoleSelect={handleRoleSelect}
                                selectedRole={selectedRole}
                            />
                            <div className="mt-6 text-center">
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
                                    {errors.gender && <p className="text-red-500 text-xs">{errors.gender}</p>}
                                </div>

                                {getRoleSpecificFields()}

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                                        className={`${theme.focus}`}
                                    />

                                    <FormField
                                        name="confirmPassword"
                                        type="password"
                                        label="Confirm Password"
                                        placeholder="Re-enter password"
                                        value={values.confirmPassword}
                                        onChange={handleChange}
                                        error={errors.confirmPassword}
                                        autoComplete="new-password"
                                        required
                                        className={`${theme.focus}`}
                                    />
                                </div>

                                <div className="flex items-start gap-3 pt-2">
                                    <div className="flex h-6 items-center">
                                        <input
                                            id="acceptTerms"
                                            name="acceptTerms"
                                            type="checkbox"
                                            checked={values.acceptTerms}
                                            onChange={handleChange}
                                            className={`h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer`}
                                        />
                                    </div>
                                    <div className="text-sm leading-6">
                                        <label htmlFor="acceptTerms" className="font-medium text-slate-700 cursor-pointer select-none">
                                            I accept the <Link href="/terms" className={`hover:underline ${theme.link}`}>Terms and Conditions</Link> <span className="text-red-500">*</span>
                                        </label>
                                        {errors.acceptTerms && <p className="text-red-500 text-xs mt-1">{errors.acceptTerms}</p>}
                                    </div>
                                </div>

                                {status.type === 'error' && (
                                    <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm flex items-center gap-2 border border-red-100">
                                        <AlertCircle size={16} />
                                        {status.message}
                                    </div>
                                )}

                                <Button
                                    type="submit"
                                    variant={theme.btnVariant}
                                    className={`w-full h-11 text-base font-semibold shadow-lg ${theme.btnClass} mt-2`}
                                    disabled={loading}
                                >
                                    Create Account
                                </Button>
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

                                <div className="mt-6 grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        className="inline-flex w-full justify-center items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all"
                                    >
                                        <img className="h-5 w-5 mr-2" src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" />
                                        Google
                                    </button>
                                    <button
                                        type="button"
                                        className="inline-flex w-full justify-center items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all"
                                    >
                                        <img className="h-5 w-5 mr-2" src="https://www.svgrepo.com/show/475647/facebook-color.svg" alt="Facebook" />
                                        Facebook
                                    </button>
                                </div>
                                <div className="mt-6 text-center">
                                    <p className="text-sm text-slate-600">
                                        Already have an account?{' '}
                                        <Link href={`/login?role=${selectedRole || 'rider'}`} className={`font-medium hover:underline ${theme.link}`}>
                                            Log in
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 'otp' && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                            <OTPVerification
                                phoneOrEmail={values.phone}
                                onVerify={handleOTPVerify}
                                onResend={handleResendOTP}
                                loading={loading}
                                onBack={() => setStep('form')}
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
        </div>
    );
}
