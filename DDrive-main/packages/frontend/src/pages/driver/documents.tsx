import React, { useState, useRef } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    FileText, CheckCircle, AlertTriangle, XCircle, ChevronRight,
    Upload, Clock, Calendar, Shield, Info, Activity, Building, FileCheck,
    Plus, Trash2, Download, Camera
} from 'lucide-react';
import { PageContainer } from '@/components/shared/PageContainer';
import { FadeIn } from '@/components/shared/FadeIn';

// --- Types ---
interface VerificationEvent {
    id: string;
    title: string;
    date: string;
    status: 'success' | 'pending' | 'warning';
    description: string;
}

interface Document {
    id: string;
    name: string;
    status: 'Valid' | 'Expiring Soon' | 'Expired' | 'Pending';
    expiryDate: string;
    lastUpdated: string;
    description: string;
    // New Fields
    issuingAuthority: string;
    issueDate: string;
    docNumber: string;
    verificationHistory: VerificationEvent[];
}

// --- Comprehensive Mock Data ---
const DOCUMENTS_DATA_INITIAL: Document[] = [
    {
        id: '1',
        name: 'Driving License',
        status: 'Valid',
        expiryDate: '2028-10-15',
        lastUpdated: '2023-10-15',
        description: 'Commercial Driving License (LMV/HMV)',
        issuingAuthority: 'RTO Hyderabad (TS-09)',
        issueDate: '2018-10-15',
        docNumber: 'TS09 20180012345',
        verificationHistory: [
            { id: 'v1', title: 'Annual Trust Verification', date: '2023-10-15', status: 'success', description: 'Automated database check passed.' },
            { id: 'v2', title: 'Document Uploaded', date: '2018-10-20', status: 'success', description: 'Initial submission.' }
        ]
    },
    {
        id: '2',
        name: 'Vehicle Registration (RC)',
        status: 'Valid',
        expiryDate: '2026-03-20',
        lastUpdated: '2021-03-20',
        description: 'Registration Certificate for Sedan',
        issuingAuthority: 'Transport Dept, Telangana',
        issueDate: '2016-03-20',
        docNumber: 'TS09 EA 4567',
        verificationHistory: [
            { id: 'v1', title: 'Ownership Verified', date: '2021-03-21', status: 'success', description: 'Owner name match confirmed.' }
        ]
    },
    {
        id: '3',
        name: 'Vehicle Insurance',
        status: 'Expiring Soon',
        expiryDate: '2024-01-15',
        lastUpdated: '2023-01-15',
        description: 'Comprehensive Policy Coverage',
        issuingAuthority: 'HDFC ERGO General Insurance',
        issueDate: '2023-01-15',
        docNumber: 'POL-99887766',
        verificationHistory: [
            { id: 'v1', title: 'Policy Renewal Alert', date: '2023-12-15', status: 'warning', description: 'Policy expires in 30 days.' },
            { id: 'v2', title: 'Policy Active', date: '2023-01-16', status: 'success', description: 'Premium payment verified.' }
        ]
    },
    {
        id: '4',
        name: 'Aadhaar Card',
        status: 'Valid',
        expiryDate: 'Lifetime',
        lastUpdated: '2020-01-01',
        description: 'Identity & Address Proof',
        issuingAuthority: 'UIDAI, Govt of India',
        issueDate: '2012-05-12',
        docNumber: 'XXXX-XXXX-1234',
        verificationHistory: [
            { id: 'v1', title: 'KYC Verified', date: '2020-01-02', status: 'success', description: 'Biometric authentication successful.' }
        ]
    },
    {
        id: '5',
        name: 'PAN Card',
        status: 'Valid',
        expiryDate: 'Lifetime',
        lastUpdated: '2020-01-01',
        description: 'Tax Identity Proof',
        issuingAuthority: 'Income Tax Dept, India',
        issueDate: '2015-08-22',
        docNumber: 'ABCDE1234F',
        verificationHistory: [
            { id: 'v1', title: 'Tax Profile Check', date: '2023-04-01', status: 'success', description: 'Linked with bank account.' }
        ]
    },
    {
        id: '6',
        name: 'Pollution Certificate (PUC)',
        status: 'Expired',
        expiryDate: '2023-11-01',
        lastUpdated: '2023-05-01',
        description: 'Emission Test Report',
        issuingAuthority: 'Telangana Pollution Control Board',
        issueDate: '2023-05-01',
        docNumber: 'PUC-2023-HYD-009',
        verificationHistory: [
            { id: 'v1', title: 'Expiry Detected', date: '2023-11-02', status: 'warning', description: 'Document is no longer valid.' },
            { id: 'v2', title: 'Test Passed', date: '2023-05-01', status: 'success', description: 'Emission levels within norms.' }
        ]
    },
    {
        id: '7',
        name: 'Driver Photo',
        status: 'Valid',
        expiryDate: '2025-01-01',
        lastUpdated: '2024-01-01',
        description: 'Profile Display Picture',
        issuingAuthority: 'D-Drive Platform',
        issueDate: '2024-01-01',
        docNumber: 'IMG-PROFILE-001',
        verificationHistory: [
            { id: 'v1', title: 'Face Match Check', date: '2024-01-01', status: 'success', description: 'AI verification against ID proof.' }
        ]
    },
    {
        id: '8',
        name: 'Fitness Certificate',
        status: 'Valid',
        expiryDate: '2025-06-30',
        lastUpdated: '2023-06-30',
        description: 'Vehicle Mechanical Fitness',
        issuingAuthority: 'RTO Transport Dept',
        issueDate: '2023-06-30',
        docNumber: 'FC-TS09-8822',
        verificationHistory: [
            { id: 'v1', title: 'Inspection Cleared', date: '2023-06-30', status: 'success', description: 'Brakes, lights, and engine inspected.' }
        ]
    },
    {
        id: '9',
        name: 'Permit Certificate',
        status: 'Pending',
        expiryDate: '2024-12-31',
        lastUpdated: '2023-12-30',
        description: 'All India Tourist Permit Authorization',
        issuingAuthority: 'Ministry of Road Transport',
        issueDate: '2023-12-25',
        docNumber: 'AITP-23-4455',
        verificationHistory: [
            { id: 'v1', title: 'Under Review', date: '2023-12-30', status: 'pending', description: 'Waiting for manual approval.' }
        ]
    },
    {
        id: '10',
        name: 'Bank Passbook',
        status: 'Valid',
        expiryDate: 'N/A',
        lastUpdated: '2023-02-15',
        description: 'Account Ownership Proof',
        issuingAuthority: 'HDFC Bank, Gachibowli Branch',
        issueDate: '2020-02-15',
        docNumber: 'AC-XXXXXXXX9988',
        verificationHistory: [
            { id: 'v1', title: 'Penny Drop Test', date: '2023-02-16', status: 'success', description: 'Account active and verified.' }
        ]
    }
];

export default function DriverDocuments() {
    const [documents, setDocuments] = useState<Document[]>(DOCUMENTS_DATA_INITIAL);
    const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // --- Actions ---

    const handleDelete = () => {
        if (!selectedDoc) return;
        const confirmDelete = window.confirm(`Are you sure you want to delete ${selectedDoc.name}?`);
        if (confirmDelete) {
            setDocuments(prev => prev.filter(d => d.id !== selectedDoc.id));
            setSelectedDoc(null);
        }
    };

    const handleDownload = () => {
        if (!selectedDoc) return;
        // Simulate download
        const link = document.createElement('a');
        link.href = '#'; // In a real app, this would be selectedDoc.fileUrl
        link.download = `${selectedDoc.name.replace(/\s+/g, '_')}.pdf`;
        document.body.appendChild(link);
        // link.click(); // Commented out to prevent actual navigation/error in this mock env
        alert(`Downloading ${selectedDoc.name}...`);
        document.body.removeChild(link);
    };

    const handleUpdateClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0] && selectedDoc) {
            const file = e.target.files[0];
            // Simulate update
            setDocuments(prev => prev.map(d => d.id === selectedDoc.id ? {
                ...d,
                lastUpdated: new Date().toISOString().split('T')[0],
                status: 'Pending', // Set to pending on update
                verificationHistory: [
                    {
                        id: `v-new-${Date.now()}`,
                        title: 'Document Updated',
                        date: new Date().toISOString().split('T')[0],
                        status: 'success',
                        description: `Updated with file: ${file.name}`
                    },
                    ...d.verificationHistory
                ]
            } : d));
            alert(`Updated ${selectedDoc.name} with ${file.name}`);
        }
    };

    const handleAddDocument = (e: React.FormEvent) => {
        e.preventDefault();

        // Grab values from our "Auto-filled" inputs
        const nameInput = document.getElementById('new-doc-name') as HTMLInputElement;
        const numberInput = document.getElementById('new-doc-number') as HTMLInputElement;

        const newDoc: Document = {
            id: `new-${Date.now()}`,
            name: nameInput?.value || 'New Document',
            status: 'Pending',
            expiryDate: '2025-12-31',
            lastUpdated: new Date().toISOString().split('T')[0],
            description: 'Uploaded via Smart Scan',
            issuingAuthority: 'Auto-detected',
            issueDate: new Date().toISOString().split('T')[0],
            docNumber: numberInput?.value || 'PENDING-SCAN',
            verificationHistory: [
                { id: `v-init-${Date.now()}`, title: 'Smart Scan Complete', date: new Date().toISOString().split('T')[0], status: 'success', description: 'Metadata extracted from image.' }
            ]
        };
        setDocuments([newDoc, ...documents]);
        setIsAddModalOpen(false);
    };


    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Valid':
                return {
                    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
                    text: 'text-emerald-600 dark:text-emerald-400',
                    border: 'border-emerald-100 dark:border-emerald-900/50',
                    icon: CheckCircle
                };
            case 'Expiring Soon':
                return {
                    bg: 'bg-amber-50 dark:bg-amber-900/20',
                    text: 'text-amber-600 dark:text-amber-400',
                    border: 'border-amber-100 dark:border-amber-900/50',
                    icon: Clock
                };
            case 'Expired':
                return {
                    bg: 'bg-red-50 dark:bg-red-900/20',
                    text: 'text-red-600 dark:text-red-400',
                    border: 'border-red-100 dark:border-red-900/50',
                    icon: XCircle
                };
            case 'Pending':
                return {
                    bg: 'bg-indigo-50 dark:bg-indigo-900/20',
                    text: 'text-indigo-600 dark:text-indigo-400',
                    border: 'border-indigo-100 dark:border-indigo-900/50',
                    icon: Activity
                };
            default:
                return {
                    bg: 'bg-slate-50 dark:bg-slate-800',
                    text: 'text-slate-500 dark:text-slate-400',
                    border: 'border-slate-100 dark:border-slate-800',
                    icon: AlertTriangle
                };
        }
    };

    return (
        <PageContainer>
            {/* Header */}
            <FadeIn delay={0}>
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Documents</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            {documents.length} records • Manage compliance
                        </p>
                    </div>
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold flex items-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
                    >
                        <Plus size={16} />
                        <span className="hidden sm:inline">Add Document</span>
                    </button>
                </div>
            </FadeIn>

            {/* Documents List */}
            <FadeIn delay={100}>
                <div className="grid gap-3">
                    {documents.map((doc) => {
                        const style = getStatusStyle(doc.status);
                        const Icon = style.icon;

                        return (
                            <div
                                key={doc.id}
                                onClick={() => setSelectedDoc(doc)}
                                className="group bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-800 hover:shadow-md transition-all duration-300 cursor-pointer"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${style.bg} ${style.text}`}>
                                        <Icon size={20} strokeWidth={2} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">{doc.name}</h3>
                                                <p className="text-xs text-slate-500 font-medium mt-0.5">{doc.docNumber}</p>
                                            </div>
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${style.bg} ${style.text}`}>
                                                {doc.status}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="text-slate-300 group-hover:text-emerald-500 transition-colors">
                                        <ChevronRight size={16} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </FadeIn>

            {/* Document Details Modal */}
            {selectedDoc && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-950 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl animate-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="sticky top-0 z-10 bg-white/95 dark:bg-slate-950/95 backdrop-blur px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{selectedDoc.name}</h2>
                            <button
                                onClick={() => setSelectedDoc(null)}
                                className="p-2 -mr-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                            >
                                <ChevronRight className="rotate-90" size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Status Card */}
                            <div className={`p-4 rounded-xl border ${getStatusStyle(selectedDoc.status).bg} ${getStatusStyle(selectedDoc.status).border}`}>
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg bg-white/50 dark:bg-black/20 ${getStatusStyle(selectedDoc.status).text}`}>
                                        {React.createElement(getStatusStyle(selectedDoc.status).icon, { size: 20 })}
                                    </div>
                                    <div>
                                        <p className={`text-sm font-bold ${getStatusStyle(selectedDoc.status).text}`}>
                                            {selectedDoc.status}
                                        </p>
                                        <p className="text-xs text-slate-600 dark:text-slate-400">
                                            Expires: {selectedDoc.expiryDate}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Doc Number</p>
                                    <p className="text-xs font-semibold text-slate-900 dark:text-white break-all">
                                        {selectedDoc.docNumber}
                                    </p>
                                </div>
                                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Issued By</p>
                                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                                        {selectedDoc.issuingAuthority}
                                    </p>
                                </div>
                            </div>

                            {/* History */}
                            <div>
                                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-3">Verification History</h3>
                                <div className="space-y-3 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100 dark:before:bg-slate-800">
                                    {selectedDoc.verificationHistory.map((history) => (
                                        <div key={history.id} className="relative pl-6">
                                            <span className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-white dark:border-slate-950 ${history.status === 'success' ? 'bg-emerald-500' :
                                                    history.status === 'warning' ? 'bg-amber-500' : 'bg-slate-300'
                                                }`} />
                                            <p className="text-xs font-bold text-slate-900 dark:text-white">{history.title}</p>
                                            <p className="text-[10px] text-slate-500">{history.date}</p>
                                            <p className="text-xs text-slate-500 mt-0.5">{history.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 pt-2">
                                <button onClick={handleDownload} className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold transition-colors">
                                    Download
                                </button>
                                <button onClick={handleUpdateClick} className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold transition-colors">
                                    Update
                                </button>
                                <InputFile />
                            </div>

                            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                                <button onClick={handleDelete} className="w-full text-red-500 hover:text-red-600 text-xs font-semibold py-2">
                                    Delete Document
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Simple Add Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-950 w-full max-w-sm rounded-xl p-6 shadow-xl animate-in zoom-in-95 duration-200">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Add Document</h2>
                        <p className="text-xs text-slate-500 mb-4">Start by scanning your document</p>

                        <form onSubmit={handleAddDocument} className="space-y-4">
                            <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl max-h-32 h-32 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 hover:border-emerald-500 hover:bg-emerald-50/50 transition-colors cursor-pointer group relative">
                                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" id="file-upload" />
                                <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                                    <Camera size={20} />
                                </div>
                                <p className="text-xs font-bold text-slate-400 mt-2">Tap to Scan</p>
                            </div>

                            <div className="space-y-3">
                                <div>
                                    <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Type</label>
                                    <input id="new-doc-name" className="w-full mt-1 p-2 rounded-lg bg-slate-50 border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" placeholder="e.g. Insurance" required />
                                </div>
                                <div>
                                    <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Number</label>
                                    <input id="new-doc-number" className="w-full mt-1 p-2 rounded-lg bg-slate-50 border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" placeholder="e.g. AB123456" />
                                </div>
                            </div>

                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm font-semibold">Cancel</button>
                                <button type="submit" className="flex-1 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </PageContainer>
    );

    function InputFile() {
        return <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} accept="image/*,.pdf" />;
    }
}

DriverDocuments.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
