import React, { useState, useEffect } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    FileText, Upload, CheckCircle, XCircle, Clock, AlertTriangle,
    Eye, X, Calendar, Shield, Car, CreditCard, User,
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
                    <div className="flex items-center gap-1 px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded text-xs font-medium">
                        <CheckCircle size={12} />
                        Verified
                    </div>
                );
            case 'pending':
                return (
                    <div className="flex items-center gap-1 px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded text-xs font-medium">
                        <Clock size={12} />
                        Pending
                    </div>
                );
            case 'rejected':
                return (
                    <div className="flex items-center gap-1 px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-500 rounded text-xs font-medium">
                        <XCircle size={12} />
                        Rejected
                    </div>
                );
            case 'expiring_soon':
                return (
                    <div className="flex items-center gap-1 px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded text-xs font-medium">
                        <AlertTriangle size={12} />
                        Expiring Soon
                    </div>
                );
            case 'expired':
                return (
                    <div className="flex items-center gap-1 px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-500 rounded text-xs font-medium">
                        <XCircle size={12} />
                        Expired
                    </div>
                );
            default:
                return (
                    <div className="flex items-center gap-1 px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded text-xs font-medium">
                        <AlertCircle size={12} />
                        Not Uploaded
                    </div>
                );
        }
    };

    if (loading || !documents) {
        return (
            <div className="h-full flex items-center justify-center bg-slate-50 dark:bg-slate-950">
                <div className="text-center">
                    <div className="w-12 h-12 border-3 border-slate-200 dark:border-slate-700 border-t-slate-600 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Loading documents...</p>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Documents & Verification</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Upload and manage your verification documents
                    </p>
                </div>

                <div className="max-w-7xl mx-auto p-5">
                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">

                        {/* Verification Status Section */}
                        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Verification Status</h2>

                            {!documents.canAcceptRides ? (
                                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                    <div className="flex items-start gap-3">
                                        <AlertTriangle size={18} className="text-slate-600 dark:text-slate-400 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                                                Verification Incomplete
                                            </h3>
                                            <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">
                                                Complete document verification to start accepting rides.
                                            </p>
                                            {documents.pendingDocuments.length > 0 && (
                                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                                    <strong>Pending:</strong> {documents.pendingDocuments.join(', ')}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                    <div className="flex items-start gap-3">
                                        <CheckCircle size={18} className="text-slate-700 dark:text-slate-300 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                                                Verification Complete
                                            </h3>
                                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                                All documents verified. You can now accept ride requests.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Expiring Documents Warning */}
                            {documents.expiringDocuments.length > 0 && (
                                <div className="mt-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                    <div className="flex items-start gap-3">
                                        <AlertTriangle size={18} className="text-slate-600 dark:text-slate-400 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                                                Documents Expiring Soon
                                            </h3>
                                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                                {documents.expiringDocuments.join(', ')} will expire within 30 days. Please renew.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Driver Type Section */}
                        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Driver Type</h2>
                            <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                                    <Car size={20} className="text-slate-600 dark:text-slate-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{documents.driverType} Driver</p>
                                    {documents.documents.drivingLicense.authorizedVehicles && (
                                        <p className="text-xs text-slate-600 dark:text-slate-400">
                                            Authorized: {documents.documents.drivingLicense.authorizedVehicles}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Identity Documents Section */}
                        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Identity Documents</h2>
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
                                    getStatusBadge={getStatusBadge}
                                />

                                {/* PAN Card */}
                                <DocumentCard
                                    icon={CreditCard}
                                    title="PAN Card"
                                    required={true}
                                    status={documents.documents.pan.overallStatus}
                                    front={documents.documents.pan.front}
                                    onUpload={(side) => openUploadModal('pan', side, 'PAN Card')}
                                    getStatusBadge={getStatusBadge}
                                />
                            </div>
                        </div>

                        {/* Driving License Section */}
                        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Driving License</h2>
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
                                getStatusBadge={getStatusBadge}
                            />
                        </div>

                        {/* Upload Instructions */}
                        <div>
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Upload Guidelines</h2>
                            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5">
                                    {documents.uploadInstructions.requirements.map((req, index) => (
                                        <li key={index} className="flex items-start gap-2">
                                            <Check size={12} className="flex-shrink-0 mt-0.5" />
                                            <span>{req}</span>
                                        </li>
                                    ))}
                                    <li className="flex items-start gap-2">
                                        <Check size={12} className="flex-shrink-0 mt-0.5" />
                                        <span>Accepted formats: {documents.uploadInstructions.acceptedFormats.join(', ')}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <Check size={12} className="flex-shrink-0 mt-0.5" />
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
                    <div className="bg-white dark:bg-slate-900 rounded-lg max-w-lg w-full p-6 shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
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
                                <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-4">
                                    <img src={uploadPreview} alt="Preview" className="w-full h-64 object-contain rounded-lg" />
                                </div>
                            ) : (
                                <label className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-8 flex flex-col items-center justify-center cursor-pointer hover:border-slate-400 dark:hover:border-slate-600 transition-colors">
                                    <Upload size={40} className="text-slate-400 mb-4" />
                                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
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
                                    className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleUpload}
                                    disabled={!uploadFile || uploading}
                                    className="flex-1 py-2.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                                >
                                    {uploading ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Uploading...
                                        </>
                                    ) : (
                                        <>
                                            <Upload size={16} />
                                            Upload
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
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
    vehicleClass?: string;
    onUpload: (side: string) => void;
    getStatusBadge: (status: string) => React.ReactNode;
}> = ({ icon: Icon, title, required, status, front, back, expiryDate, licenseNumber, vehicleClass, onUpload, getStatusBadge }) => {
    return (
        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                        <Icon size={16} className="text-slate-600 dark:text-slate-400" />
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h3>
                        {required && <p className="text-xs text-slate-500 dark:text-slate-400">Required</p>}
                    </div>
                </div>
                {getStatusBadge(status)}
            </div>

            {/* Document Details */}
            {expiryDate && (
                <div className="mb-3 p-2 bg-white dark:bg-slate-900 rounded text-xs text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                        <Calendar size={12} />
                        <span>Expires: {new Date(expiryDate).toLocaleDateString()}</span>
                    </div>
                </div>
            )}

            {licenseNumber && (
                <div className="mb-3 p-2 bg-white dark:bg-slate-900 rounded text-xs text-slate-600 dark:text-slate-400">
                    License No: <strong>{licenseNumber}</strong>
                </div>
            )}

            {vehicleClass && (
                <div className="mb-3 p-2 bg-white dark:bg-slate-900 rounded text-xs text-slate-600 dark:text-slate-400">
                    Vehicle Class: <strong>{vehicleClass}</strong>
                </div>
            )}

            {/* Upload Sections */}
            <div className="space-y-2">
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
                return <CheckCircle size={14} className="text-slate-600 dark:text-slate-400" />;
            case 'pending':
                return <Clock size={14} className="text-slate-500 dark:text-slate-500" />;
            case 'rejected':
                return <XCircle size={14} className="text-slate-500 dark:text-slate-500" />;
            default:
                return <Upload size={14} className="text-slate-400" />;
        }
    };

    return (
        <div className="flex items-center justify-between p-2 bg-white dark:bg-slate-900 rounded">
            <div className="flex items-center gap-2">
                {getStatusIcon()}
                <div>
                    <p className="text-xs font-medium text-slate-900 dark:text-white">{label}</p>
                    {side.uploaded && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            {side.status === 'verified' ? 'Verified' : side.status === 'pending' ? 'Under Review' : 'Rejected'}
                        </p>
                    )}
                </div>
            </div>
            <button
                onClick={onUpload}
                className="px-3 py-1 rounded bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-xs font-medium transition-colors"
            >
                {side.uploaded ? 'Replace' : 'Upload'}
            </button>
        </div>
    );
};

DriverDocuments.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
