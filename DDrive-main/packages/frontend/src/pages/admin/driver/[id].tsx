import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import { ArrowLeft, Star, Phone, Mail, MapPin, Car, Calendar, ShieldCheck, DollarSign, Activity, X } from 'lucide-react';

const DocumentModal = ({ document, onClose }: { document: any, onClose: () => void }) => {
    if (!document) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg m-4 overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between p-4 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-900">{document.name}</h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6 bg-slate-50 flex items-center justify-center min-h-[300px]">
                    {document.url ? (
                        <img
                            src={document.url}
                            alt={document.name}
                            className="max-w-full max-h-[400px] rounded-lg shadow-sm border border-slate-200"
                        />
                    ) : (
                        <div className="text-center p-8">
                            <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                <ShieldCheck className="w-10 h-10 text-slate-400" />
                            </div>
                            <p className="text-slate-500 font-medium">Document Preview Placeholder</p>
                            <p className="text-xs text-slate-400 mt-1">Real document would appear here</p>
                        </div>
                    )}
                </div>
                <div className="p-4 bg-white border-t border-slate-100 flex justify-between items-center">
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wide font-bold">Status</p>
                        <p className="text-sm font-bold text-emerald-600 flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" /> {document.status}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wide font-bold">Verified Date</p>
                        <p className="text-sm font-bold text-slate-700">{document.date}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ActivityModal = ({ trips, onClose }: { trips: any[], onClose: () => void }) => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl m-4 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[80vh]">
                <div className="flex items-center justify-between p-6 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-900">All Activity</h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-6">
                    <div className="space-y-4">
                        {trips.map((trip) => (
                            <div key={trip.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xs shrink-0">
                                        Go
                                    </div>
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="font-bold text-slate-900 text-sm">{trip.from} → {trip.to}</p>
                                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${trip.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                                    trip.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                                        'bg-blue-100 text-blue-700'
                                                }`}>{trip.status}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 mt-1">{trip.date}</p>
                                    </div>
                                </div>
                                <div className="font-bold text-slate-900">{trip.amount}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-100 text-center text-xs text-slate-500">
                    Showing {trips.length} records
                </div>
            </div>
        </div>
    );
};

const DriverProfile = () => {
    const router = useRouter();
    const { id } = router.query;
    const [selectedDocument, setSelectedDocument] = useState<any>(null);
    const [showAllActivity, setShowAllActivity] = useState(false);

    // Mock Data
    const driver = {
        id: id || 'DRV-000',
        name: 'James Wilson',
        email: 'james.w@example.com',
        phone: '+91 98765 43210',
        status: 'online',
        verification: 'verified',
        rating: 4.8,
        trips: 1450,
        earnings: '₹45,200',
        vehicle: 'Toyota Innova',
        plate: 'KA-01-AB-1234',
        avatar: 'https://ui-avatars.com/api/?name=James+Wilson&background=0D8ABC&color=fff',
        joined: 'Jan 2023',
        location: 'Bangalore, Indiranagar',
        about: 'Experienced driver with over 5 years of driving in Bangalore. Known for punctuality and safe driving practices. Fluent in English, Hindi, and Kannada.',
        documents: [
            { name: 'Driving License', status: 'Verified', date: 'Jan 12, 2023', url: 'https://placehold.co/600x400/e2e8f0/64748b?text=Driving+License' },
            { name: 'Vehicle Insurance', status: 'Verified', date: 'Jan 15, 2023', url: 'https://placehold.co/600x400/e2e8f0/64748b?text=Vehicle+Insurance' },
            { name: 'RC Book', status: 'Verified', date: 'Jan 10, 2023', url: 'https://placehold.co/600x400/e2e8f0/64748b?text=RC+Book' },
            { name: 'Aadhar Card', status: 'Verified', date: 'Jan 11, 2023', url: 'https://placehold.co/600x400/e2e8f0/64748b?text=Aadhar+Card' },
        ],
        recentTrips: [
            { id: 'TRP-101', date: 'Today, 10:30 AM', from: 'Indiranagar', to: 'Airport', amount: '₹850', status: 'Completed' },
            { id: 'TRP-102', date: 'Yesterday, 06:15 PM', from: 'Koramangala', to: 'Whitefield', amount: '₹420', status: 'Completed' },
            { id: 'TRP-103', date: 'Yesterday, 02:00 PM', from: 'MG Road', to: 'Jayanagar', amount: '₹180', status: 'Completed' },
        ],
        allTrips: [
            { id: 'TRP-101', date: 'Today, 10:30 AM', from: 'Indiranagar', to: 'Airport', amount: '₹850', status: 'Completed' },
            { id: 'TRP-102', date: 'Yesterday, 06:15 PM', from: 'Koramangala', to: 'Whitefield', amount: '₹420', status: 'Completed' },
            { id: 'TRP-103', date: 'Yesterday, 02:00 PM', from: 'MG Road', to: 'Jayanagar', amount: '₹180', status: 'Completed' },
            { id: 'TRP-104', date: 'Oct 20, 11:00 AM', from: 'HSR Layout', to: 'Bellandur', amount: '₹150', status: 'Completed' },
            { id: 'TRP-105', date: 'Oct 19, 09:30 AM', from: 'JP Nagar', to: 'BTM Layout', amount: '₹120', status: 'Completed' },
            { id: 'TRP-106', date: 'Oct 18, 08:45 PM', from: 'Majestic', to: 'Malleshwaram', amount: '₹200', status: 'Completed' },
            { id: 'TRP-107', date: 'Oct 18, 05:00 PM', from: 'Hebbal', to: 'Yelahanka', amount: '₹350', status: 'Result' },
            { id: 'TRP-108', date: 'Oct 17, 02:15 PM', from: 'Electronic City', to: 'Silk Board', amount: '₹280', status: 'Cancelled' },
            { id: 'TRP-109', date: 'Oct 16, 10:00 AM', from: 'Banashankari', to: 'Basavanagudi', amount: '₹90', status: 'Completed' },
            { id: 'TRP-110', date: 'Oct 15, 07:30 PM', from: 'Rajajinagar', to: 'Yeshwanthpur', amount: '₹110', status: 'Completed' },
        ]
    };

    return (
        <AdminLayout>
            {selectedDocument && (
                <DocumentModal
                    document={selectedDocument}
                    onClose={() => setSelectedDocument(null)}
                />
            )}
            {showAllActivity && (
                <ActivityModal
                    trips={driver.allTrips}
                    onClose={() => setShowAllActivity(false)}
                />
            )}
            <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
                {/* Header Back Button */}
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm font-medium">Back to Drivers</span>
                </button>

                {/* Main Profile Header Card */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-blue-600 to-indigo-600"></div>

                    <div className="relative flex flex-col md:flex-row items-center md:items-end gap-6 pt-12">
                        <img
                            src={driver.avatar}
                            alt={driver.name}
                            className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-white object-cover"
                        />
                        <div className="flex-1 text-center md:text-left mb-2">
                            <h1 className="text-3xl font-bold text-slate-900">{driver.name}</h1>
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-2 text-sm text-slate-500">
                                <span className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" />
                                    {driver.location}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    Joined {driver.joined}
                                </span>
                                <div className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide border ${driver.status === 'online' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 text-slate-500 border-slate-100'}`}>
                                    {driver.status}
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3 mb-2">
                            <button onClick={() => window.location.href = `tel:${driver.phone}`} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-sm transition-colors">
                                <Phone className="w-4 h-4" />
                                Call
                            </button>
                            <button onClick={() => window.location.href = `mailto:${driver.email}`} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-lg font-medium shadow-sm transition-colors">
                                <Mail className="w-4 h-4" />
                                Email
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Left Column: Stats & Info */}
                    <div className="space-y-6">
                        {/* Key Metrics */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Performance</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-yellow-100 text-yellow-700 rounded-lg">
                                            <Star className="w-4 h-4 fill-current" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-medium">Rating</p>
                                            <p className="text-lg font-bold text-slate-900">{driver.rating}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg">
                                            <DollarSign className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-medium">Earnings</p>
                                            <p className="text-lg font-bold text-slate-900">{driver.earnings}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
                                            <Activity className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-medium">Trips</p>
                                            <p className="text-lg font-bold text-slate-900">{driver.trips}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Vehicle Info */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Vehicle</h3>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-slate-100 rounded-full">
                                    <Car className="w-6 h-6 text-slate-600" />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900">{driver.vehicle}</p>
                                    <p className="text-sm text-slate-500">{driver.plate}</p>
                                </div>
                            </div>
                            <div className="text-xs text-slate-500 bg-slate-50 p-2 rounded border border-slate-100">
                                Verified sedan class vehicle with all safety checks passed.
                            </div>
                        </div>
                    </div>

                    {/* Middle & Right Column: Details & trips */}
                    <div className="md:col-span-2 space-y-6">
                        {/* About Section */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">About Driver</h3>
                            <p className="text-slate-600 leading-relaxed text-sm">{driver.about}</p>
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                            <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h3>
                            <div className="space-y-4">
                                {driver.recentTrips.map((trip) => (
                                    <div key={trip.id} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xs">
                                                Go
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <p className="font-bold text-slate-900 text-sm">{trip.from} → {trip.to}</p>
                                                    <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-medium">{trip.status}</span>
                                                </div>
                                                <p className="text-xs text-slate-500">{trip.date}</p>
                                            </div>
                                        </div>
                                        <div className="font-bold text-slate-900">{trip.amount}</div>
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={() => setShowAllActivity(true)}
                                className="w-full mt-4 py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors"
                            >
                                View All Activity
                            </button>
                        </div>

                        {/* Documents */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                            <h3 className="text-lg font-bold text-slate-900 mb-4">Documents</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {driver.documents.map((doc, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-slate-100 text-slate-600 rounded-lg">
                                                <ShieldCheck className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-900">{doc.name}</p>
                                                <p className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                                                    <ShieldCheck className="w-3 h-3" /> {doc.status}
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setSelectedDocument(doc)}
                                            className="text-xs text-blue-600 font-bold hover:underline"
                                        >
                                            View
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default DriverProfile;
