import React from 'react';
import { FaPhone, FaWhatsapp, FaTimes } from 'react-icons/fa';

interface CallChoiceModalProps {
    isOpen: boolean;
    onClose: () => void;
    phoneNumber: string;
}

export const CallChoiceModal: React.FC<CallChoiceModalProps> = ({ isOpen, onClose, phoneNumber }) => {
    if (!isOpen) return null;

    const handleDirectCall = () => {
        window.open(`tel:${phoneNumber}`, '_self');
        onClose();
    };

    const handleWhatsApp = () => {
        // Remove spaces and special chars for WA link
        const cleanNumber = phoneNumber.replace(/[^0-9]/g, '');
        window.open(`https://wa.me/${cleanNumber}`, '_blank');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-xs bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden transform animate-in zoom-in-95 duration-200">
                <div className="p-4 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
                    <h3 className="font-bold text-slate-900 dark:text-white">Contact Driver</h3>
                    <button onClick={onClose} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                        <FaTimes className="text-slate-400" />
                    </button>
                </div>

                <div className="p-4 flex flex-col gap-3">
                    <button
                        onClick={handleDirectCall}
                        className="flex items-center gap-4 w-full p-4 rounded-xl bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-700/50 transition-all border border-slate-100 dark:border-slate-700 group"
                    >
                        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                            <FaPhone size={18} />
                        </div>
                        <div className="flex-1 text-left">
                            <div className="font-bold text-slate-900 dark:text-white">Direct Call</div>
                            <div className="text-xs text-slate-500">Carrier rates apply</div>
                        </div>
                    </button>

                    <button
                        onClick={handleWhatsApp}
                        className="flex items-center gap-4 w-full p-4 rounded-xl bg-slate-50 hover:bg-green-50 dark:bg-slate-800 dark:hover:bg-slate-700/50 transition-all border border-slate-100 dark:border-slate-700 group"
                    >
                        <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform">
                            <FaWhatsapp size={20} />
                        </div>
                        <div className="flex-1 text-left">
                            <div className="font-bold text-slate-900 dark:text-white">WhatsApp</div>
                            <div className="text-xs text-slate-500">Free via internet</div>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};
