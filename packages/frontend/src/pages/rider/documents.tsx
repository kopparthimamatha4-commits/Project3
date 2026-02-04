
import React, { useState, useRef, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    FileText, CheckCircle, AlertTriangle, XCircle, ChevronRight,
    Upload, Clock, Calendar, Shield, Info, Activity, Building, FileCheck,
    Plus, Trash2, Download, Camera, Filter, Search, ChevronDown, Flag, Loader2
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';

// --- Interfaces ---
interface VerificationEvent {
    id: string;
    title: string;
    date: string;
    status: 'success' | 'pending' | 'warning';
    description: string;
}

interface Document {
    _id?: string;
    type: 'rc' | 'insurance' | 'license' | 'aadhar' | 'other'; // Updated for User/Vehicle documents
    name?: string; // Derived for display
    status: 'pending' | 'verified' | 'rejected';
    expiryDate?: string;
    frontImage: string;
    backImage?: string;
    description?: string;
    issuingAuthority?: string;
    number?: string;
    verificationHistory?: VerificationEvent[];
}

export default function RiderDocuments() {
    const { user } = useAuth();
    const [documents, setDocuments] = useState<Document[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Upload State
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [newDocType, setNewDocType] = useState<string>('rc');

    useEffect(() => {
        if (user) {
            fetchDocuments();
        }
    }, [user]);

    // Use /rider endpoint if exists, else fallback to generic or mock for now
    // Assuming backend might need a new route or we reuse a generic doc route
    // For now, let's try /rider/documents/ if it mirrors driver, or standard user documents
    const fetchDocuments = async () => {
        try {
            setLoading(true);
            // Using a hypothetical endpoint for rider documents. 
            // If this fails, we might need to adjust backend.
            // PROPOSAL: use /driver/documents logic but for 'rider' role if generic, or /user/documents
            const res = await api.get(`/rider/documents/${user?.id}`);
            if (res.success) {
                // Map backend docs to frontend structure if necessary
                const mappedDocs = res.data.map((d: any) => ({
                    ...d,
                    name: getDocName(d.type),
                    expiryDate: d.expiryDate ? new Date(d.expiryDate).toISOString().split('T')[0] : 'N/A'
                }));
                setDocuments(mappedDocs);
            }
        } catch (err) {
            console.error("Failed to load documents", err);
            // Fallback for demo if API not ready
            setDocuments([]);
        } finally {
            setLoading(false);
        }
    };

    const getDocName = (type: string) => {
        switch (type) {
            case 'rc': return 'Vehicle Registration (RC)';
            case 'insurance': return 'Vehicle Insurance';
            case 'license': return 'Driving License';
            case 'aadhar': return 'Aadhar / ID Proof';
            default: return 'Other Document';
        }
    };

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'verified': return { color: 'emerald', icon: CheckCircle, bg: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400', label: 'Verified' };
            case 'rejected': return { color: 'red', icon: XCircle, bg: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400', label: 'Rejected' };
            case 'pending': return { color: 'amber', icon: Clock, bg: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400', label: 'Pending' };
            default: return { color: 'slate', icon: AlertTriangle, bg: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400', label: status };
        }
    };

    // --- Actions ---
    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !user) return;

        const typeToUpload = selectedDoc ? selectedDoc.type : newDocType;

        const formData = new FormData();
        formData.append('document', file);
        formData.append('userId', user.id); // Changed driverId to userId
        formData.append('documentType', typeToUpload);
        formData.append('side', 'front');

        try {
            setUploading(true);
            // Use generic upload or rider specific
            const res = await api.post('/rider/documents/upload', formData);

            if (res.success) {
                await fetchDocuments();
                setIsAddModalOpen(false);
                setSelectedDoc(null);
            }
        } catch (err) {
            console.error("Upload failed", err);
            alert("Upload failed. API might need update.");
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const triggerUpload = (type?: string) => {
        if (type) setNewDocType(type);
        fileInputRef.current?.click();
    };

    if (loading) return <div className="h-full flex items-center justify-center"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
            {/* 1. Header (Sticky) */}
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-20">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">My Documents</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            {documents.length} Records • Vehicle & Personal
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => {
                                setSelectedDoc(null);
                                setIsAddModalOpen(true);
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors"
                        >
                            <Plus size={16} />
                            Add Document
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto p-5 space-y-5">

                {/* 2. Status Card */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                    <div className="flex items-center justify-between relative z-10">
                        <div className="flex gap-4 items-center">
                            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                <Shield size={24} />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Verification Status</h3>
                                <p className="text-xs text-slate-500 max-w-[250px] mt-0.5">
                                    Keep your vehicle and ID documents up to date for seamless services.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Main Card */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden">

                    {/* Section Header */}
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-800 relative z-10">
                        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Uploaded Documents</h2>
                    </div>

                    {/* Documents Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                        {documents.length === 0 && (
                            <div className="col-span-2 text-center py-10 text-slate-400 text-xs">
                                No documents uploaded yet. Add your vehicle RC or Insurance.
                            </div>
                        )}
                        {documents.map((doc) => {
                            const style = getStatusStyle(doc.status);
                            const Icon = style.icon;

                            return (
                                <div
                                    key={doc._id || doc.type}
                                    onClick={() => setSelectedDoc(doc)}
                                    className="group p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700/50 hover:border-blue-200 dark:hover:border-blue-800 transition-all cursor-pointer flex items-center justify-between backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-lg ${style.bg} flex items-center justify-center`}>
                                            <Icon size={20} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{doc.name}</h4>
                                            <p className="text-xs text-slate-500 font-medium mt-0.5">{doc.number || 'No Number'}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${style.bg}`}>{style.label}</span>
                                        <p className="text-[10px] text-slate-400 mt-1">Exp: {doc.expiryDate}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>

            {/* Details Modal */}
            {selectedDoc && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-800 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                        <div className="flex justify-between items-start mb-6 relative z-10">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{selectedDoc.name}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${getStatusStyle(selectedDoc.status).bg}`}>{getStatusStyle(selectedDoc.status).label}</span>
                                </div>
                            </div>
                            <button onClick={() => setSelectedDoc(null)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500">
                                <XCircle size={24} />
                            </button>
                        </div>

                        <div className="mb-6 relative z-10">
                            <img src={selectedDoc.frontImage} alt="Document Preview" className="w-full h-48 object-cover rounded-lg border border-slate-200 dark:border-slate-700" />
                        </div>

                        <div className="grid grid-cols-2 gap-3 relative z-10">
                            <a href={selectedDoc.frontImage} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                                <Download size={16} /> View
                            </a>
                            <button
                                onClick={() => triggerUpload(selectedDoc.type)}
                                disabled={uploading}
                                className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm disabled:opacity-50"
                            >
                                {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                                Update
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-800 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -ml-10 -mt-10 pointer-events-none"></div>

                        <div className="flex justify-between items-center mb-6 relative z-10">
                            <h3 className="text-lg font-bold">Add Document</h3>
                            <button onClick={() => setIsAddModalOpen(false)} className="p-1 hover:bg-slate-100 rounded-full"><XCircle size={20} /></button>
                        </div>
                        <div className="space-y-4 relative z-10">
                            <div>
                                <label className="text-xs font-bold text-slate-900 dark:text-white">Document Type</label>
                                <select
                                    className="w-full mt-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
                                    value={newDocType}
                                    onChange={(e) => setNewDocType(e.target.value)}
                                >
                                    <option value="rc">Vehicle Registration (RC)</option>
                                    <option value="insurance">Vehicle Insurance</option>
                                    <option value="license">Driving License</option>
                                    <option value="aadhar">Aadhar / ID Proof</option>
                                </select>
                            </div>

                            <div
                                onClick={() => triggerUpload(newDocType)}
                                className="h-32 rounded-xl border-dashed border-2 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition-colors"
                            >
                                {uploading ? (
                                    <div className="flex flex-col items-center">
                                        <Loader2 className="animate-spin text-blue-600 mb-2" size={24} />
                                        <span className="text-xs font-bold text-slate-500">Uploading...</span>
                                    </div>
                                ) : (
                                    <>
                                        <Camera className="text-slate-400 mb-2" size={24} />
                                        <span className="text-xs font-bold text-slate-500">tap to upload</span>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Hidden Input */}
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileChange}
                accept="image/*,.pdf"
            />
        </div>
    );
}

RiderDocuments.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
