import React, { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { User, Smartphone, Calendar, UserCircle } from 'lucide-react'; // Icons
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { DatePicker } from '@/components/ui/DatePicker';
import { FileUpload } from '@/components/ui/FileUpload';

export default function ProfileSetupPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    // Form State
    const [profilePic, setProfilePic] = useState<File | null>(null);
    const [formData, setFormData] = useState({
        fullName: 'Admin User', // Pre-filled simulation
        phone: '+91 98765 43210', // Pre-filled simulation
        gender: 'male',
        dob: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileSelect = (file: File | null) => {
        setProfilePic(file);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            alert('Profile Setup Completed!\n' + JSON.stringify({ ...formData, profilePicName: profilePic?.name }, null, 2));
            router.push('/dashboard'); // Redirect to dashboard (mock)
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
            <Head>
                <title>Setup Profile | D-Drive</title>
            </Head>

            <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">

                {/* Header */}
                <div className="bg-[#1A3A86] px-8 py-6 text-center">
                    <h1 className="text-2xl font-bold text-white">Complete Your Profile</h1>
                    <p className="text-blue-100 text-sm mt-1">Let's get to know you better</p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">

                    {/* Profile Picture Upload */}
                    <div>
                        <FileUpload
                            label="Profile Picture"
                            onFileSelect={handleFileSelect}
                            accept="image/*"
                        />
                    </div>

                    {/* Personal Details */}
                    <div className="space-y-4">
                        <Input
                            label="Full Name"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="Enter your full name"
                            required
                        />

                        <Input
                            label="Phone Number"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+91 00000 00000"
                            readOnly // Assuming phone is verified and fixed
                            className="bg-slate-50 cursor-not-allowed text-slate-500"
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <Select
                                label="Gender"
                                name="gender"
                                value={formData.gender}
                                onChange={handleInputChange}
                                options={[
                                    { value: 'male', label: 'Male' },
                                    { value: 'female', label: 'Female' },
                                    { value: 'other', label: 'Other' },
                                    { value: 'prevent', label: 'Prefer not to say' },
                                ]}
                            />

                            <DatePicker
                                label="Date of Birth"
                                name="dob"
                                value={formData.dob}
                                onChange={handleInputChange}
                                placeholder="Select Date"
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2">
                        <Button
                            type="submit"
                            className="w-full bg-[#1A3A86] hover:bg-[#152e6b] text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/10 transition-all hover:shadow-xl hover:shadow-blue-900/20 active:scale-[0.98] text-lg"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Saving Profile...' : 'Save & Continue'}
                        </Button>
                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="w-full mt-4 text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors"
                        >
                            Skip for now
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
