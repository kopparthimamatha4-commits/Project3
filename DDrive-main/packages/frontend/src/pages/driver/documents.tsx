import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { Button } from '@/components/ui/Button';
import { FileText, CheckCircle, AlertCircle, Clock, Upload, ChevronRight, X, Camera, Loader2, Eye, Trash2 } from 'lucide-react';
import { ShineButton } from '@/components/ui/ShineButton';

const DOCUMENTS_DATA = [
    { id: 1, name: "Driving License", status: "Valid", expiry: "12 May 2030", lastUpdated: "12 May 2020" },
    { id: 2, name: "Vehicle RC", status: "Valid", expiry: "24 Aug 2028", lastUpdated: "24 Aug 2018" },
    { id: 3, name: "Vehicle Insurance", status: "Expiring Soon", expiry: "15 Jan 2025", lastUpdated: "15 Jan 2024" },
    { id: 4, name: "Aadhaar / ID Proof", status: "Valid", expiry: "Lifetime", lastUpdated: "10 Nov 2023" },
    { id: 5, name: "Pollution Cert (PUC)", status: "Expired", expiry: "10 Nov 2024", lastUpdated: "10 May 2024" },
];

export default function DriverDocuments() {
    const [selectedDoc, setSelectedDoc] = useState<any>(null);
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [isUploading, setIsUploading] = useState(false);

    // Mock Upload Handler
    const handleUpload = () => {
        setIsUploading(true);
        setTimeout(() => {
            setIsUploading(false);
            setIsUploadModalOpen(false);
            if (selectedDoc) setSelectedDoc(null);
            alert("Document uploaded successfully! (Mock)");
        }, 2000);
    };

    // Status Badge Helper
    const StatusBadge = ({ status }: { status: string }) => {
        const styles = {
            Valid: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-500",
            "Expiring Soon": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-500",
            Expired: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-500",
            Pending: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400"
        };
        const icons = {
            Valid: CheckCircle,
            "Expiring Soon": AlertCircle,
            Expired: AlertCircle,
            Pending: Clock
        };

        const ActiveIcon = icons[status as keyof typeof icons] || Clock;

        return (
            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${styles[status as keyof typeof styles]}`}>
                <ActiveIcon size={12} />
                {status}
            </span>
        );
    };

    return (
        <DriverLayout>
            <div className="max-w-3xl mx-auto p-4 lg:p-8 space-y-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Documents</h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
                            Manage your legal documents and compliance.
                        </p>
                    </div>
                    <Button
                        onClick={() => setIsUploadModalOpen(true)}
                        className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold shadow-lg"
                    >
                        <Upload size={16} className="mr-2" /> Upload New
                    </Button>
                </div>

                {/* Documents List */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                    {DOCUMENTS_DATA.map((doc) => (
                        <div
                            key={doc.id}
                            onClick={() => setSelectedDoc(doc)}
                            className="p-5 border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group cursor-pointer flex items-center justify-between"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-white dark:group-hover:bg-slate-700 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{doc.name}</h3>
                                    <p className="text-xs text-slate-500 font-medium mt-0.5">Expires: {doc.expiry}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <StatusBadge status={doc.status} />
                                <ChevronRight size={18} className="text-slate-300" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Compliance Notice */}
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-900/50 flex items-start gap-3">
                    <InfoIcon className="text-blue-600 shrink-0 mt-0.5" size={18} />
                    <div>
                        <p className="text-sm font-bold text-blue-900 dark:text-blue-300">Keep Documents Updated</p>
                        <p className="text-xs text-blue-700 dark:text-blue-400/80 mt-1 leading-relaxed">
                            Expired documents may lead to account suspension. Ensure you upload renewals at least 3 days before expiry.
                        </p>
                    </div>
                </div>

                {/* --- Document Detail Modal --- */}
                {selectedDoc && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 shadow-2xl relative animate-in zoom-in-95">
                            <button
                                onClick={() => setSelectedDoc(null)}
                                className="absolute top-4 right-4 p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>

                            <div className="text-center mb-6">
                                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-500">
                                    <FileText size={32} />
                                </div>
                                <h2 className="text-xl font-black text-slate-900 dark:text-white">{selectedDoc.name}</h2>
                                <div className="flex justify-center mt-2">
                                    <StatusBadge status={selectedDoc.status} />
                                </div>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl space-y-3 mb-6">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500 font-medium">Expiry Date</span>
                                    <span className="text-slate-900 dark:text-white font-bold">{selectedDoc.expiry}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500 font-medium">Last Updated</span>
                                    <span className="text-slate-900 dark:text-white font-bold">{selectedDoc.lastUpdated}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500 font-medium">Document ID</span>
                                    <span className="text-slate-900 dark:text-white font-bold">XXXX-XXXX-8921</span>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <Button className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 h-12 rounded-xl font-bold">
                                    <Eye size={16} className="mr-2" /> View
                                </Button>
                                <ShineButton
                                    text="UPDATE DOCUMENT"
                                    onClick={handleUpload}
                                    className="flex-[1.5] h-12 rounded-xl font-bold tracking-normal"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* --- Upload Modal --- */}
                {isUploadModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl p-6 shadow-2xl relative">
                            <button
                                onClick={() => setIsUploadModalOpen(false)}
                                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                            >
                                <X size={20} />
                            </button>
                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-4">Upload Document</h3>

                            <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors mb-6">
                                <Camera size={40} className="text-slate-400 mb-3" />
                                <p className="text-sm font-bold text-slate-500">Take a Photo</p>
                                <p className="text-xs text-slate-400 mt-1">or browse gallery</p>
                            </div>

                            <ShineButton
                                text={isUploading ? "UPLOADING..." : "SUBMIT FOR REVIEW"}
                                onClick={handleUpload}
                                disabled={isUploading}
                                className="w-full h-12 rounded-xl font-bold tracking-normal"
                                bgColor={isUploading ? "bg-slate-400" : "bg-emerald-600"}
                            />
                        </div>
                    </div>
                )}

            </div>
        </DriverLayout>
    );
}

const InfoIcon = (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
)
