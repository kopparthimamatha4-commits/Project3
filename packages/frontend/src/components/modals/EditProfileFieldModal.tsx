
import React, { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface EditProfileFieldModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (value: string) => void;
    fieldLabel: string;
    initialValue: string;
    type?: 'text' | 'email' | 'tel' | 'number';
}

export const EditProfileFieldModal: React.FC<EditProfileFieldModalProps> = ({
    isOpen,
    onClose,
    onSave,
    fieldLabel,
    initialValue,
    type = 'text'
}) => {
    const [value, setValue] = useState(initialValue);

    useEffect(() => {
        if (isOpen) setValue(initialValue);
    }, [isOpen, initialValue]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(value);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Edit ${fieldLabel}`} size="sm">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        {fieldLabel}
                    </label>
                    <Input
                        type={type}
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        autoFocus
                        className="w-full"
                    />
                </div>

                <div className="flex justify-end gap-3">
                    <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
                    <Button type="submit" disabled={value === initialValue} className="bg-primary-600 hover:bg-primary-700 text-white">Save Changes</Button>
                </div>
            </form>
        </Modal>
    );
};
