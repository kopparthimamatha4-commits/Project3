import React, { useState, useEffect } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    FileText, Upload, CheckCircle, XCircle, Clock, AlertTriangle,
    ChevronRight, Eye, X, Calendar, Shield, Car, CreditCard, User,
    AlertCircle, Check, Info
} from 'lucide-react';

interface DocumentSide {
    uploaded: boolean;
    fileName?: string;
    uploadedAt?: string;
    status: 'not_uploaded' | 'pending' | 'verified' | 'rejected' | 'expired';
    rejectionReason?: string | null;
}

interface Document {
    name: string;
    required: boolean;
    front: DocumentSide;
    back?: DocumentSide;
    expiryDate?: string;
    overallStatus: 'not_uploaded' | 'pending' | 'verified' | 'rejected' | 'expired' | 'expiring_soon';
}

interface DriverDocuments {
    driverId: string;
    verificationStatus: 'incomplete' | 'complete' | 'pending';
    canAcceptRides: boolean;
    pendingDocuments: string[];
    expiringDocuments: string[];
    driverType: string;
    documents: {
        aadhaar: Document;
        pan: Document;
        drivingLicense: Document & {
            licenseNumber?: string;
            vehicleClass?: string;
            authorizedVehicles?: string;
        };
    };
    uploadInstructions: {
        acceptedFormats: string[];
        maxFileSize: string;
        imageQuality: string;
        requirements: string[];
    };
}

export default function DriverDocuments() {
    const [documents, setDocuments] = useState<DriverDocuments | null>(null);
    const [loading, setLoading] = useState(true);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [selectedDocument, setSelectedDocument] = useState<{
        type: string;
        side: string;
        name: string;
    } | null>(null);
    const [uploadFile, setUploadFile] = useState<File | null>(null);
    const [uploadPreview, setUploadPreview] = useState<string>('');
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchDocuments();
    }, []);

    const fetchDocuments = async () => {
        try {
            const res = await fetch('http://127.0.0.1:4000/api/driver/documents/DRV-001');
            const data = await res.json();
            if (data.success) {
                setDocuments(data.data);
            }
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch documents:', error);
            setLoading(false);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setUploadFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setUploadPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUpload = async () => {
        if (!uploadFile || !selectedDocument) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('document', uploadFile);
        formData.append('driverId', 'DRV-001');
        formData.append('documentType', selectedDocument.type);
        formData.append('side', selectedDocument.side);

        try {
            const res = await fetch('http://127.0.0.1:4000/api/driver/documents/upload', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            if (data.success) {
                setShowUploadModal(false);
                setUploadFile(null);
                setUploadPreview('');
                setSelectedDocument(null);
                fetchDocuments();
            }
        } catch (error) {
            console.error('Upload failed:', error);
        } finally {
            setUploading(false);
        }
    };

    const openUploadModal = (type: string, side: string, name: string) => {
        setSelectedDocument({ type, side, name });
        setShowUploadModal(true);
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'verified':
                return (
                    <div className="flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg text-xs font-bold">
                        <CheckCircle size={14} />
                        Verified
                    </div>
                );
            case 'pending':
                return (
                    <div className="flex items-center gap-1 px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-lg text-xs font-bold">
                        <Clock size={14} />
                        Pending
                    </div>
                );
            case 'rejected':
                return (
                    <div className="flex items-center gap-1 px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-lg text-xs font-bold">
                        <XCircle size={14} />
                        Rejected
                    </div>
                );
            case 'expiring_soon':
                return (
                    <div className="flex items-center gap-1 px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded-lg text-xs font-bold">
                        <AlertTriangle size={14} />
                        Expiring Soon
                    </div>
                );
            case 'expired':
                return (
                    <div className="flex items-center gap-1 px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-lg text-xs font-bold">
                        <XCircle size={14} />
                        Expired
                    </div>
                );
            default:
                return (
                    <div className="flex items-center gap-1 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-xs font-bold">
                        <AlertCircle size={14} />
                        Not Uploaded
                    </div>
                );
        }
    };

    const isDocumentExpiringSoon = (expiryDate?: string) => {
        if (!expiryDate) return false;
        const expiry = new Date(expiryDate);
        const today = new Date();
        const daysUntilExpiry = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
    };

    if (loading || !documents) {
        return (
            <DriverLayout>
                <div className="h-full flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-emerald-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-slate-600 dark:text-slate-400">Loading documents...</p>
                    </div>
                </div>
            </DriverLayout>
        );
    }

    return (
        <DriverLayout>
            <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-50 to-emerald-50/20 dark:from-slate-950 dark:to-emerald-950/20">
                {/* Header */}
                <div className="bg-white dark:bg-slate-900 shadow-sm p-6">
                    <div className="max-w-7xl mx-auto">
                        {/* Breadcrumb */}
                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mb-4">
                            <span>Profile</span>
                            <ChevronRight size={16} />
                            <span className="text-emerald-700 dark:text-emerald-400 font-bold">Documents</span>
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
                            Driver Documents & Verification
                        </h1>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Upload and manage your verification documents
                        </p>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto p-6 space-y-6">
                    {/* Verification Status Banner */}
                    {!documents.canAcceptRides && (
                        <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded-lg">
                            <div className="flex items-start gap-3">
                                <AlertTriangle size={20} className="text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="text-sm font-bold text-yellow-800 dark:text-yellow-300 mb-1">
                                        Verification Incomplete
                                    </h3>
                                    <p className="text-xs text-yellow-700 dark:text-yellow-400 mb-2">
                                        Complete document verification to start accepting rides.
                                    </p>
                                    {documents.pendingDocuments.length > 0 && (
                                        <p className="text-xs text-yellow-700 dark:text-yellow-400">
                                            <strong>Pending:</strong> {documents.pendingDocuments.join(', ')}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {documents.canAcceptRides && (
                        <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded-lg">
                            <div className="flex items-start gap-3">
                                <CheckCircle size={20} className="text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="text-sm font-bold text-green-800 dark:text-green-300 mb-1">
                                        Verification Complete
                                    </h3>
                                    <p className="text-xs text-green-700 dark:text-green-400">
                                        All documents verified. You can now accept ride requests.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Expiring Documents Warning */}
                    {documents.expiringDocuments.length > 0 && (
                        <div className="bg-orange-50 dark:bg-orange-900/20 border-l-4 border-orange-500 p-4 rounded-lg">
                            <div className="flex items-start gap-3">
                                <AlertTriangle size={20} className="text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="text-sm font-bold text-orange-800 dark:text-orange-300 mb-1">
                                        Documents Expiring Soon
                                    </h3>
                                    <p className="text-xs text-orange-700 dark:text-orange-400">
                                        {documents.expiringDocuments.join(', ')} will expire within 30 days. Please renew.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Identity Documents */}
                    <div>
                        <h2 className="text-xl font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <User size={20} className="text-emerald-700" />
                            Identity Documents
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Aadhaar Card */}
                            <DocumentCard
                                icon={CreditCard}
                                title="Aadhaar Card"
                                required={true}
                                status={documents.documents.aadhaar.overallStatus}
                                front={documents.documents.aadhaar.front}
                                back={documents.documents.aadhaar.back}
                                onUpload={(side) => openUploadModal('aadhaar', side, 'Aadhaar Card')}
                            />

                            {/* PAN Card */}
                            <DocumentCard
                                icon={CreditCard}
                                title="PAN Card"
                                required={true}
                                status={documents.documents.pan.overallStatus}
                                front={documents.documents.pan.front}
                                onUpload={(side) => openUploadModal('pan', side, 'PAN Card')}
                            />
                        </div>
                    </div>

                    {/* Driving License */}
                    <div>
                        <h2 className="text-xl font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <Shield size={20} className="text-emerald-700" />
                            Driving License
                        </h2>

                        {/* Driver Type Info */}
                        <div className="bg-white dark:bg-slate-900 shadow-lg rounded-2xl p-6 mb-4">
                            <h3 className="text-sm font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest mb-3">
                                Driver Type
                            </h3>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                                    <Car size={24} className="text-emerald-700 dark:text-emerald-400" />
                                </div>
                                <div>
                                    <p className="text-lg font-black text-slate-900 dark:text-white">{documents.driverType} Driver</p>
                                    {documents.documents.drivingLicense.authorizedVehicles && (
                                        <p className="text-xs text-slate-600 dark:text-slate-400">
                                            Authorized: {documents.documents.drivingLicense.authorizedVehicles}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <DocumentCard
                            icon={Shield}
                            title="Driving License"
                            required={true}
                            status={documents.documents.drivingLicense.overallStatus}
                            front={documents.documents.drivingLicense.front}
                            back={documents.documents.drivingLicense.back}
                            expiryDate={documents.documents.drivingLicense.expiryDate}
                            licenseNumber={documents.documents.drivingLicense.licenseNumber}
                            vehicleClass={documents.documents.drivingLicense.vehicleClass}
                            onUpload={(side) => openUploadModal('drivingLicense', side, 'Driving License')}
                        />
                    </div>

                    {/* Upload Instructions */}
                    <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-lg">
                        <div className="flex items-start gap-3">
                            <Info size={20} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                            <div>
                                <h3 className="text-sm font-bold text-blue-800 dark:text-blue-300 mb-2">
                                    Upload Guidelines
                                </h3>
                                <ul className="text-xs text-blue-700 dark:text-blue-400 space-y-1">
                                    {documents.uploadInstructions.requirements.map((req, index) => (
                                        <li key={index} className="flex items-start gap-2">
                                            <Check size={14} className="flex-shrink-0 mt-0.5" />
                                            <span>{req}</span>
                                        </li>
                                    ))}
                                    <li className="flex items-start gap-2">
                                        <Check size={14} className="flex-shrink-0 mt-0.5" />
                                        <span>Accepted formats: {documents.uploadInstructions.acceptedFormats.join(', ')}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <Check size={14} className="flex-shrink-0 mt-0.5" />
                                        <span>Maximum file size: {documents.uploadInstructions.maxFileSize}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Upload Modal */}
            {showUploadModal && selectedDocument && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-black text-slate-900 dark:text-white">
                                Upload {selectedDocument.name}
                            </h2>
                            <button
                                onClick={() => {
                                    setShowUploadModal(false);
                                    setUploadFile(null);
                                    setUploadPreview('');
                                }}
                                className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="text-sm text-slate-600 dark:text-slate-400">
                                <p className="mb-2">Side: <strong>{selectedDocument.side === 'front' ? 'Front' : 'Back'}</strong></p>
                                <p>Please ensure the document is clear and all details are visible.</p>
                            </div>

                            {uploadPreview ? (
                                <div className="border-2 border-dashed border-emerald-700 rounded-lg p-4">
                                    <img src={uploadPreview} alt="Preview" className="w-full h-64 object-contain rounded-lg" />
                                </div>
                            ) : (
                                <label className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-8 flex flex-col items-center justify-center cursor-pointer hover:border-emerald-700 transition-colors">
                                    <Upload size={48} className="text-slate-400 mb-4" />
                                    <p className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                                        Click to upload
                                    </p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        JPG, PNG, PDF (Max 5MB)
                                    </p>
                                    <input
                                        type="file"
                                        accept=".jpg,.jpeg,.png,.pdf"
                                        className="hidden"
                                        onChange={handleFileSelect}
                                    />
                                </label>
                            )}

                            <div className="flex gap-3">
                                <button
                                    onClick={() => {
                                        setShowUploadModal(false);
                                        setUploadFile(null);
                                        setUploadPreview('');
                                    }}
                                    className="flex-1 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleUpload}
                                    disabled={!uploadFile || uploading}
                                    className="flex-1 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {uploading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Uploading...
                                        </>
                                    ) : (
                                        <>
                                            <Upload size={18} />
                                            Upload
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </DriverLayout>
    );
}

// Document Card Component
const DocumentCard: React.FC<{
    icon: any;
    title: string;
    required: boolean;
    status: string;
    front: DocumentSide;
    back?: DocumentSide;
    expiryDate?: string;
    licenseNumber?: string;
    policyNumber?: string;
    vehicleClass?: string;
    onUpload: (side: string) => void;
}> = ({ icon: Icon, title, required, status, front, back, expiryDate, licenseNumber, policyNumber, vehicleClass, onUpload }) => {
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'verified':
                return (
                    <div className="flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg text-xs font-bold">
                        <CheckCircle size={14} />
                        Verified
                    </div>
                );
            case 'pending':
                return (
                    <div className="flex items-center gap-1 px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-lg text-xs font-bold">
                        <Clock size={14} />
                        Pending
                    </div>
                );
            case 'rejected':
                return (
                    <div className="flex items-center gap-1 px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-lg text-xs font-bold">
                        <XCircle size={14} />
                        Rejected
                    </div>
                );
            case 'expiring_soon':
                return (
                    <div className="flex items-center gap-1 px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded-lg text-xs font-bold">
                        <AlertTriangle size={14} />
                        Expiring Soon
                    </div>
                );
            default:
                return (
                    <div className="flex items-center gap-1 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-xs font-bold">
                        <AlertCircle size={14} />
                        Not Uploaded
                    </div>
                );
        }
    };

    return (
        <div className="bg-white dark:bg-slate-900 shadow-lg rounded-2xl p-6">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                        <Icon size={20} className="text-emerald-700 dark:text-emerald-400" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
                        {required && <p className="text-xs text-red-600 dark:text-red-400">Required</p>}
                    </div>
                </div>
                {getStatusBadge(status)}
            </div>

            {/* Document Details */}
            {expiryDate && (
                <div className="mb-4 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                        <Calendar size={14} />
                        <span>Expires: {new Date(expiryDate).toLocaleDateString()}</span>
                    </div>
                </div>
            )}

            {licenseNumber && (
                <div className="mb-4 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="text-xs text-slate-600 dark:text-slate-400">License No: <strong>{licenseNumber}</strong></p>
                </div>
            )}

            {vehicleClass && (
                <div className="mb-4 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="text-xs text-slate-600 dark:text-slate-400">Vehicle Class: <strong>{vehicleClass}</strong></p>
                </div>
            )}

            {policyNumber && (
                <div className="mb-4 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="text-xs text-slate-600 dark:text-slate-400">Policy No: <strong>{policyNumber}</strong></p>
                </div>
            )}

            {/* Upload Sections */}
            <div className="space-y-3">
                <DocumentSideUpload
                    label="Front"
                    side={front}
                    onUpload={() => onUpload('front')}
                />
                {back && (
                    <DocumentSideUpload
                        label="Back"
                        side={back}
                        onUpload={() => onUpload('back')}
                    />
                )}
            </div>
        </div>
    );
};

// Document Side Upload Component
const DocumentSideUpload: React.FC<{
    label: string;
    side: DocumentSide;
    onUpload: () => void;
}> = ({ label, side, onUpload }) => {
    const getStatusIcon = () => {
        switch (side.status) {
            case 'verified':
                return <CheckCircle size={16} className="text-green-600" />;
            case 'pending':
                return <Clock size={16} className="text-yellow-600" />;
            case 'rejected':
                return <XCircle size={16} className="text-red-600" />;
            default:
                return <Upload size={16} className="text-slate-400" />;
        }
    };

    return (
        <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
            <div className="flex items-center gap-2">
                {getStatusIcon()}
                <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{label}</p>
                    {side.uploaded && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            {side.status === 'verified' ? 'Verified' : side.status === 'pending' ? 'Under Review' : 'Rejected'}
                        </p>
                    )}
                </div>
            </div>
            <button
                onClick={onUpload}
                className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors"
            >
                {side.uploaded ? 'Replace' : 'Upload'}
            </button>
        </div>
    );
};
