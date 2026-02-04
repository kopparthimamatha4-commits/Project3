
import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';

interface AddVehicleModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (vehicle: { type: string; model: string; number: string; color: string }) => void;
}

export const AddVehicleModal: React.FC<AddVehicleModalProps> = ({ isOpen, onClose, onAdd }) => {
    const [type, setType] = useState('Sedan');
    const [model, setModel] = useState('');
    const [number, setNumber] = useState('');
    const [color, setColor] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAdd({ type, model, number, color });
        onClose();
        // Reset form
        setModel('');
        setNumber('');
        setColor('');
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Add New Vehicle" size="sm">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Vehicle Type</label>
                    <Select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        options={[
                            { value: 'Sedan', label: 'Sedan' },
                            { value: 'SUV', label: 'SUV' },
                            { value: 'Hatchback', label: 'Hatchback' },
                            { value: 'Bike', label: 'Bike' },
                            { value: 'Auto', label: 'Auto' }
                        ]}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Model Name</label>
                    <Input
                        placeholder="e.g. Honda City"
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Vehicle Number</label>
                    <Input
                        placeholder="e.g. KA01 AB 1234"
                        value={number}
                        onChange={(e) => setNumber(e.target.value.toUpperCase())}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Color</label>
                    <Input
                        placeholder="e.g. White"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        required
                    />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                    <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
                    <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">Add Vehicle</Button>
                </div>
            </form>
        </Modal>
    );
};
