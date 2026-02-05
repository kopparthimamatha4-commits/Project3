import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { ChevronLeft, Check, AlertCircle } from 'lucide-react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { FileUpload } from '@/components/ui/FileUpload';

// --- Types ---

interface OnboardingData {
    // Step 1: Personal
    fullName: string;
    mobile: string;
    email: string;
    dob: string;
    gender: string;
    address: string;
    emergencyContact: string;

    // Step 2: Identity
    panNumber: string;
    aadhaarNumber: string;
    idProofFile: File | null;
    selfieFile: File | null;

    // Step 3: Vehicle
    vehicleType: string;
    vehicleBrand: string;
    vehicleModel: string;
    manufacturingYear: string;
    registrationNumber: string;
    fuelType: string;
    vehicleColor: string;

    // Step 4: Documents
    rcBookFile: File | null;
    insuranceFile: File | null;
    pollutionFile: File | null;
    fitnessFile: File | null;
}

const INITIAL_DATA: OnboardingData = {
    fullName: '',
    mobile: '+91 98765 43210', // Mock verified
    email: '',
    dob: '',
    gender: '',
    address: '',
    emergencyContact: '',
    panNumber: '',
    aadhaarNumber: '',
    idProofFile: null,
    selfieFile: null,
    vehicleType: '',
    vehicleBrand: '',
    vehicleModel: '',
    manufacturingYear: '',
    registrationNumber: '',
    fuelType: '',
    vehicleColor: '',
    rcBookFile: null,
    insuranceFile: null,
    pollutionFile: null,
    fitnessFile: null,
};

const STEPS = [
    { id: 1, title: 'Personal Details' },
    { id: 2, title: 'Identity Verification' },
    { id: 3, title: 'Vehicle Details' },
    { id: 4, title: 'Documents Upload' },
    { id: 5, title: 'Review & Submit' },
];

export default function RiderOnboardingPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<OnboardingData>(INITIAL_DATA);
    const [errors, setErrors] = useState<Partial<Record<keyof OnboardingData, string>>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isConfirmed, setIsConfirmed] = useState(false);

    // Scroll to top on step change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentStep]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error
        if (errors[name as keyof OnboardingData]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const handleFileChange = (field: keyof OnboardingData) => (file: File | null) => {
        setFormData(prev => ({ ...prev, [field]: file }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
    };

    const validateStep = (step: number): boolean => {
        const newErrors: Partial<Record<keyof OnboardingData, string>> = {};
        let isValid = true;

        if (step === 1) {
            if (formData.fullName.length < 3) newErrors.fullName = 'Name must be at least 3 characters';
            if (!formData.dob) newErrors.dob = 'Date of birth is required';
            if (!formData.address) newErrors.address = 'Address is required';
            if (!formData.emergencyContact) newErrors.emergencyContact = 'Emergency contact is required';
            if (formData.emergencyContact === formData.mobile) newErrors.emergencyContact = 'Cannot be same as primary mobile';
        }

        if (step === 2) {
            if (!formData.panNumber) newErrors.panNumber = 'PAN number is required';
            if (!formData.aadhaarNumber) newErrors.aadhaarNumber = 'Aadhaar number is required';
            if (!formData.idProofFile) newErrors.idProofFile = 'ID proof upload is required';
            if (!formData.selfieFile) newErrors.selfieFile = 'Selfie is required';
        }

        if (step === 3) {
            if (!formData.vehicleType) newErrors.vehicleType = 'Vehicle type is required';
            if (!formData.vehicleBrand) newErrors.vehicleBrand = 'Brand is required';
            if (!formData.vehicleModel) newErrors.vehicleModel = 'Model is required';
            if (!formData.manufacturingYear) newErrors.manufacturingYear = 'Year is required';
            if (!formData.registrationNumber) newErrors.registrationNumber = 'Registration number is required';
        }

        if (step === 4) {
            if (!formData.rcBookFile) newErrors.rcBookFile = 'RC Book is required';
            if (!formData.insuranceFile) newErrors.insuranceFile = 'Insurance certificate is required';
            if (!formData.pollutionFile) newErrors.pollutionFile = 'Pollution certificate is required';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            isValid = false;
        }

        return isValid;
    };

    const handleNext = () => {
        if (validateStep(currentStep)) {
            setCurrentStep(prev => Math.min(prev + 1, 5));
        }
    };

    const handleBack = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1));
    };

    const handleSubmit = async () => {
        if (!isConfirmed) return;
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            router.push('/rider/dashboard');
        }, 1500);
    };

    return (
        <RiderLayout showHeader={true} showBottomNav={false} sidebarOpen={true} showMenuButton={true}>
            <div className="min-h-full bg-slate-50 dark:bg-slate-950 p-4 md:p-8 flex justify-center relative overflow-hidden">

                {/* Background Blobs */}
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-200/30 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-200/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/4 pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-blue-100/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

                <div className="max-w-4xl w-full flex flex-col gap-6 relative z-10">

                    {/* Header Action */}
                    <div>
                        <button
                            onClick={() => router.push('/rider/dashboard')}
                            className="flex items-center text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors text-sm font-medium mb-4"
                        >
                            <ChevronLeft size={16} className="mr-1" />
                            Back to Home
                        </button>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                            Complete Your Verification
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
                            Verification required before you can start booking rides with your vehicle.
                        </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 hidden md:block">
                        <div className="flex items-center justify-between relative">
                            {/* Line Background */}
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-100 dark:bg-slate-800 -z-0"></div>

                            {STEPS.map((step) => {
                                const isCompleted = step.id < currentStep;
                                const isCurrent = step.id === currentStep;

                                return (
                                    <div key={step.id} className="relative z-10 flex flex-col items-center gap-2 bg-white dark:bg-slate-900 px-2 min-w-[100px]">
                                        <div
                                            className={`
                                                w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300
                                                ${isCompleted
                                                    ? 'bg-blue-900 text-white ring-4 ring-white dark:ring-slate-900'
                                                    : isCurrent
                                                        ? 'bg-blue-900 text-white ring-4 ring-blue-100 dark:ring-blue-900/30'
                                                        : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                                                }
                                            `}
                                        >
                                            {isCompleted ? <Check size={14} strokeWidth={3} /> : step.id}
                                        </div>
                                        <span className={`text-xs font-medium whitespace-nowrap ${isCurrent ? 'text-blue-900 dark:text-blue-400' : 'text-slate-500'}`}>
                                            {step.title}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Mobile Progress (Compact) */}
                    <div className="md:hidden bg-white dark:bg-slate-900 rounded-xl shadow-sm p-4 border border-slate-200 dark:border-slate-800">
                        <div className="flex items-center justify-between text-sm font-bold text-slate-900 dark:text-white mb-2">
                            <span>Step {currentStep} of 5</span>
                            <span className="text-blue-600">{Math.round((currentStep / 5) * 100)}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-900 transition-all duration-300"
                                style={{ width: `${(currentStep / 5) * 100}%` }}
                            ></div>
                        </div>
                        <p className="mt-2 text-xs text-slate-500 font-medium">
                            {STEPS[currentStep - 1].title}
                        </p>
                    </div>

                    {/* Form Content */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 md:p-8">

                        {/* STEP 1: Personal Details */}
                        {currentStep === 1 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">
                                    Personal Details
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        label="Full Name"
                                        name="fullName"
                                        placeholder="Enter your full legal name"
                                        value={formData.fullName}
                                        onChange={handleInputChange}
                                        error={errors.fullName}
                                        required
                                    />
                                    <Input
                                        label="Mobile Number"
                                        name="mobile"
                                        value={formData.mobile}
                                        readOnly
                                        disabled
                                        className="bg-slate-50 text-slate-500 cursor-not-allowed"
                                        suffixAction={<Check size={16} className="text-green-500" />}
                                    />
                                    <Input
                                        label="Email Address"
                                        name="email"
                                        type="email"
                                        placeholder="john@example.com"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                    />
                                    <Input
                                        label="Date of Birth"
                                        name="dob"
                                        type="date"
                                        value={formData.dob}
                                        onChange={handleInputChange}
                                        error={errors.dob}
                                        required
                                    />
                                    <Select
                                        label="Gender"
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleInputChange}
                                        options={[
                                            { value: '', label: 'Select Gender' },
                                            { value: 'male', label: 'Male' },
                                            { value: 'female', label: 'Female' },
                                            { value: 'other', label: 'Other/Prefer not to say' }
                                        ]}
                                    />
                                    <Input
                                        label="Emergency Contact"
                                        name="emergencyContact"
                                        type="tel"
                                        placeholder="Contact number"
                                        value={formData.emergencyContact}
                                        onChange={handleInputChange}
                                        error={errors.emergencyContact}
                                        required
                                    />
                                    <div className="md:col-span-2">
                                        <label className="text-sm font-semibold text-slate-700 block mb-1.5">Current Address <span className="text-red-500">*</span></label>
                                        <textarea
                                            name="address"
                                            rows={3}
                                            className={`w-full px-4 py-3 rounded-lg border text-sm focus:outline-none transition-all ${errors.address ? 'border-red-600 bg-red-50' : 'border-slate-300 focus:ring-2 focus:ring-blue-800'}`}
                                            placeholder="Enter your full residential address"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                        />
                                        {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 2: Identity Verification */}
                        {currentStep === 2 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">
                                    Identity Verification
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        label="PAN Card Number"
                                        name="panNumber"
                                        value={formData.panNumber}
                                        onChange={handleInputChange}
                                        placeholder="ABCDE1234F"
                                        error={errors.panNumber}
                                        required
                                        className="uppercase"
                                    />
                                    <Input
                                        label="Aadhaar Number"
                                        name="aadhaarNumber"
                                        value={formData.aadhaarNumber}
                                        onChange={handleInputChange}
                                        placeholder="1234-5678-9012"
                                        error={errors.aadhaarNumber}
                                        required
                                    />
                                    <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <FileUpload
                                            label="Upload ID Proof (Aadhaar/PAN)"
                                            onFileSelect={handleFileChange('idProofFile')}
                                            error={errors.idProofFile}
                                        />
                                        <FileUpload
                                            label="Selfie Photo"
                                            onFileSelect={handleFileChange('selfieFile')}
                                            error={errors.selfieFile}
                                            accept="image/*"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 3: Vehicle Details */}
                        {currentStep === 3 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">
                                    Vehicle Details
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Select
                                        label="Vehicle Type"
                                        name="vehicleType"
                                        value={formData.vehicleType}
                                        onChange={handleInputChange}
                                        error={errors.vehicleType}
                                        options={[
                                            { value: '', label: 'Select Type' },
                                            { value: '2_wheeler', label: 'Two Wheeler' },
                                            { value: '4_wheeler', label: 'Four Wheeler' }
                                        ]}
                                    />
                                    <Input
                                        label="Registration Number"
                                        name="registrationNumber"
                                        value={formData.registrationNumber}
                                        onChange={handleInputChange}
                                        placeholder="TS09AB1234"
                                        error={errors.registrationNumber}
                                        required
                                        className="uppercase"
                                    />
                                    <Input
                                        label="Vehicle Brand"
                                        name="vehicleBrand"
                                        value={formData.vehicleBrand}
                                        onChange={handleInputChange}
                                        placeholder="e.g. Honda, Maruti"
                                        error={errors.vehicleBrand}
                                        required
                                    />
                                    <Input
                                        label="Vehicle Model"
                                        name="vehicleModel"
                                        value={formData.vehicleModel}
                                        onChange={handleInputChange}
                                        placeholder="e.g. Activa, Swift"
                                        error={errors.vehicleModel}
                                        required
                                    />
                                    <Input
                                        label="Manufacturing Year"
                                        name="manufacturingYear"
                                        type="number"
                                        value={formData.manufacturingYear}
                                        onChange={handleInputChange}
                                        placeholder="YYYY"
                                        error={errors.manufacturingYear}
                                        required
                                    />
                                    <Select
                                        label="Fuel Type"
                                        name="fuelType"
                                        value={formData.fuelType}
                                        onChange={handleInputChange}
                                        options={[
                                            { value: '', label: 'Select Fuel' },
                                            { value: 'petrol', label: 'Petrol' },
                                            { value: 'diesel', label: 'Diesel' },
                                            { value: 'electric', label: 'Electric' },
                                            { value: 'cng', label: 'CNG' }
                                        ]}
                                    />
                                </div>
                            </div>
                        )}

                        {/* STEP 4: Documents Upload */}
                        {currentStep === 4 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">
                                    Documents Upload
                                </h2>
                                <div className="grid grid-cols-1 gap-6">
                                    <FileUpload
                                        label="Vehicle RC Book (Required)"
                                        onFileSelect={handleFileChange('rcBookFile')}
                                        error={errors.rcBookFile}
                                        className="w-full"
                                    />
                                    <FileUpload
                                        label="Insurance Certificate (Required)"
                                        onFileSelect={handleFileChange('insuranceFile')}
                                        error={errors.insuranceFile}
                                        className="w-full"
                                    />
                                    <FileUpload
                                        label="Pollution Certificate (Required)"
                                        onFileSelect={handleFileChange('pollutionFile')}
                                        error={errors.pollutionFile}
                                        className="w-full"
                                    />
                                    <FileUpload
                                        label="Fitness Certificate (Optional)"
                                        onFileSelect={handleFileChange('fitnessFile')}
                                        error={errors.fitnessFile}
                                        className="w-full"
                                    />
                                </div>
                            </div>
                        )}

                        {/* STEP 5: Review */}
                        {currentStep === 5 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">
                                    Review & Submit
                                </h2>

                                <div className="space-y-6">
                                    {/* Summary Cards */}
                                    {[
                                        { title: 'Personal', data: [['Name', formData.fullName], ['Phone', formData.mobile], ['Address', formData.address]] },
                                        { title: 'Identity', data: [['PAN', formData.panNumber], ['Aadhaar', formData.aadhaarNumber]] },
                                        { title: 'Vehicle', data: [['Vehicle', `${formData.vehicleBrand} ${formData.vehicleModel}`], ['Reg. No', formData.registrationNumber]] },
                                    ].map((section, idx) => (
                                        <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                                            <div className="flex justify-between items-center mb-3">
                                                <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-sm uppercase tracking-wide">{section.title}</h3>
                                                <button onClick={() => setCurrentStep(idx + 1)} className="text-xs text-blue-600 hover:underline">Edit</button>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                                                {section.data.map(([label, val]) => (
                                                    <div key={label} className="text-sm">
                                                        <span className="text-slate-500">{label}:</span> <span className="text-slate-900 dark:text-slate-200 font-medium">{val}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}

                                    {/* Confirmation Checkbox */}
                                    <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-lg border border-blue-100 dark:border-blue-900/20 mt-4">
                                        <input
                                            type="checkbox"
                                            id="confirm"
                                            checked={isConfirmed}
                                            onChange={(e) => setIsConfirmed(e.target.checked)}
                                            className="mt-1 w-4 h-4 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                                        />
                                        <label htmlFor="confirm" className="text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
                                            I confirm that all the information provided above is true and accurate to the best of my knowledge.
                                            I understand that false information may lead to account suspension.
                                        </label>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Navigation Actions */}
                        <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                            {currentStep > 1 ? (
                                <Button variant="ghost" onClick={handleBack}>
                                    Back
                                </Button>
                            ) : (
                                <div></div> // Spacer
                            )}

                            <div className="flex items-center gap-3">
                                {currentStep < 5 && (
                                    <Button variant="outline" className="hidden sm:inline-flex">
                                        Save Draft
                                    </Button>
                                )}
                                <Button
                                    variant="primary"
                                    onClick={currentStep === 5 ? handleSubmit : handleNext}
                                    className="bg-blue-900 hover:bg-blue-800"
                                    disabled={currentStep === 5 && !isConfirmed}
                                    isLoading={isSubmitting}
                                >
                                    {currentStep === 5 ? 'Submit for Verification' : 'Save & Continue'}
                                </Button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </RiderLayout>
    );
}
