import React, { useState } from 'react';
import { User, Info, CreditCard, ChevronDown } from 'lucide-react';

interface DriverOption {
    id: string;
    name: string;
    eta: string;
    price: number;
    capacity: number;
    image: string; // Emoji for now
    desc: string;
}

interface DriverSelectionProps {
    onConfirm: (driverId: string) => void;
    onBack: () => void;
}

const drivers: DriverOption[] = [
    { id: 'std', name: 'D-Drive Standard', eta: '4 min', price: 15.50, capacity: 4, image: '🚗', desc: 'Affordable, everyday rides' },
    { id: 'prm', name: 'D-Drive Premium', eta: '6 min', price: 22.00, capacity: 4, image: '🚙', desc: 'High-end cars with top-rated drivers' },
    { id: 'xl', name: 'D-Drive XL', eta: '8 min', price: 28.50, capacity: 6, image: '🚐', desc: 'Extra space for groups or luggage' },
];

export const DriverSelection: React.FC<DriverSelectionProps> = ({ onConfirm, onBack }) => {
    const [selected, setSelected] = useState(drivers[0].id);

    return (
        <div className="bg-white rounded-t-xl shadow-up-lg flex flex-col max-h-[80vh]">
            {/* Handle Bar */}
            <div className="w-full flex justify-center pt-3 pb-1">
                <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
            </div>

            <div className="p-4">
                <h3 className="text-center font-semibold text-slate-900 mb-4">Choose a Driver</h3>

                <div className="space-y-2 mb-4 overflow-y-auto max-h-[40vh]">
                    {drivers.map((driver) => (
                        <div
                            key={driver.id}
                            onClick={() => setSelected(driver.id)}
                            className={`
                                flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all
                                ${selected === driver.id
                                    ? 'border-blue-600 bg-blue-50'
                                    : 'border-transparent hover:bg-slate-50'}
                            `}
                        >
                            <div className="flex items-center gap-4">
                                <div className="text-4xl">{driver.image}</div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-bold text-slate-900">{driver.name}</h4>
                                        <div className="flex items-center gap-0.5 text-xs text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                                            <User size={10} /> {driver.capacity}
                                        </div>
                                    </div>
                                    <p className="text-xs text-slate-500">{driver.eta} away • {driver.desc}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-slate-900">${driver.price.toFixed(2)}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Payment & Confirm */}
                <div className="border-t border-slate-100 pt-4 space-y-4">
                    <div className="flex items-center justify-between px-2 cursor-pointer hover:bg-slate-50 p-2 rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center">
                                <CreditCard size={16} />
                            </div>
                            <span className="font-medium text-sm">Personal •••• 4242</span>
                        </div>
                        <ChevronDown size={16} className="text-slate-400" />
                    </div>

                    <button
                        onClick={() => onConfirm(selected)}
                        className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                    >
                        Confirm {drivers.find(d => d.id === selected)?.name}
                    </button>
                </div>
            </div>
        </div>
    );
};
