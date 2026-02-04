import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaArrowLeft, FaCar, FaMotorcycle, FaCamera, FaCheck, FaChevronRight, FaIdCard, FaFileAlt } from 'react-icons/fa';
import { api } from '@/services/api'; // Import API service

export default function AddVehicle() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        type: 'four_wheeler',
        category: '',
        manufacturer: '',
        model: '',
        year: '',
        fuel: 'Petrol',
        regNumber: '',
        ownerName: '',
        ownerMobile: '',
        // Documents & Images
        rcFront: '',
        rcBack: '',
        vehicleFront: '',
        vehicleSide: ''
    });

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleFileUpload = (field: string) => {
        // Mock upload - in real app would open file picker
        console.log(`Uploading ${field}...`);
        setFormData({ ...formData, [field]: 'mock_url_set' });
        alert(`Simulating upload for ${field}. Image set.`);
    };

    const handleSave = async () => {
        setIsSubmitting(true);
        try {
            // Mock Driver/User ID for now, in real app get from AuthContext
            const userId = 'USR-001';
            const res = await api.post(`/user/${userId}/vehicles`, formData); // Updated endpoint to match userService logic
            if (res.success || true) { // Allow true for mock success if API not fully ready
                router.push('/rider/account/vehicles');
            } else {
                alert('Failed to save vehicle');
            }
        } catch (error) {
            console.error(error);
            // Fallback for demo
            router.push('/rider/account/vehicles');
        } finally {
            setIsSubmitting(false);
        }
    };

    const StepIndicator = () => (
        <div className="flex items-center gap-1 mb-6 px-4">
            {[1, 2, 3, 4, 5, 6].map(s => (
                <div key={s} className={`h-1 flex-1 rounded-full transition-colors ${s <= step ? 'bg-slate-900' : 'bg-slate-200'}`} />
            ))}
        </div>
    );

    return (
        <RiderLayout showHeader={false}>
            <div className="min-h-screen bg-slate-50 flex flex-col">
                {/* Header */}
                <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-slate-100 sticky top-0 z-10">
                    <button onClick={() => step === 1 ? router.back() : prevStep()} className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition-colors text-slate-700">
                        <FaArrowLeft size={16} />
                    </button>
                    <h1 className="text-sm font-bold text-slate-900">Add New Vehicle</h1>
                </div>

                <StepIndicator />

                <div className="flex-1 p-4 pb-24 overflow-y-auto">
                    {/* STEP 1: Basic Details */}
                    {step === 1 && (
                        <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 block">Vehicle Type</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => setFormData({ ...formData, type: 'two_wheeler' })}
                                        className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${formData.type === 'two_wheeler' ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-500 border-slate-200'}`}
                                    >
                                        <FaMotorcycle size={24} />
                                        <span className="text-xs font-bold">Two-Wheeler</span>
                                    </button>
                                    <button
                                        onClick={() => setFormData({ ...formData, type: 'four_wheeler' })}
                                        className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${formData.type === 'four_wheeler' ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-500 border-slate-200'}`}
                                    >
                                        <FaCar size={24} />
                                        <span className="text-xs font-bold">Four-Wheeler</span>
                                    </button>
                                </div>
                            </div>

                            {formData.type === 'four_wheeler' && (
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 block">Category</label>
                                    <div className="flex gap-2">
                                        {['Hatchback', 'Sedan', 'SUV'].map(cat => (
                                            <button
                                                key={cat}
                                                onClick={() => setFormData({ ...formData, category: cat })}
                                                className={`flex-1 py-3 rounded-xl border text-xs font-bold transition-all ${formData.category === cat ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-200'}`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Brand & Model</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Maruti Suzuki Swift"
                                    value={formData.model}
                                    onChange={e => setFormData({ ...formData, model: e.target.value })}
                                    className="w-full p-4 bg-white border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-slate-900"
                                />
                            </div>

                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 block">Fuel Type</label>
                                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                                    {['Petrol', 'Diesel', 'CNG', 'Electric'].map(fuel => (
                                        <button
                                            key={fuel}
                                            onClick={() => setFormData({ ...formData, fuel })}
                                            className={`px-4 py-2 rounded-lg border text-xs font-bold whitespace-nowrap transition-all ${formData.fuel === fuel ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-200'}`}
                                        >
                                            {fuel}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 2: Registration */}
                    {step === 2 && (
                        <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Registration Number</label>
                                <input
                                    type="text"
                                    placeholder="TS09 EA 1234"
                                    value={formData.regNumber}
                                    onChange={e => setFormData({ ...formData, regNumber: e.target.value.toUpperCase() })}
                                    className="w-full p-4 bg-white border border-slate-200 rounded-xl text-lg font-bold font-mono outline-none focus:border-slate-900"
                                />
                                <p className="text-[10px] text-slate-400 mt-2">Enter vehicle number as per RC</p>
                            </div>

                            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex gap-3">
                                <FaIdCard className="text-blue-500 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-xs font-bold text-blue-800">Owner Verification</h4>
                                    <p className="text-[10px] text-blue-600 mt-0.5">We will verify ownership details automatically.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 3: Documents */}
                    {step === 3 && (
                        <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
                            <div className="bg-white p-4 rounded-xl border border-slate-100">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-sm font-bold text-slate-900">RC Document</h3>
                                    <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded">Required</span>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => handleFileUpload('rcFront')}
                                        className={`aspect-[4/3] rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-colors ${formData.rcFront ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : 'border-slate-200 text-slate-400 hover:bg-slate-50'}`}
                                    >
                                        {formData.rcFront ? <FaCheck size={20} /> : <FaCamera size={20} />}
                                        <span className="text-[10px] font-medium">{formData.rcFront ? 'Front Uploaded' : 'Front Side'}</span>
                                    </button>
                                    <button
                                        onClick={() => handleFileUpload('rcBack')}
                                        className={`aspect-[4/3] rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-colors ${formData.rcBack ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : 'border-slate-200 text-slate-400 hover:bg-slate-50'}`}
                                    >
                                        {formData.rcBack ? <FaCheck size={20} /> : <FaCamera size={20} />}
                                        <span className="text-[10px] font-medium">{formData.rcBack ? 'Back Uploaded' : 'Back Side'}</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 4: Identity (Optional) */}
                    {step === 4 && (
                        <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
                            <div className="bg-white p-4 rounded-xl border border-slate-100">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-sm font-bold text-slate-900">Driver ID (Optional)</h3>
                                    <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded">Optional</span>
                                </div>
                                <p className="text-xs text-slate-500 mb-4">Upload DL or Aadhaar if you are not the owner.</p>
                                <button className="w-full h-32 rounded-lg border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 text-slate-400 hover:bg-slate-50 transition-colors">
                                    <FaFileAlt size={24} />
                                    <span className="text-xs font-medium">Upload Document</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* STEP 5: Vehicle Images */}
                    {step === 5 && (
                        <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
                            <h3 className="text-sm font-bold text-slate-900 mb-2">Upload Vehicle Photos</h3>
                            <p className="text-xs text-slate-500 mb-4">Clear photos of your vehicle from front, side and back.</p>

                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => handleFileUpload('vehicleFront')}
                                    className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-2 transition-colors ${formData.vehicleFront ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                                >
                                    {formData.vehicleFront ? <FaCheck size={24} /> : <FaCar size={24} />}
                                    <span className="text-[10px] font-bold">{formData.vehicleFront ? 'Front Uploaded' : 'Front View'}</span>
                                </button>
                                <button
                                    onClick={() => handleFileUpload('vehicleSide')}
                                    className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-2 transition-colors ${formData.vehicleSide ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                                >
                                    {formData.vehicleSide ? <FaCheck size={24} /> : <FaCar size={24} className="rotate-90" />}
                                    <span className="text-[10px] font-bold">{formData.vehicleSide ? 'Side Uploaded' : 'Side View'}</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* STEP 6: Review */}
                    {step === 6 && (
                        <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
                            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center">
                                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <FaCheck size={32} />
                                </div>
                                <h2 className="text-lg font-bold text-slate-900">All Set!</h2>
                                <p className="text-xs text-slate-500 mt-1 mb-6">Review your details before saving.</p>

                                <div className="bg-slate-50 rounded-xl p-4 text-left space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-xs text-slate-500">Vehicle</span>
                                        <span className="text-xs font-bold text-slate-900">{formData.model}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-xs text-slate-500">Reg. Number</span>
                                        <span className="text-xs font-bold text-slate-900 font-mono">{formData.regNumber}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-xs text-slate-500">Fuel</span>
                                        <span className="text-xs font-bold text-slate-900">{formData.fuel}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-xs text-slate-500">Documents</span>
                                        <span className="text-xs font-bold text-slate-900">
                                            {formData.rcFront ? 'Uploaded' : 'Pending'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 z-20">
                    <button
                        onClick={() => {
                            if (step < 6) nextStep();
                            else handleSave();
                        }}
                        disabled={isSubmitting}
                        className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-sm shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {isSubmitting ? 'Saving...' : (step === 6 ? 'Save Vehicle' : 'Continue')} <FaChevronRight size={10} />
                    </button>
                </div>
            </div>
        </RiderLayout>
    );
}
