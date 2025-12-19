import React, { useState, useEffect, useRef } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    User, Mail, Phone, Star, TrendingUp, Award,
    Shield, CreditCard, FileText, MapPin, Clock, Crown, Zap,
    CheckCircle, XCircle, ChevronRight, Edit2, Camera, Eye, Plus, X, Upload, Trash2, Home,
    ArrowRight, Lock, Check
} from 'lucide-react';

interface MembershipPlan {
    name: string;
    price: number;
    commission: number;
    color: string;
    benefits: string[];
    savings?: string;
}

interface DriverProfile {
    id: string;
    name: string;
    email: string;
    phone: string;
    alternatePhone: string;
    profileImage: string;
    address: {
        street: string;
        city: string;
        state: string;
        pincode: string;
        country: string;
    };
    emergencyContact: {
        name: string;
        relationship: string;
        phone: string;
    };
    membershipType: 'standard' | 'gold' | 'premium';
    rating: number;
    totalTrips: number;
    joinedDate: string;
    documents: any;
    earnings: {
        today: number;
        week: number;
        month: number;
        total: number;
    };
    statistics: {
        acceptanceRate: number;
        completionRate: number;
        cancellationRate: number;
        onlineHours: number;
        averageRating: number;
    };
    membership: {
        type: string;
        commission: number;
        benefits: string[];
        validUntil?: string;
        earnedBadges?: string[];
    };
    bankDetails: {
        accountHolderName: string;
        accountNumber: string;
        ifscCode: string;
        bankName: string;
        branch: string;
    };
}

export default function DriverProfile() {
    const [profile, setProfile] = useState<DriverProfile | null>(null);
    const [membershipPlans, setMembershipPlans] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showImageUploadModal, setShowImageUploadModal] = useState(false);
    const [showBankOTPModal, setShowBankOTPModal] = useState(false);
    const [showBankDetails, setShowBankDetails] = useState(false);
    const [showAddBankModal, setShowAddBankModal] = useState(false);
    const [showDocumentModal, setShowDocumentModal] = useState(false);
    const [showContactEditModal, setShowContactEditModal] = useState(false);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<'gold' | 'premium' | null>(null);
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking'>('card');
    const [selectedImage, setSelectedImage] = useState<string>('');
    const [imagePreview, setImagePreview] = useState<string>('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        // Fetch driver profile from backend
        fetch('http://127.0.0.1:4000/api/driver/profile/DRV-001')
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setProfile(data.data);
                    if (data.data.profileImage) {
                        setImagePreview(data.data.profileImage);
                    }
                }
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to fetch profile:', err);
                setLoading(false);
            });

        // Fetch membership plans
        fetch('http://127.0.0.1:4000/api/driver/profile/DRV-001')
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    // In real app, this would be a separate endpoint
                    setMembershipPlans({
                        standard: { name: 'Standard', price: 0, commission: 18, color: 'slate', benefits: ['Standard ride requests', 'Basic support', 'Weekly earnings report'] },
                        gold: { name: 'Gold', price: 999, commission: 12, color: 'yellow', benefits: ['Priority ride requests', 'Lower commission (12%)', '24/7 premium support', 'Exclusive bonuses', 'Free vehicle maintenance'], savings: 'Save ₹6,000/month' },
                        premium: { name: 'Premium', price: 1999, commission: 10, color: 'purple', benefits: ['Highest priority requests', 'Lowest commission (10%)', 'Dedicated account manager', 'Premium insurance', 'Airport pickups', 'VIP support'], savings: 'Save ₹8,000/month' }
                    });
                }
            });
    }, []);

    const handleMembershipChange = async (newType: 'standard' | 'gold' | 'premium') => {
        try {
            const res = await fetch('http://127.0.0.1:4000/api/driver/profile/DRV-001/membership', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ membershipType: newType })
            });
            const data = await res.json();
            if (data.success) {
                setProfile(data.data);
                setShowPaymentModal(false);
                setShowUpgradeModal(false);
            }
        } catch (err) {
            console.error('Failed to update membership:', err);
        }
    };

    const handleUpgradeClick = (plan: 'gold' | 'premium') => {
        setSelectedPlan(plan);
        setShowUpgradeModal(true);
    };

    const handleProceedToPayment = () => {
        setShowUpgradeModal(false);
        setShowPaymentModal(true);
    };

    const handlePaymentSubmit = () => {
        // Simulate payment processing
        setTimeout(() => {
            if (selectedPlan) {
                handleMembershipChange(selectedPlan);
            }
        }, 1500);
    };

    const handleOTPSubmit = () => {
        const otpValue = otp.join('');
        if (otpValue === '123456') {
            setShowBankDetails(true);
            setShowBankOTPModal(false);
            setOtp(['', '', '', '', '', '']);
        } else {
            alert('Invalid OTP. Use 123456 for demo.');
        }
    };

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result as string);
                setShowImageUploadModal(true);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleImageUpload = () => {
        setImagePreview(selectedImage);
        setShowImageUploadModal(false);
        console.log('Uploading image to server...');
    };

    const handleRemoveImage = () => {
        setImagePreview('');
        setSelectedImage('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    if (loading || !profile) {
        return (
            <DriverLayout>
                <div className="h-full flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-emerald-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-slate-600 dark:text-slate-400">Loading profile...</p>
                    </div>
                </div>
            </DriverLayout>
        );
    }

    return (
        <DriverLayout>
            <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-50 to-emerald-50/20 dark:from-slate-950 dark:to-emerald-950/20">
                {/* Header */}
                <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b-2 border-emerald-200 dark:border-emerald-900/30 p-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-6">
                                {/* Profile Image */}
                                <div className="relative group">
                                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-700 to-emerald-800 flex items-center justify-center text-white text-3xl font-black border-4 border-white dark:border-slate-900 shadow-xl overflow-hidden">
                                        {imagePreview ? (
                                            <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
                                        ) : (
                                            profile.name.charAt(0)
                                        )}
                                    </div>
                                    <label className="absolute bottom-0 right-0 w-8 h-8 bg-emerald-700 text-white rounded-lg flex items-center justify-center border-2 border-white dark:border-slate-900 hover:bg-emerald-800 transition-colors cursor-pointer">
                                        <Camera size={14} />
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handleImageSelect}
                                        />
                                    </label>
                                </div>

                                {/* Basic Info */}
                                <div>
                                    <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-1">{profile.name}</h1>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-2">Driver ID: {profile.id}</p>
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-1">
                                            <Star size={16} className="text-yellow-500 fill-yellow-500" />
                                            <span className="text-sm font-bold text-slate-900 dark:text-white">{profile.rating}</span>
                                        </div>
                                        <div className="text-sm text-slate-600 dark:text-slate-400">
                                            {profile.totalTrips} trips
                                        </div>
                                        <div className="text-sm text-slate-600 dark:text-slate-400">
                                            Joined {new Date(profile.joinedDate).toLocaleDateString()}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setShowEditModal(true)}
                                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm flex items-center gap-2 transition-colors"
                            >
                                <Edit2 size={16} />
                                Edit Profile
                            </button>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto p-8 space-y-6">
                    {/* Membership Card */}
                    <MembershipCard
                        membership={profile.membership}
                        currentType={profile.membershipType}
                        onUpgrade={handleUpgradeClick}
                    />

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <StatCard icon={TrendingUp} label="Acceptance Rate" value={`${profile.statistics.acceptanceRate}%`} color="emerald" />
                        <StatCard icon={CheckCircle} label="Completion Rate" value={`${profile.statistics.completionRate}%`} color="blue" />
                        <StatCard icon={Clock} label="Online Hours" value={profile.statistics.onlineHours} color="purple" />
                        <StatCard icon={Star} label="Avg Rating" value={profile.statistics.averageRating} color="yellow" />
                    </div>

                    {/* Contact Information */}
                    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-2 border-emerald-700 rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">Contact Information</h3>
                            <button
                                onClick={() => setShowContactEditModal(true)}
                                className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1 transition-colors"
                            >
                                <Edit2 size={14} />
                                Update
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InfoItem icon={Mail} label="Email" value={profile.email} />
                            <InfoItem icon={Phone} label="Primary Phone" value={profile.phone} />
                            <InfoItem icon={Phone} label="Alternate Phone" value={profile.alternatePhone} />
                            <InfoItem icon={Home} label="Address" value={`${profile.address.street}, ${profile.address.city}`} />
                            <InfoItem icon={MapPin} label="City & State" value={`${profile.address.city}, ${profile.address.state}`} />
                            <InfoItem icon={MapPin} label="Pincode" value={profile.address.pincode} />
                            <InfoItem icon={User} label="Emergency Contact" value={profile.emergencyContact.name} />
                            <InfoItem icon={Phone} label="Emergency Phone" value={profile.emergencyContact.phone} />
                        </div>
                    </div>

                    {/* Documents and Bank Details */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Documents */}
                        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-2 border-emerald-700 rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-sm font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">Documents</h3>
                                <button
                                    onClick={() => setShowDocumentModal(true)}
                                    className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1 transition-colors"
                                >
                                    <Upload size={14} />
                                    Update
                                </button>
                            </div>
                            <div className="space-y-3">
                                <DocumentItem
                                    label="Driving License"
                                    status={profile.documents.drivingLicense.status}
                                    expiry={profile.documents.drivingLicense.expiryDate}
                                />
                                <DocumentItem
                                    label="Vehicle Registration"
                                    status={profile.documents.vehicleRegistration.status}
                                    expiry={profile.documents.vehicleRegistration.expiryDate}
                                />
                                <DocumentItem
                                    label="Insurance"
                                    status={profile.documents.insurance.status}
                                    expiry={profile.documents.insurance.expiryDate}
                                />
                            </div>
                        </div>

                        {/* Bank Details */}
                        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-2 border-emerald-700 rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-sm font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">Bank Details</h3>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setShowBankOTPModal(true)}
                                        className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1 transition-colors"
                                    >
                                        <Eye size={14} />
                                        View
                                    </button>
                                    <button
                                        onClick={() => setShowAddBankModal(true)}
                                        className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1 transition-colors"
                                    >
                                        <Plus size={14} />
                                        Add
                                    </button>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <InfoItem icon={CreditCard} label="Account Holder" value={profile.bankDetails.accountHolderName} />
                                <InfoItem
                                    icon={CreditCard}
                                    label="Account Number"
                                    value={showBankDetails ? profile.bankDetails.accountNumber : `****${profile.bankDetails.accountNumber.slice(-4)}`}
                                />
                                <InfoItem
                                    icon={CreditCard}
                                    label="IFSC Code"
                                    value={showBankDetails ? profile.bankDetails.ifscCode : '****1234'}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Earnings Summary */}
                    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-2 border-emerald-700 rounded-2xl p-6">
                        <h3 className="text-sm font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest mb-4">Earnings Summary</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Today</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white">₹{profile.earnings.today}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">This Week</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white">₹{profile.earnings.week}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">This Month</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white">₹{profile.earnings.month}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Total</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white">₹{profile.earnings.total.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Upgrade Plan Selection Modal */}
            {showUpgradeModal && selectedPlan && membershipPlans && (
                <UpgradeModal
                    plan={membershipPlans[selectedPlan]}
                    onClose={() => setShowUpgradeModal(false)}
                    onProceed={handleProceedToPayment}
                />
            )}

            {/* Payment Modal */}
            {showPaymentModal && selectedPlan && membershipPlans && (
                <PaymentModal
                    plan={membershipPlans[selectedPlan]}
                    paymentMethod={paymentMethod}
                    setPaymentMethod={setPaymentMethod}
                    onClose={() => setShowPaymentModal(false)}
                    onSubmit={handlePaymentSubmit}
                />
            )}

            {/* Other Modals */}
            {showImageUploadModal && (
                <Modal title="Upload Profile Picture" onClose={() => setShowImageUploadModal(false)}>
                    <div className="space-y-4">
                        <div className="flex justify-center">
                            <div className="w-48 h-48 rounded-2xl overflow-hidden border-4 border-emerald-700">
                                {selectedImage && (
                                    <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
                                )}
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={handleImageUpload}
                                className="flex-1 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold transition-colors"
                            >
                                Upload & Save
                            </button>
                            <button
                                onClick={handleRemoveImage}
                                className="px-4 py-3 rounded-lg bg-red-500 hover:bg-red-600 text-white font-bold transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                </Modal>
            )}

            {showContactEditModal && (
                <Modal title="Update Contact Information" onClose={() => setShowContactEditModal(false)}>
                    <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Email</label>
                            <input
                                type="email"
                                defaultValue={profile.email}
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Primary Phone</label>
                            <input
                                type="tel"
                                defaultValue={profile.phone}
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Alternate Phone</label>
                            <input
                                type="tel"
                                defaultValue={profile.alternatePhone}
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Street Address</label>
                            <input
                                type="text"
                                defaultValue={profile.address.street}
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">City</label>
                                <input
                                    type="text"
                                    defaultValue={profile.address.city}
                                    className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Pincode</label>
                                <input
                                    type="text"
                                    defaultValue={profile.address.pincode}
                                    className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Emergency Contact Name</label>
                            <input
                                type="text"
                                defaultValue={profile.emergencyContact.name}
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Emergency Contact Phone</label>
                            <input
                                type="tel"
                                defaultValue={profile.emergencyContact.phone}
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                        <button className="w-full py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold transition-colors">
                            Save Changes
                        </button>
                    </div>
                </Modal>
            )}

            {showEditModal && (
                <Modal title="Edit Profile" onClose={() => setShowEditModal(false)}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                            <input
                                type="text"
                                defaultValue={profile.name}
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                        <button className="w-full py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold transition-colors">
                            Save Changes
                        </button>
                    </div>
                </Modal>
            )}

            {showBankOTPModal && (
                <Modal title="Verify OTP" onClose={() => setShowBankOTPModal(false)}>
                    <div className="text-center space-y-6">
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Enter the 6-digit OTP sent to your registered mobile number
                        </p>
                        <div className="flex justify-center gap-2">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => {
                                        const newOtp = [...otp];
                                        newOtp[index] = e.target.value;
                                        setOtp(newOtp);
                                        if (e.target.value && index < 5) {
                                            const nextInput = document.getElementById(`otp-${index + 1}`);
                                            nextInput?.focus();
                                        }
                                    }}
                                    id={`otp-${index}`}
                                    className="w-12 h-12 text-center text-xl font-bold rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                                />
                            ))}
                        </div>
                        <p className="text-xs text-slate-500">Demo OTP: 123456</p>
                        <button
                            onClick={handleOTPSubmit}
                            className="w-full py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold transition-colors"
                        >
                            Verify & View Details
                        </button>
                    </div>
                </Modal>
            )}

            {showAddBankModal && (
                <Modal title="Add Bank Account" onClose={() => setShowAddBankModal(false)}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Account Holder Name</label>
                            <input
                                type="text"
                                placeholder="Enter account holder name"
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Account Number</label>
                            <input
                                type="text"
                                placeholder="Enter account number"
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">IFSC Code</label>
                            <input
                                type="text"
                                placeholder="Enter IFSC code"
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Bank Name</label>
                            <input
                                type="text"
                                placeholder="Enter bank name"
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                        <button className="w-full py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold transition-colors">
                            Add Account
                        </button>
                    </div>
                </Modal>
            )}

            {showDocumentModal && (
                <Modal title="Update Documents" onClose={() => setShowDocumentModal(false)}>
                    <div className="space-y-4">
                        {['Driving License', 'Vehicle Registration', 'Insurance Policy'].map((doc) => (
                            <div key={doc} className="p-4 rounded-lg border-2 border-slate-200 dark:border-slate-700">
                                <div className="flex items-center justify-between mb-2">
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{doc}</p>
                                    <label className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer">
                                        Upload
                                        <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" />
                                    </label>
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Accepted: PDF, JPG, PNG (Max 5MB)</p>
                            </div>
                        ))}
                        <button className="w-full py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold transition-colors">
                            Submit for Verification
                        </button>
                    </div>
                </Modal>
            )}
        </DriverLayout>
    );
}

// Upgrade Modal Component
const UpgradeModal: React.FC<{
    plan: MembershipPlan;
    onClose: () => void;
    onProceed: () => void;
}> = ({ plan, onClose, onProceed }) => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-8 shadow-2xl border-2 border-emerald-700">
            <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Crown size={32} className="text-white" />
                </div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Upgrade to {plan.name}</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">Unlock premium features and save more</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 mb-6">
                <div className="text-center mb-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Monthly Plan</p>
                    <div className="flex items-baseline justify-center gap-1">
                        <span className="text-4xl font-black text-slate-900 dark:text-white">₹{plan.price}</span>
                        <span className="text-sm text-slate-500">/month</span>
                    </div>
                    {plan.savings && (
                        <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-2">{plan.savings}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">What you'll get:</p>
                    {plan.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <Check size={16} className="text-emerald-600 flex-shrink-0" />
                            <span className="text-sm text-slate-700 dark:text-slate-300">{benefit}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex gap-3">
                <button
                    onClick={onClose}
                    className="flex-1 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                    Cancel
                </button>
                <button
                    onClick={onProceed}
                    className="flex-1 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center justify-center gap-2 transition-colors"
                >
                    Proceed to Payment
                    <ArrowRight size={18} />
                </button>
            </div>
        </div>
    </div>
);

// Payment Modal Component
const PaymentModal: React.FC<{
    plan: MembershipPlan;
    paymentMethod: 'card' | 'upi' | 'netbanking';
    setPaymentMethod: (method: 'card' | 'upi' | 'netbanking') => void;
    onClose: () => void;
    onSubmit: () => void;
}> = ({ plan, paymentMethod, setPaymentMethod, onClose, onSubmit }) => {
    const [processing, setProcessing] = useState(false);

    const handleSubmit = () => {
        setProcessing(true);
        setTimeout(() => {
            onSubmit();
        }, 2000);
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-8 shadow-2xl border-2 border-emerald-700 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white">Complete Payment</h2>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors"
                    >
                        <X size={16} />
                    </button>
                </div>

                {/* Order Summary */}
                <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 mb-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-600 dark:text-slate-400">{plan.name} Membership</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">₹{plan.price}</span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-600 dark:text-slate-400">GST (18%)</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">₹{Math.round(plan.price * 0.18)}</span>
                    </div>
                    <div className="border-t border-slate-200 dark:border-slate-700 pt-2 mt-2">
                        <div className="flex items-center justify-between">
                            <span className="text-base font-bold text-slate-900 dark:text-white">Total Amount</span>
                            <span className="text-xl font-black text-emerald-700">₹{plan.price + Math.round(plan.price * 0.18)}</span>
                        </div>
                    </div>
                </div>

                {/* Payment Method Selection */}
                <div className="mb-6">
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">Select Payment Method</p>
                    <div className="space-y-2">
                        <label className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${paymentMethod === 'card'
                            ? 'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30'
                            : 'border-slate-200 dark:border-slate-700 hover:border-emerald-700'
                            }`}>
                            <input
                                type="radio"
                                name="payment"
                                value="card"
                                checked={paymentMethod === 'card'}
                                onChange={() => setPaymentMethod('card')}
                                className="w-4 h-4"
                            />
                            <CreditCard size={20} className="text-emerald-700" />
                            <span className="text-sm font-bold text-slate-900 dark:text-white">Credit/Debit Card</span>
                        </label>
                        <label className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${paymentMethod === 'upi'
                            ? 'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30'
                            : 'border-slate-200 dark:border-slate-700 hover:border-emerald-700'
                            }`}>
                            <input
                                type="radio"
                                name="payment"
                                value="upi"
                                checked={paymentMethod === 'upi'}
                                onChange={() => setPaymentMethod('upi')}
                                className="w-4 h-4"
                            />
                            <span className="text-xl">📱</span>
                            <span className="text-sm font-bold text-slate-900 dark:text-white">UPI</span>
                        </label>
                        <label className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${paymentMethod === 'netbanking'
                            ? 'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30'
                            : 'border-slate-200 dark:border-slate-700 hover:border-emerald-700'
                            }`}>
                            <input
                                type="radio"
                                name="payment"
                                value="netbanking"
                                checked={paymentMethod === 'netbanking'}
                                onChange={() => setPaymentMethod('netbanking')}
                                className="w-4 h-4"
                            />
                            <span className="text-xl">🏦</span>
                            <span className="text-sm font-bold text-slate-900 dark:text-white">Net Banking</span>
                        </label>
                    </div>
                </div>

                {/* Payment Form */}
                {paymentMethod === 'card' && (
                    <div className="space-y-4 mb-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Card Number</label>
                            <input
                                type="text"
                                placeholder="1234 5678 9012 3456"
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Expiry Date</label>
                                <input
                                    type="text"
                                    placeholder="MM/YY"
                                    className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">CVV</label>
                                <input
                                    type="text"
                                    placeholder="123"
                                    maxLength={3}
                                    className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {paymentMethod === 'upi' && (
                    <div className="space-y-4 mb-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">UPI ID</label>
                            <input
                                type="text"
                                placeholder="yourname@upi"
                                className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none"
                            />
                        </div>
                    </div>
                )}

                {paymentMethod === 'netbanking' && (
                    <div className="space-y-4 mb-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Select Bank</label>
                            <select className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-700 outline-none">
                                <option>HDFC Bank</option>
                                <option>ICICI Bank</option>
                                <option>SBI</option>
                                <option>Axis Bank</option>
                            </select>
                        </div>
                    </div>
                )}

                {/* Secure Payment Notice */}
                <div className="flex items-center gap-2 p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg mb-6">
                    <Lock size={16} className="text-emerald-700" />
                    <p className="text-xs text-emerald-700 dark:text-emerald-400">Your payment is secure and encrypted</p>
                </div>

                {/* Submit Button */}
                <button
                    onClick={handleSubmit}
                    disabled={processing}
                    className="w-full py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {processing ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Processing...
                        </>
                    ) : (
                        <>
                            Pay ₹{plan.price + Math.round(plan.price * 0.18)}
                            <Lock size={16} />
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

// Modal Component
const Modal: React.FC<{ title: string; onClose: () => void; children: React.ReactNode }> = ({ title, onClose, children }) => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border-2 border-emerald-700 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-black text-slate-900 dark:text-white">{title}</h2>
                <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors"
                >
                    <X size={16} />
                </button>
            </div>
            {children}
        </div>
    </div>
);

// Membership Card Component
const MembershipCard: React.FC<{
    membership: any;
    currentType: string;
    onUpgrade: (type: 'gold' | 'premium') => void;
}> = ({ membership, currentType, onUpgrade }) => {
    const getCardStyle = (type: string) => {
        switch (type) {
            case 'premium':
                return 'bg-gradient-to-br from-purple-600 to-purple-800';
            case 'gold':
                return 'bg-gradient-to-br from-yellow-600 to-yellow-800';
            default:
                return 'bg-gradient-to-br from-slate-600 to-slate-800';
        }
    };

    return (
        <div className={`${getCardStyle(currentType)} rounded-2xl p-8 text-white relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Crown size={24} />
                            <h2 className="text-2xl font-black uppercase">{currentType} Member</h2>
                        </div>
                        {membership.validUntil && (
                            <p className="text-sm opacity-90">Valid until {new Date(membership.validUntil).toLocaleDateString()}</p>
                        )}
                        <p className="text-sm opacity-90 mt-1">Commission: {membership.commission}%</p>
                    </div>
                    {currentType !== 'premium' && (
                        <button
                            onClick={() => onUpgrade(currentType === 'standard' ? 'gold' : 'premium')}
                            className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 font-bold text-sm flex items-center gap-2 transition-colors"
                        >
                            <Zap size={16} />
                            Upgrade
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <h3 className="text-sm font-bold opacity-90 mb-2">Benefits</h3>
                        <ul className="space-y-1">
                            {membership.benefits?.map((benefit: string, index: number) => (
                                <li key={index} className="text-sm flex items-center gap-2">
                                    <CheckCircle size={14} />
                                    {benefit}
                                </li>
                            ))}
                        </ul>
                    </div>
                    {membership.earnedBadges && membership.earnedBadges.length > 0 && (
                        <div>
                            <h3 className="text-sm font-bold opacity-90 mb-2">Earned Badges</h3>
                            <div className="flex flex-wrap gap-2">
                                {membership.earnedBadges.map((badge: string, index: number) => (
                                    <span key={index} className="px-3 py-1 rounded-lg bg-white/20 text-xs font-bold">
                                        {badge}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// Stat Card Component
const StatCard: React.FC<{ icon: any; label: string; value: any; color: string }> = ({ icon: Icon, label, value, color }) => (
    <div className="bg-white dark:bg-slate-900 shadow-lg rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
            <div className={`w-10 h-10 bg-${color}-100 dark:bg-${color}-900/30 rounded-lg flex items-center justify-center`}>
                <Icon size={20} className={`text-${color}-700 dark:text-${color}-400`} />
            </div>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{label}</p>
        <p className="text-2xl font-black text-slate-900 dark:text-white">{value}</p>
    </div>
);

// Info Item Component
const InfoItem: React.FC<{ icon: any; label: string; value: string }> = ({ icon: Icon, label, value }) => (
    <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
            <Icon size={16} className="text-emerald-700 dark:text-emerald-400" />
        </div>
        <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{value}</p>
        </div>
    </div>
);

// Document Item Component
const DocumentItem: React.FC<{ label: string; status: string; expiry: string }> = ({ label, status, expiry }) => (
    <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
        <div className="flex items-center gap-3">
            <FileText size={16} className="text-emerald-700" />
            <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{label}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Expires: {new Date(expiry).toLocaleDateString()}</p>
            </div>
        </div>
        {status === 'verified' ? (
            <CheckCircle size={20} className="text-green-600" />
        ) : (
            <XCircle size={20} className="text-red-600" />
        )}
    </div>
);
