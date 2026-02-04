
import React from 'react';
import { Modal } from '@/components/ui/Modal';
import { AlertTriangle } from 'lucide-react';

interface ConfirmDeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    description?: string;
    itemName?: string;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    title = "Delete Item?",
    description,
    itemName
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            variant="confirm"
            title={
                <div className="flex items-center gap-3 text-red-600">
                    <AlertTriangle size={24} />
                    <span className="text-lg font-bold">{title}</span>
                </div>
            }
            confirmLabel="Delete"
            cancelLabel="Cancel"
            onConfirm={onConfirm}
            size="sm"
        >
            <div className="text-slate-600 dark:text-slate-300">
                {description ? (
                    <p>{description}</p>
                ) : (
                    <p>
                        Are you sure you want to delete {itemName ? <span className="font-bold text-slate-900 dark:text-white">"{itemName}"</span> : "this item"}?
                        This action cannot be undone.
                    </p>
                )}
            </div>
        </Modal>
    );
};
