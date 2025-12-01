import React, { useState } from 'react';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';

interface RideRequestFormProps {
    onRequestRide: (pickup: string, dropoff: string) => void;
}

export const RideRequestForm: React.FC<RideRequestFormProps> = ({ onRequestRide }) => {
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (pickup && dropoff) {
            onRequestRide(pickup, dropoff);
        }
    };

    return (
        <div className="bg-white p-5 rounded-xl shadow-brand w-full max-w-[400px] border border-gray-100">
            <h2 className="text-lg font-bold mb-4 text-deep-blue">Where to?</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                    {/* Connecting Line */}
                    <div className="absolute left-[1.15rem] top-10 bottom-10 w-0.5 bg-gray-200"></div>

                    {/* Pickup Input */}
                    <div className="group relative mb-3">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-teal-green border-2 border-white ring-1 ring-gray-200 z-10"></div>
                        <input
                            type="text"
                            placeholder="Pickup location"
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-lg text-sm font-medium text-dark-gray focus:ring-2 focus:ring-deep-blue/10 focus:bg-white transition-all placeholder:text-gray-400 outline-none"
                            value={pickup}
                            onChange={(e) => setPickup(e.target.value)}
                            required
                        />
                    </div>

                    {/* Dropoff Input */}
                    <div className="group relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 bg-deep-blue border-2 border-white ring-1 ring-gray-200 z-10"></div>
                        <input
                            type="text"
                            placeholder="Dropoff location"
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-lg text-sm font-medium text-dark-gray focus:ring-2 focus:ring-deep-blue/10 focus:bg-white transition-all placeholder:text-gray-400 outline-none"
                            value={dropoff}
                            onChange={(e) => setDropoff(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <Button
                    type="submit"
                    className="w-full py-3.5 text-base font-semibold shadow-md hover:shadow-lg transform active:scale-[0.98] transition-all"
                    disabled={!pickup || !dropoff}
                >
                    Find Driver
                </Button>
            </form>
        </div>
    );
};
