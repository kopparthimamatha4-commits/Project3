import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { ChevronLeft, Check, AlertCircle } from 'lucide-react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { FileUpload } from '@/components/ui/FileUpload';

// --- Types ---
interface DriverOnboardingData {
    // Step 1: Personal
    fullName: string;
    mobile: string;
    email: string;
    dob: string;
    address: string;
    emergencyContact: string;

    // Step 2: Identity
    aadhaarNumber: string;
    panNumber: string;
    aadhaarFile: File | null;
    panFile: File | null;
    selfieFile: File | null;

    // Step 3: Driver Details
    licenseNumber: string;
    licenseType: string;
    licenseExpiry: string;
    driverCategory: string;
    experienceYears: string;
    preferredZone: string;

    // Step 4: Documents
    licenseFrontFile: File | null;
    licenseBackFile: File | null;
    addressProofFile: File | null;
}

const INITIAL_DATA: DriverOnboardingData = {
    fullName: '',
    mobile: '+91 98765 43210', // Mock verified
    email: '',
    dob: '',
    address: '',
    emergencyContact: '',
    aadhaarNumber: '',
    panNumber: '',
    aadhaarFile: null,
    panFile: null,
    selfieFile: null,
    licenseNumber: '',
    licenseType: '',
    licenseExpiry: '',
    driverCategory: '',
    experienceYears: '',
    preferredZone: '',
    licenseFrontFile: null,
    licenseBackFile: null,
    addressProofFile: null,
};

const STEPS = [
    { id: 1, title: 'Personal Information' },
    { id: 2, title: 'Identity Verification' },
    { id: 3, title: 'Driver Details' },
    { id: 4, title: 'Documents Upload' },
    { id: 5, title: 'Review & Submit' },
];

export default function DriverOnboardingPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<DriverOnboardingData>(INITIAL_DATA);
    const [errors, setErrors] = useState<Partial<Record<keyof DriverOnboardingData, string>>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isConfirmed, setIsConfirmed] = useState(false);

    // Scroll to top on step change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentStep]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name as keyof DriverOnboardingData]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const handleFileChange = (field: keyof DriverOnboardingData) => (file: File | null) => {
        setFormData(prev => ({ ...prev, [field]: file }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
    };

    const validateStep = (step: number): boolean => {
        const newErrors: Partial<Record<keyof DriverOnboardingData, string>> = {};
        let isValid = true;

        if (step === 1) {
            if (formData.fullName.length < 3) newErrors.fullName = 'Name must be at least 3 characters';
            if (!formData.dob) newErrors.dob = 'Date of birth is required';
            if (!formData.address) newErrors.address = 'Address is required';
            if (!formData.emergencyContact) newErrors.emergencyContact = 'Emergency contact is required';
        }

        if (step === 2) {
            if (!formData.aadhaarNumber) newErrors.aadhaarNumber = 'Aadhaar number is required';
            if (!formData.panNumber) newErrors.panNumber = 'PAN number is required';
            if (!formData.aadhaarFile) newErrors.aadhaarFile = 'Aadhaar upload is required';
            if (!formData.panFile) newErrors.panFile = 'PAN upload is required';
            if (!formData.selfieFile) newErrors.selfieFile = 'Selfie is required';
        }

        if (step === 3) {
            if (!formData.licenseNumber) newErrors.licenseNumber = 'Driving license number is required';
            if (!formData.licenseType) newErrors.licenseType = 'License type is required';
            if (!formData.licenseExpiry) newErrors.licenseExpiry = 'Expiry date is required';
            if (!formData.driverCategory) newErrors.driverCategory = 'Driver category is required';
        }

        if (step === 4) {
            if (!formData.licenseFrontFile) newErrors.licenseFrontFile = 'License front side is required';
            if (!formData.licenseBackFile) newErrors.licenseBackFile = 'License back side is required';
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
            router.push('/driver/dashboard');
        }, 1500);
    };

    return (
        <DriverLayout showSidebar={true}>
            <div className="min-h-full bg-slate-50 dark:bg-slate-950 p-4 md:p-8 flex justify-center relative overflow-hidden">

                {/* Background Blobs (Soft Emerald for Driver) */}
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-emerald-200/30 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-200/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/4 pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-emerald-100/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

                <div className="max-w-4xl w-full flex flex-col gap-6 relative z-10">

                    {/* Header Action */}
                    <div>
                        <button
                            onClick={() => router.push('/driver/dashboard')}
                            className="flex items-center text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors text-sm font-medium mb-4"
                        >
                            <ChevronLeft size={16} className="mr-1" />
                            Back to Home
                        </button>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                            Driver Verification
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
                            Complete your verification to go online and start receiving ride requests.
                        </p>
                    </div>

                    {/* Progress Bar (Emerald Theme) */}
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
                                                    ? 'bg-emerald-900 text-white ring-4 ring-white dark:ring-slate-900'
                                                    : isCurrent
                                                        ? 'bg-emerald-900 text-white ring-4 ring-emerald-100 dark:ring-emerald-900/30'
                                                        : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                                                }
                                            `}
                                        >
                                            {isCompleted ? <Check size={14} strokeWidth={3} /> : step.id}
                                        </div>
                                        <span className={`text-xs font-medium whitespace-nowrap ${isCurrent ? 'text-emerald-900 dark:text-emerald-400' : 'text-slate-500'}`}>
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
                            <span className="text-emerald-600">{Math.round((currentStep / 5) * 100)}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-emerald-900 transition-all duration-300"
                                style={{ width: `${(currentStep / 5) * 100}%` }}
                            ></div>
                        </div>
                        <p className="mt-2 text-xs text-slate-500 font-medium">
                            {STEPS[currentStep - 1].title}
                        </p>
                    </div>

                    {/* Form Content */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 md:p-8">

                        {/* STEP 1: Personal Information */}
                        {currentStep === 1 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">
                                    Personal Information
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
                                        suffixAction={<Check size={16} className="text-emerald-600" />}
                                    />
                                    <Input
                                        label="Email Address"
                                        name="email"
                                        type="email"
                                        placeholder="driver@example.com"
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
                                            className={`w-full px-4 py-3 rounded-lg border text-sm focus:outline-none transition-all ${errors.address ? 'border-red-600 bg-red-50' : 'border-slate-300 focus:ring-2 focus:ring-emerald-800'}`}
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
                                        label="Aadhaar Number"
                                        name="aadhaarNumber"
                                        value={formData.aadhaarNumber}
                                        onChange={handleInputChange}
                                        placeholder="1234-5678-9012"
                                        error={errors.aadhaarNumber}
                                        required
                                    />
                                    <Input
                                        label="PAN Number"
                                        name="panNumber"
                                        value={formData.panNumber}
                                        onChange={handleInputChange}
                                        placeholder="ABCDE1234F"
                                        error={errors.panNumber}
                                        required
                                        className="uppercase"
                                    />
                                    <FileUpload
                                        label="Aadhaar Card Upload"
                                        onFileSelect={handleFileChange('aadhaarFile')}
                                        error={errors.aadhaarFile}
                                        className="w-full"
                                    />
                                    <FileUpload
                                        label="PAN Card Upload"
                                        onFileSelect={handleFileChange('panFile')}
                                        error={errors.panFile}
                                        className="w-full"
                                    />
                                    <div className="md:col-span-2">
                                        <FileUpload
                                            label="Selfie Photo (Clear face visible)"
                                            onFileSelect={handleFileChange('selfieFile')}
                                            error={errors.selfieFile}
                                            accept="image/*"
                                            className="w-full"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 3: Driver Details */}
                        {currentStep === 3 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">
                                    Driver Details
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        label="Driving License Number"
                                        name="licenseNumber"
                                        value={formData.licenseNumber}
                                        onChange={handleInputChange}
                                        placeholder="DL-1234567890123"
                                        error={errors.licenseNumber}
                                        required
                                        className="uppercase"
                                    />
                                    <Input
                                        label="License Expiry Date"
                                        name="licenseExpiry"
                                        type="date"
                                        value={formData.licenseExpiry}
                                        onChange={handleInputChange}
                                        error={errors.licenseExpiry}
                                        required
                                    />
                                    <Select
                                        label="License Type"
                                        name="licenseType"
                                        value={formData.licenseType}
                                        onChange={handleInputChange}
                                        error={errors.licenseType}
                                        options={[
                                            { value: '', label: 'Select Type' },
                                            { value: '2_wheeler', label: 'Two Wheeler' },
                                            { value: '4_wheeler', label: 'Four Wheeler' },
                                            { value: 'both', label: 'Both' }
                                        ]}
                                    />
                                    <Select
                                        label="Driver Category"
                                        name="driverCategory"
                                        value={formData.driverCategory}
                                        onChange={handleInputChange}
                                        error={errors.driverCategory}
                                        options={[
                                            { value: '', label: 'Select Category' },
                                            { value: 'bike_driver', label: 'Bike Driver' },
                                            { value: 'car_driver', label: 'Car Driver' },
                                            { value: 'both', label: 'Both' }
                                        ]}
                                    />
                                    <Input
                                        label="Experience (Years)"
                                        name="experienceYears"
                                        type="number"
                                        value={formData.experienceYears}
                                        onChange={handleInputChange}
                                        placeholder="e.g. 5"
                                    />
                                    <Select
                                        label="Preferred Zone"
                                        name="preferredZone"
                                        value={formData.preferredZone}
                                        onChange={handleInputChange}
                                        options={[
                                            { value: '', label: 'Select Zone' },
                                            { value: 'hitech_city', label: 'Hitech City' },
                                            { value: 'gachibowli', label: 'Gachibowli' },
                                            { value: 'jubilee_hills', label: 'Jubilee Hills' },
                                            { value: 'secunderabad', label: 'Secunderabad' }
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
                                        label="Driving License - Front Side (Required)"
                                        onFileSelect={handleFileChange('licenseFrontFile')}
                                        error={errors.licenseFrontFile}
                                        className="w-full"
                                    />
                                    <FileUpload
                                        label="Driving License - Back Side (Required)"
                                        onFileSelect={handleFileChange('licenseBackFile')}
                                        error={errors.licenseBackFile}
                                        className="w-full"
                                    />
                                    <FileUpload
                                        label="Address Proof (Optional)"
                                        onFileSelect={handleFileChange('addressProofFile')}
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
                                        { title: 'Identity', data: [['Aadhaar', formData.aadhaarNumber], ['PAN', formData.panNumber]] },
                                        { title: 'Driver Info', data: [['License No', formData.licenseNumber], ['Category', formData.driverCategory], ['Zone', formData.preferredZone || 'N/A']] },
                                    ].map((section, idx) => (
                                        <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                                            <div className="flex justify-between items-center mb-3">
                                                <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-sm uppercase tracking-wide">{section.title}</h3>
                                                <button onClick={() => setCurrentStep(idx + 1)} className="text-xs text-emerald-600 hover:underline">Edit</button>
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
                                    <div className="flex items-start gap-3 p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-lg border border-emerald-100 dark:border-emerald-900/20 mt-4">
                                        <input
                                            type="checkbox"
                                            id="confirm"
                                            checked={isConfirmed}
                                            onChange={(e) => setIsConfirmed(e.target.checked)}
                                            className="mt-1 w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500 cursor-pointer"
                                        />
                                        <label htmlFor="confirm" className="text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
                                            I confirm that all the information provided above is true and accurate.
                                            I understand that false information may lead to permanent account suspension.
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
                                    className="bg-emerald-900 hover:bg-emerald-800"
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
        </DriverLayout>
    );
}
