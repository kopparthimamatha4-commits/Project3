import React, { useState, useRef } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    FileText, CheckCircle, AlertTriangle, XCircle, ChevronRight,
    Upload, Clock, Calendar, Shield, Info, Activity, Building, FileCheck,
    Plus, Trash2, Download, Camera, Check
} from 'lucide-react';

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
        <DriverLayout>
            <div className="min-h-screen bg-slate-50/50 dark:bg-black pb-20">
                {/* Header */}
                <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 pt-8 pb-8 px-6 sticky top-0 z-10 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80">
                    <div className="max-w-4xl mx-auto flex items-end justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Documents</h1>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-2">
                                {documents.length} records found • Manage your compliance
                            </p>
                        </div>
                        <button
                            onClick={() => setIsAddModalOpen(true)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-2xl shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
                        >
                            <Plus size={24} />
                        </button>
                    </div>
                </div>

                {/* Documents Grid */}
                <div className="max-w-4xl mx-auto px-6 py-8">
                    <div className="grid gap-4">
                        {documents.map((doc) => {
                            const style = getStatusStyle(doc.status);
                            const Icon = style.icon;

                            return (
                                <div
                                    key={doc.id}
                                    onClick={() => setSelectedDoc(doc)}
                                    className="group bg-white dark:bg-slate-900 rounded-[24px] p-5 border border-slate-100 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-800 hover:shadow-lg hover:shadow-emerald-900/5 transition-all duration-300 cursor-pointer"
                                >
                                    <div className="flex items-start gap-5">
                                        <div className={`mt-1 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${style.bg} ${style.text}`}>
                                            <Icon size={22} strokeWidth={2.5} />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start mb-1">
                                                <div>
                                                    <h3 className="text-base font-bold text-slate-900 dark:text-white truncate">{doc.name}</h3>
                                                    <p className="text-xs text-slate-500 font-medium mt-0.5">{doc.docNumber}</p>
                                                </div>
                                                <div className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${style.bg} ${style.text} ${style.border}`}>
                                                    {doc.status}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4 mt-4">
                                                <div className="flex items-center gap-2">
                                                    <Building size={14} className="text-slate-400" />
                                                    <div className="text-xs truncate">
                                                        <span className="text-slate-400 block text-[9px] font-bold uppercase tracking-wide">Issued By</span>
                                                        <span className="text-slate-700 dark:text-slate-300 font-medium">{doc.issuingAuthority}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Calendar size={14} className="text-slate-400" />
                                                    <div className="text-xs truncate">
                                                        <span className="text-slate-400 block text-[9px] font-bold uppercase tracking-wide">Valid Till</span>
                                                        <span className="text-slate-700 dark:text-slate-300 font-medium">{doc.expiryDate}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="self-center h-8 w-8 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-300 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                                            <ChevronRight size={18} />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Enhanced Modal */}
                {selectedDoc && (
                    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                        <div className="bg-white dark:bg-slate-950 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[32px] shadow-2xl scroller-none">
                            {/* Modal Header */}
                            <div className="sticky top-0 z-10 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${getStatusStyle(selectedDoc.status).bg} ${getStatusStyle(selectedDoc.status).text}`}>
                                        <FileText size={24} />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{selectedDoc.name}</h2>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className={`h-2 w-2 rounded-full ${selectedDoc.status === 'Valid' ? 'bg-emerald-500' : selectedDoc.status === 'Expiring Soon' ? 'bg-amber-500' : 'bg-red-500'}`}></span>
                                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{selectedDoc.status}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={handleDelete}
                                        className="h-10 w-10 rounded-full bg-red-50 dark:bg-red-900/20 text-red-500 flex items-center justify-center hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                    <button
                                        onClick={() => setSelectedDoc(null)}
                                        className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        <ChevronRight className="rotate-90" size={24} />
                                    </button>
                                </div>
                            </div>

                            {/* Modal Content */}
                            <div className="p-6 space-y-8">

                                {/* 1. Metadata & Verification Section */}
                                <section>
                                    <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Info size={14} className="text-emerald-500" /> Document Details
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Issuing Authority</span>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">{selectedDoc.issuingAuthority}</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Document Number</span>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">{selectedDoc.docNumber}</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Issue Date</span>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">{selectedDoc.issueDate}</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Description</span>
                                            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{selectedDoc.description}</p>
                                        </div>
                                    </div>
                                </section>

                                {/* 2. Compliance Status */}
                                <section className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/20">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-emerald-100 dark:bg-emerald-900/40 p-2 rounded-xl text-emerald-600 dark:text-emerald-400">
                                            <FileCheck size={24} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-emerald-900 dark:text-emerald-100">Regulatory Compliance Verified</h4>
                                            <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-1 leading-relaxed">
                                                This document meets all current mandates by {selectedDoc.issuingAuthority}. It is valid for use on the D-Drive platform.
                                            </p>
                                        </div>
                                    </div>
                                </section>

                                {/* 3. Activity History */}
                                <section>
                                    <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                                        <Activity size={14} className="text-emerald-500" /> Verification History
                                    </h3>
                                    <div className="relative pl-2 ml-2 border-l-2 border-slate-100 dark:border-slate-800 space-y-8">
                                        {selectedDoc.verificationHistory.map((event, idx) => (
                                            <div key={event.id} className="relative pl-6">
                                                <div className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-white dark:border-slate-950 ${event.status === 'success' ? 'bg-emerald-500' : event.status === 'warning' ? 'bg-amber-500' : 'bg-slate-300'
                                                    }`}></div>

                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                                                    <span className="text-sm font-bold text-slate-900 dark:text-white">{event.title}</span>
                                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{event.date}</span>
                                                </div>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{event.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* Action Buttons */}
                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    <button
                                        onClick={handleDownload}
                                        className="flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        <Download size={18} /> Download
                                    </button>
                                    <button
                                        onClick={handleUpdateClick}
                                        className="flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-700 active:scale-[0.98] transition-all"
                                    >
                                        <Upload size={18} /> Update File
                                    </button>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        className="hidden"
                                        onChange={handleFileChange}
                                        accept="image/*,.pdf"
                                    />
                                </div>

                            </div>
                        </div>
                    </div>
                )}

                {/* Smart Add Document Modal */}
                {isAddModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
                        <div className="bg-white dark:bg-slate-950 w-full max-w-md rounded-[32px] p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Add Document</h2>
                            <p className="text-xs text-slate-500 mb-6">Upload a clear photo for auto-verification</p>

                            <form onSubmit={handleAddDocument} className="space-y-4">
                                {/* File Upload Area - Simulates "Scanning" */}
                                <div className="relative group">
                                    <input
                                        type="file"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                // SIMULATE "SMART SCANNING" / AUTO-FILL
                                                // In a real app, this would be an API call
                                                const mockScannedData = {
                                                    name: 'New Insurance Policy',
                                                    docNumber: 'POL-AUTO-' + Math.floor(Math.random() * 10000),
                                                    issuingAuthority: 'Digit Insurance',
                                                    expiryDate: '2025-12-31'
                                                };

                                                const btn = document.getElementById('scan-btn-text');
                                                if (btn) btn.innerText = "Scanning...";

                                                setTimeout(() => {
                                                    if (btn) btn.innerText = "File Scanned Successfully";

                                                    // Allow simple DOM manipulation for this mock to fill visually
                                                    (document.getElementById('new-doc-name') as HTMLInputElement).value = mockScannedData.name;
                                                    (document.getElementById('new-doc-number') as HTMLInputElement).value = mockScannedData.docNumber;
                                                }, 800);
                                            }
                                        }}
                                        accept="image/*,.pdf"
                                    />
                                    <div className="w-full h-32 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center gap-2 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/10 group-hover:border-emerald-500 transition-all">
                                        <div className="h-10 w-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600">
                                            <Camera size={20} />
                                        </div>
                                        <p id="scan-btn-text" className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tap to Scan & Auto-fill</p>
                                    </div>
                                </div>

                                <div className="space-y-3 pt-2">
                                    <div>
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Document Type</label>
                                        <input id="new-doc-name" type="text" className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white font-bold text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all" placeholder="e.g. Insurance" required />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Document Number</label>
                                        <input id="new-doc-number" type="text" className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white font-bold text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all" placeholder="Auto-filled after scan" />
                                    </div>
                                </div>

                                <div className="flex gap-2 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setIsAddModalOpen(false)}
                                        className="flex-1 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-700 active:scale-95 transition-all"
                                    >
                                        Save Document
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

            </div>
        </DriverLayout>
    );
}

DriverDocuments.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
