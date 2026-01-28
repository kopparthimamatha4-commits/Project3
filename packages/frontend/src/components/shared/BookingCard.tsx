import React from 'react';
import { MapPin, Navigation, Clock } from 'lucide-react';

export interface BookingDetails {
    pickup: string;
    dropoff: string;
    status: 'pending' | 'confirmed' | 'ongoing' | 'completed' | 'cancelled';
    date?: string;
    price?: number;
}

interface BookingCardProps {
    booking: BookingDetails;
    onClick?: () => void;
    className?: string;
}

export const BookingCard: React.FC<BookingCardProps> = ({ booking, onClick, className = '' }) => {
    return (
        <div
            onClick={onClick}
            className={`bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer ${className}`}
        >
            <div className="flex justify-between items-start mb-4">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase
                    ${booking.status === 'confirmed' ? 'bg-blue-50 text-blue-600' :
                        booking.status === 'completed' ? 'bg-emerald-50 text-emerald-600' :
                            booking.status === 'ongoing' ? 'bg-amber-50 text-amber-600' :
                                'bg-slate-100 text-slate-500'}
                `}>
                    {booking.status}
                </span>
                {booking.price && <span className="font-bold text-slate-900">₹{booking.price}</span>}
            </div>

            <div className="relative pl-4 space-y-6">
                {/* Timeline Line */}
                <div className="absolute top-2 left-1.5 bottom-2 w-0.5 bg-slate-100"></div>

                <div className="relative">
                    <div className="absolute -left-4 mt-1 w-3 h-3 bg-blue-500 rounded-full ring-4 ring-white"></div>
                    <div>
                        <p className="text-xs text-slate-400 font-bold uppercase mb-0.5">Pickup</p>
                        <p className="text-sm font-semibold text-slate-900 truncate">{booking.pickup}</p>
                    </div>
                </div>

                <div className="relative">
                    <div className="absolute -left-4 mt-1 w-3 h-3 bg-emerald-500 rounded-full ring-4 ring-white"></div>
                    <div>
                        <p className="text-xs text-slate-400 font-bold uppercase mb-0.5">Dropoff</p>
                        <p className="text-sm font-semibold text-slate-900 truncate">{booking.dropoff}</p>
                    </div>
                </div>
            </div>

            {booking.date && (
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <Clock size={14} />
                    <span>{booking.date}</span>
                </div>
            )}
        </div>
    );
};
