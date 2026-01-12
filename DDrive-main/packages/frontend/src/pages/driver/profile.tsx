import React, { useState, useEffect } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    User, Mail, Phone, Star, TrendingUp,
    CreditCard, FileText, MapPin, Clock, Crown,
    CheckCircle, XCircle, Edit2, Camera, Eye, Home, Calendar, X, Check
} from 'lucide-react';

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
    const [loading, setLoading] = useState(true);
    const [imagePreview, setImagePreview] = useState<string>('');
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<'gold' | 'premium' | null>(null);
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');
    const [processing, setProcessing] = useState(false);

    // New modal states
    const [showEditProfileModal, setShowEditProfileModal] = useState(false);
    const [showUpdateContactModal, setShowUpdateContactModal] = useState(false);
    const [showUploadDocumentModal, setShowUploadDocumentModal] = useState(false);
    const [showViewBankModal, setShowViewBankModal] = useState(false);
    const [showAddBankModal, setShowAddBankModal] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);

    useEffect(() => {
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
    }, []);

    const handleUpgradeClick = (plan: 'gold' | 'premium') => {
        setSelectedPlan(plan);
        setShowUpgradeModal(true);
    };

    const handleProceedToPayment = () => {
        setShowUpgradeModal(false);
        setShowPaymentModal(true);
    };

    const handlePaymentSubmit = async () => {
        setProcessing(true);

        try {
            const response = await fetch('http://127.0.0.1:4000/api/driver/profile/DRV-001/membership', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ membershipType: selectedPlan })
            });

            const data = await response.json();

            if (data.success) {
                setProcessing(false);
                setShowPaymentModal(false);

                // Update local state
                if (profile) {
                    setProfile({ ...profile, membershipType: selectedPlan! });
                }

                alert(`Membership upgraded to ${selectedPlan} successfully!`);
            } else {
                throw new Error(data.message);
            }
        } catch (error) {
            setProcessing(false);
            alert('Payment failed. Please try again.');
        }
    };

    const handleEditProfile = () => {
        setShowEditProfileModal(true);
    };

    const handleUpdateContact = () => {
        setShowUpdateContactModal(true);
    };

    const handleUploadDocument = () => {
        setShowUploadDocumentModal(true);
    };

    const handleViewBankDetails = () => {
        setShowViewBankModal(true);
    };

    const handleAddBankDetails = () => {
        setShowAddBankModal(true);
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Convert to base64
        const reader = new FileReader();
        reader.onloadend = async () => {
            const base64String = reader.result as string;

            try {
                const response = await fetch('http://127.0.0.1:4000/api/driver/profile/DRV-001/image', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ imageData: base64String })
                });

                const data = await response.json();

                if (data.success) {
                    setImagePreview(base64String);
                    alert('Profile image updated successfully!');
                } else {
                    throw new Error(data.message);
                }
            } catch (error) {
                alert('Failed to upload image. Please try again.');
            }
        };
        reader.readAsDataURL(file);
    };

    if (loading || !profile) {
        return (
            <div className="h-full flex items-center justify-center bg-slate-50 dark:bg-slate-950">
                <div className="text-center">
                    <div className="w-12 h-12 border-3 border-emerald-200 dark:border-emerald-700 border-t-emerald-600 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Loading profile...</p>
                </div>
            </div>
        );
    }

    const getMembershipConfig = (type: string) => {
        switch (type) {
            case 'gold':
                return {
                    name: 'Gold',
                    bgGradient: 'from-yellow-400 to-yellow-600',
                    badge: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
                    commission: 12,
                    price: 999,
                    nextPlan: 'premium' as const,
                    nextButton: 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700'
                };
            case 'premium':
                return {
                    name: 'Premium',
                    bgGradient: 'from-purple-500 to-purple-700',
                    badge: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
                    commission: 10,
                    price: 1999,
                    nextPlan: null,
                    nextButton: ''
                };
            default:
                return {
                    name: 'Standard',
                    bgGradient: 'from-slate-400 to-slate-600',
                    badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
                    commission: 18,
                    price: 0,
                    nextPlan: 'gold' as const,
                    nextButton: 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700'
                };
        }
    };

    const membershipConfig = getMembershipConfig(profile.membershipType);

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Driver Profile</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Manage your personal information and settings
                    </p>
                </div>

                <div className="max-w-7xl mx-auto p-5">
                    {/* Membership Section - Outside main card */}
                    <div className="mb-5 relative overflow-hidden bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-5">
                        {/* Glassmorphism Circular Background */}
                        <div className={`absolute -right-20 -top-20 w-64 h-64 rounded-full blur-3xl opacity-20 bg-gradient-to-br ${membershipConfig.bgGradient}`}></div>

                        <div className="relative z-10 flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <Crown size={16} className="text-slate-600 dark:text-slate-400" />
                                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Membership Plan</h3>
                                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${membershipConfig.badge}`}>
                                        {membershipConfig.name.toUpperCase()}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {membershipConfig.commission}% commission • {profile.membership.benefits.length} benefits
                                </p>
                            </div>
                            {membershipConfig.nextPlan && (
                                <button
                                    onClick={() => handleUpgradeClick(membershipConfig.nextPlan!)}
                                    className={`px-4 py-2 rounded-lg text-white font-semibold text-sm transition-all shadow-sm ${membershipConfig.nextButton}`}
                                >
                                    Upgrade to {membershipConfig.nextPlan === 'gold' ? 'Gold' : 'Premium'}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">

                        {/* Profile Header Section */}
                        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Profile Information</h2>
                                <button
                                    onClick={handleEditProfile}
                                    className="px-3 py-1.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-xs font-medium flex items-center gap-1 transition-colors"
                                >
                                    <Edit2 size={14} />
                                    Edit Profile
                                </button>
                            </div>
                            <div className="flex items-start gap-4">
                                {/* Profile Image */}
                                <div className="relative">
                                    <div className="w-20 h-20 rounded-lg bg-emerald-800 dark:bg-emerald-700 flex items-center justify-center text-white text-2xl font-bold overflow-hidden">
                                        {imagePreview ? (
                                            <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
                                        ) : (
                                            profile.name.charAt(0)
                                        )}
                                    </div>
                                    <label className="absolute bottom-0 right-0 w-6 h-6 bg-emerald-800 dark:bg-emerald-700 text-white rounded flex items-center justify-center cursor-pointer hover:bg-emerald-900 dark:hover:bg-emerald-800 transition-colors">
                                        <Camera size={12} />
                                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                                    </label>
                                </div>

                                {/* Basic Info */}
                                <div className="flex-1">
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{profile.name}</h2>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">ID: {profile.id}</p>
                                    <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                                        <div className="flex items-center gap-1">
                                            <Star size={14} className="text-yellow-500 fill-yellow-500" />
                                            <span className="font-semibold text-slate-900 dark:text-white">{profile.rating}</span>
                                        </div>
                                        <span>{profile.totalTrips} trips</span>
                                        <span>Joined {new Date(profile.joinedDate).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Performance Statistics Section */}
                        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Performance Statistics</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <StatCard
                                    label="Acceptance Rate"
                                    value={`${profile.statistics.acceptanceRate}%`}
                                    icon={TrendingUp}
                                    color="emerald"
                                />
                                <StatCard
                                    label="Completion Rate"
                                    value={`${profile.statistics.completionRate}%`}
                                    icon={CheckCircle}
                                    color="blue"
                                />
                                <StatCard
                                    label="Online Hours"
                                    value={profile.statistics.onlineHours}
                                    icon={Clock}
                                    color="purple"
                                />
                                <StatCard
                                    label="Avg Rating"
                                    value={profile.statistics.averageRating}
                                    icon={Star}
                                    color="yellow"
                                />
                            </div>
                        </div>

                        {/* Earnings Summary Section */}
                        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Earnings Summary</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Today</p>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white">₹{profile.earnings.today}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">This Week</p>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white">₹{profile.earnings.week}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">This Month</p>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white">₹{profile.earnings.month}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Total</p>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white">₹{profile.earnings.total.toLocaleString()}</p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Information Section */}
                        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Contact Information</h2>
                                <button
                                    onClick={handleUpdateContact}
                                    className="px-3 py-1.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-xs font-medium flex items-center gap-1 transition-colors"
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

                        {/* Documents Section */}
                        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Documents</h2>
                                <button
                                    onClick={handleUploadDocument}
                                    className="px-3 py-1.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-xs font-medium flex items-center gap-1 transition-colors"
                                >
                                    <FileText size={14} />
                                    Upload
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

                        {/* Bank Details Section */}
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Bank Details</h2>
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleViewBankDetails}
                                        className="px-3 py-1.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-xs font-medium flex items-center gap-1 transition-colors"
                                    >
                                        <Eye size={14} />
                                        View
                                    </button>
                                    <button
                                        onClick={handleAddBankDetails}
                                        className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium flex items-center gap-1 transition-colors"
                                    >
                                        <CreditCard size={14} />
                                        Add
                                    </button>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <InfoItem icon={CreditCard} label="Account Holder" value={profile.bankDetails.accountHolderName} />
                                <InfoItem icon={CreditCard} label="Account Number" value={`****${profile.bankDetails.accountNumber.slice(-4)}`} />
                                <InfoItem icon={CreditCard} label="IFSC Code" value={profile.bankDetails.ifscCode} />
                                <InfoItem icon={CreditCard} label="Bank Name" value={profile.bankDetails.bankName} />
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Upgrade Modal */}
            {showUpgradeModal && selectedPlan && (
                <UpgradeModal
                    plan={selectedPlan}
                    onClose={() => setShowUpgradeModal(false)}
                    onProceed={handleProceedToPayment}
                />
            )}

            {/* Payment Modal */}
            {showPaymentModal && selectedPlan && (
                <PaymentModal
                    plan={selectedPlan}
                    paymentMethod={paymentMethod}
                    setPaymentMethod={setPaymentMethod}
                    processing={processing}
                    onClose={() => setShowPaymentModal(false)}
                    onSubmit={handlePaymentSubmit}
                />
            )}

            {/* Edit Profile Modal */}
            {showEditProfileModal && profile && (
                <EditProfileModal
                    profile={profile}
                    onClose={() => setShowEditProfileModal(false)}
                    onSave={(updates) => {
                        setProfile({ ...profile, ...updates });
                        setShowEditProfileModal(false);
                        alert('Profile updated successfully!');
                    }}
                />
            )}

            {/* Update Contact Modal */}
            {showUpdateContactModal && profile && (
                <UpdateContactModal
                    profile={profile}
                    onClose={() => setShowUpdateContactModal(false)}
                    onSave={(updates) => {
                        setProfile({ ...profile, ...updates });
                        setShowUpdateContactModal(false);
                        alert('Contact information updated successfully!');
                    }}
                />
            )}

            {/* Upload Document Modal */}
            {showUploadDocumentModal && (
                <UploadDocumentModal
                    onClose={() => setShowUploadDocumentModal(false)}
                    onUpload={(docType, file) => {
                        setShowUploadDocumentModal(false);
                        alert(`${docType} uploaded successfully!`);
                    }}
                />
            )}

            {/* View Bank Details Modal (with OTP) */}
            {showViewBankModal && profile && (
                <ViewBankDetailsModal
                    bankDetails={profile.bankDetails}
                    otpVerified={otpVerified}
                    onClose={() => {
                        setShowViewBankModal(false);
                        setOtpVerified(false);
                    }}
                    onVerifyOtp={() => setOtpVerified(true)}
                />
            )}

            {/* Add Bank Details Modal */}
            {showAddBankModal && (
                <AddBankDetailsModal
                    onClose={() => setShowAddBankModal(false)}
                    onSave={(bankDetails) => {
                        if (profile) {
                            setProfile({ ...profile, bankDetails });
                        }
                        setShowAddBankModal(false);
                        alert('Bank details added successfully!');
                    }}
                />
            )}
        </>
    );
}

// Upgrade Modal Component
const UpgradeModal: React.FC<{
    plan: 'gold' | 'premium';
    onClose: () => void;
    onProceed: () => void;
}> = ({ plan, onClose, onProceed }) => {
    const planDetails = {
        gold: {
            name: 'Gold',
            price: 999,
            commission: 12,
            bgGradient: 'from-yellow-400 to-yellow-600',
            benefits: ['Priority ride requests', 'Lower commission (12%)', '24/7 premium support', 'Exclusive bonuses']
        },
        premium: {
            name: 'Premium',
            price: 1999,
            commission: 10,
            bgGradient: 'from-purple-500 to-purple-700',
            benefits: ['Highest priority requests', 'Lowest commission (10%)', 'Dedicated account manager', 'Premium insurance', 'Airport pickups']
        }
    };

    const details = planDetails[plan];

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 max-w-md w-full p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Upgrade to {details.name}</h2>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors">
                        <X size={16} />
                    </button>
                </div>

                <div className={`relative overflow-hidden p-5 rounded-lg bg-gradient-to-br ${details.bgGradient} text-white mb-4`}>
                    <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10 blur-2xl"></div>
                    <div className="relative z-10">
                        <p className="text-sm opacity-90 mb-1">Monthly Plan</p>
                        <p className="text-3xl font-bold">₹{details.price}</p>
                        <p className="text-xs opacity-75 mt-1">{details.commission}% commission</p>
                    </div>
                </div>

                <div className="mb-6">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">What you'll get:</p>
                    <div className="space-y-2">
                        {details.benefits.map((benefit, index) => (
                            <div key={index} className="flex items-start gap-2">
                                <Check size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-slate-700 dark:text-slate-300">{benefit}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onProceed}
                        className="flex-1 py-2.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold transition-colors text-sm"
                    >
                        Proceed to Payment
                    </button>
                </div>
            </div>
        </div>
    );
};

// Payment Modal Component
const PaymentModal: React.FC<{
    plan: 'gold' | 'premium';
    paymentMethod: 'card' | 'upi';
    setPaymentMethod: (method: 'card' | 'upi') => void;
    processing: boolean;
    onClose: () => void;
    onSubmit: () => void;
}> = ({ plan, paymentMethod, setPaymentMethod, processing, onClose, onSubmit }) => {
    const planDetails = {
        gold: { name: 'Gold', price: 999 },
        premium: { name: 'Premium', price: 1999 }
    };

    const details = planDetails[plan];
    const gst = Math.round(details.price * 0.18);
    const total = details.price + gst;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 max-w-md w-full p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Complete Payment</h2>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors">
                        <X size={16} />
                    </button>
                </div>

                {/* Order Summary */}
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg mb-4">
                    <div className="flex justify-between mb-2 text-sm">
                        <span className="text-slate-600 dark:text-slate-400">{details.name} Membership</span>
                        <span className="font-semibold text-slate-900 dark:text-white">₹{details.price}</span>
                    </div>
                    <div className="flex justify-between mb-2 text-sm">
                        <span className="text-slate-600 dark:text-slate-400">GST (18%)</span>
                        <span className="font-semibold text-slate-900 dark:text-white">₹{gst}</span>
                    </div>
                    <div className="border-t border-slate-200 dark:border-slate-700 pt-2 mt-2 flex justify-between">
                        <span className="font-bold text-slate-900 dark:text-white">Total Amount</span>
                        <span className="font-bold text-emerald-700 dark:text-emerald-400">₹{total}</span>
                    </div>
                </div>

                {/* Payment Method */}
                <div className="mb-6">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Select Payment Method</p>
                    <div className="space-y-2">
                        <label className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-colors ${paymentMethod === 'card'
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
                            <CreditCard size={18} className="text-emerald-700" />
                            <span className="text-sm font-semibold text-slate-900 dark:text-white">Credit/Debit Card</span>
                        </label>
                        <label className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-colors ${paymentMethod === 'upi'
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
                            <span className="text-lg">📱</span>
                            <span className="text-sm font-semibold text-slate-900 dark:text-white">UPI</span>
                        </label>
                    </div>
                </div>

                <button
                    onClick={onSubmit}
                    disabled={processing}
                    className="w-full py-3 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {processing ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Processing...
                        </>
                    ) : (
                        `Pay ₹${total}`
                    )}
                </button>
            </div>
        </div>
    );
};

const StatCard: React.FC<{
    label: string;
    value: string | number;
    icon: any;
    color: 'emerald' | 'blue' | 'purple' | 'yellow';
}> = ({ label, value, icon: Icon, color }) => {
    const bgClasses = {
        emerald: 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-800/20',
        blue: 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-800/20',
        purple: 'bg-purple-50/50 dark:bg-purple-900/10 border-purple-100 dark:border-purple-800/20',
        yellow: 'bg-yellow-50/50 dark:bg-yellow-900/10 border-yellow-100 dark:border-yellow-800/20',
    };

    const iconColorClasses = {
        emerald: 'text-emerald-600 dark:text-emerald-400',
        blue: 'text-blue-600 dark:text-blue-400',
        purple: 'text-purple-600 dark:text-purple-400',
        yellow: 'text-yellow-600 dark:text-yellow-400',
    };

    return (
        <div className={`relative overflow-hidden p-4 rounded-xl border ${bgClasses[color]}`}>
            <div className={`absolute -right-6 -bottom-6 opacity-[0.05] ${iconColorClasses[color]}`}>
                <Icon size={80} strokeWidth={1} />
            </div>

            <div className="relative z-10 flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg bg-white/60 dark:bg-white/5 flex items-center justify-center shadow-sm ${iconColorClasses[color]}`}>
                    <Icon size={20} />
                </div>
                <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5">{label}</p>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">{value}</p>
                </div>
            </div>
        </div>
    );
};

// Info Item Component
const InfoItem: React.FC<{
    icon: any;
    label: string;
    value: string;
}> = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
        <div className="w-8 h-8 rounded bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
            <Icon size={14} />
        </div>
        <div className="flex-1 min-w-0">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">{label}</p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{value}</p>
        </div>
    </div>
);

// Document Item Component
const DocumentItem: React.FC<{
    label: string;
    status: string;
    expiry?: string;
}> = ({ label, status, expiry }) => {
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'verified':
                return (
                    <div className="flex items-center gap-1 px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded text-xs font-medium">
                        <CheckCircle size={12} />
                        Verified
                    </div>
                );
            case 'pending':
                return (
                    <div className="flex items-center gap-1 px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded text-xs font-medium">
                        <Clock size={12} />
                        Pending
                    </div>
                );
            case 'rejected':
                return (
                    <div className="flex items-center gap-1 px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded text-xs font-medium">
                        <XCircle size={12} />
                        Rejected
                    </div>
                );
            default:
                return (
                    <div className="flex items-center gap-1 px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded text-xs font-medium">
                        <FileText size={12} />
                        Not Uploaded
                    </div>
                );
        }
    };

    return (
        <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
            <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{label}</p>
                {expiry && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                        <Calendar size={10} />
                        Expires: {new Date(expiry).toLocaleDateString()}
                    </p>
                )}
            </div>
            {getStatusBadge(status)}
        </div>
    );
};

// Edit Profile Modal
const EditProfileModal: React.FC<{
    profile: DriverProfile;
    onClose: () => void;
    onSave: (updates: Partial<DriverProfile>) => void;
}> = ({ profile, onClose, onSave }) => {
    const [name, setName] = useState(profile.name);
    const [email, setEmail] = useState(profile.email);
    const [phone, setPhone] = useState(profile.phone);

    const handleSubmit = () => {
        onSave({ name, email, phone });
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 max-w-md w-full p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Edit Profile</h2>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors">
                        <X size={16} />
                    </button>
                </div>

                <div className="space-y-4 mb-6">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="flex-1 py-2.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold transition-colors text-sm"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

// Update Contact Modal
const UpdateContactModal: React.FC<{
    profile: DriverProfile;
    onClose: () => void;
    onSave: (updates: any) => void;
}> = ({ profile, onClose, onSave }) => {
    const [alternatePhone, setAlternatePhone] = useState(profile.alternatePhone);
    const [street, setStreet] = useState(profile.address.street);
    const [city, setCity] = useState(profile.address.city);
    const [emergencyName, setEmergencyName] = useState(profile.emergencyContact.name);
    const [emergencyPhone, setEmergencyPhone] = useState(profile.emergencyContact.phone);

    const handleSubmit = () => {
        onSave({
            alternatePhone,
            address: { ...profile.address, street, city },
            emergencyContact: { ...profile.emergencyContact, name: emergencyName, phone: emergencyPhone }
        });
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Update Contact</h2>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors">
                        <X size={16} />
                    </button>
                </div>

                <div className="space-y-4 mb-6">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Alternate Phone</label>
                        <input
                            type="tel"
                            value={alternatePhone}
                            onChange={(e) => setAlternatePhone(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Street Address</label>
                        <input
                            type="text"
                            value={street}
                            onChange={(e) => setStreet(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">City</label>
                        <input
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Emergency Contact Name</label>
                        <input
                            type="text"
                            value={emergencyName}
                            onChange={(e) => setEmergencyName(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Emergency Contact Phone</label>
                        <input
                            type="tel"
                            value={emergencyPhone}
                            onChange={(e) => setEmergencyPhone(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="flex-1 py-2.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold transition-colors text-sm"
                    >
                        Update
                    </button>
                </div>
            </div>
        </div>
    );
};

// Upload Document Modal
const UploadDocumentModal: React.FC<{
    onClose: () => void;
    onUpload: (docType: string, file: File) => void;
}> = ({ onClose, onUpload }) => {
    const [docType, setDocType] = useState('drivingLicense');
    const [file, setFile] = useState<File | null>(null);

    const handleSubmit = () => {
        if (file) {
            onUpload(docType, file);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 max-w-md w-full p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Upload Document</h2>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors">
                        <X size={16} />
                    </button>
                </div>

                <div className="space-y-4 mb-6">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Document Type</label>
                        <select
                            value={docType}
                            onChange={(e) => setDocType(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        >
                            <option value="drivingLicense">Driving License</option>
                            <option value="vehicleRegistration">Vehicle Registration</option>
                            <option value="insurance">Insurance</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Select File</label>
                        <input
                            type="file"
                            accept="image/*,application/pdf"
                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                        {file && (
                            <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-1">Selected: {file.name}</p>
                        )}
                    </div>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={!file}
                        className="flex-1 py-2.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Upload
                    </button>
                </div>
            </div>
        </div>
    );
};

// View Bank Details Modal (with OTP)
const ViewBankDetailsModal: React.FC<{
    bankDetails: any;
    otpVerified: boolean;
    onClose: () => void;
    onVerifyOtp: () => void;
}> = ({ bankDetails, otpVerified, onClose, onVerifyOtp }) => {
    const [otp, setOtp] = useState('');

    const handleVerify = () => {
        if (otp === '123456') {
            onVerifyOtp();
        } else {
            alert('Invalid OTP. Use 123456 for demo.');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 max-w-md w-full p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Bank Details</h2>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors">
                        <X size={16} />
                    </button>
                </div>

                {!otpVerified ? (
                    <div className="space-y-4">
                        <p className="text-sm text-slate-600 dark:text-slate-400">Enter OTP to view bank details</p>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">OTP (Use: 123456)</label>
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                maxLength={6}
                                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                                placeholder="Enter 6-digit OTP"
                            />
                        </div>
                        <button
                            onClick={handleVerify}
                            className="w-full py-2.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold transition-colors text-sm"
                        >
                            Verify OTP
                        </button>
                    </div>
                ) : (
                    <div className="space-y-3">
                        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Account Holder</p>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{bankDetails.accountHolderName}</p>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Account Number</p>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{bankDetails.accountNumber}</p>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">IFSC Code</p>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{bankDetails.ifscCode}</p>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Bank Name</p>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{bankDetails.bankName}</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-full py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold transition-colors text-sm"
                        >
                            Close
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

// Add Bank Details Modal
const AddBankDetailsModal: React.FC<{
    onClose: () => void;
    onSave: (bankDetails: any) => void;
}> = ({ onClose, onSave }) => {
    const [accountHolderName, setAccountHolderName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [ifscCode, setIfscCode] = useState('');
    const [bankName, setBankName] = useState('');
    const [branch, setBranch] = useState('');

    const handleSubmit = () => {
        onSave({
            accountHolderName,
            accountNumber,
            ifscCode,
            bankName,
            branch
        });
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Add Bank Details</h2>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors">
                        <X size={16} />
                    </button>
                </div>

                <div className="space-y-4 mb-6">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Account Holder Name</label>
                        <input
                            type="text"
                            value={accountHolderName}
                            onChange={(e) => setAccountHolderName(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Account Number</label>
                        <input
                            type="text"
                            value={accountNumber}
                            onChange={(e) => setAccountNumber(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">IFSC Code</label>
                        <input
                            type="text"
                            value={ifscCode}
                            onChange={(e) => setIfscCode(e.target.value.toUpperCase())}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Bank Name</label>
                        <input
                            type="text"
                            value={bankName}
                            onChange={(e) => setBankName(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Branch</label>
                        <input
                            type="text"
                            value={branch}
                            onChange={(e) => setBranch(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                        />
                    </div>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="flex-1 py-2.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold transition-colors text-sm"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};


DriverProfile.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
