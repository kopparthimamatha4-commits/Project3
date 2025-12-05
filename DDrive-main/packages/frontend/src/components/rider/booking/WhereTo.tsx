import React from 'react';
import { Search, Clock, MapPin } from 'lucide-react';

interface WhereToProps {
    onFocus: () => void;
}

export const WhereTo: React.FC<WhereToProps> = ({ onFocus }) => {
    return (
        <div className="bg-white p-4 rounded-xl shadow-lg border border-slate-100">
            <h2 className="text-xl font-bold mb-4 text-slate-900">Where to?</h2>

            <div
                onClick={onFocus}
                className="flex items-center gap-3 bg-slate-100 p-3 rounded-lg cursor-pointer hover:bg-slate-200 transition-colors mb-4"
            >
                <Search size={20} className="text-slate-500" />
                <span className="text-slate-500 font-medium">Search destination</span>
            </div>

            {/* Recent Places (Dummy) */}
            <div className="space-y-1">
                <div className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                        <Clock size={16} />
                    </div>
                    <div>
                        <p className="font-medium text-slate-900 text-sm">Work</p>
                        <p className="text-xs text-slate-500">123 Business Park</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                        <MapPin size={16} />
                    </div>
                    <div>
                        <p className="font-medium text-slate-900 text-sm">Gym</p>
                        <p className="text-xs text-slate-500">Fitness Center, Main St</p>
                    </div>
                </div>

                {/* Long Trips Feature */}
                <div className="mt-2 pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-3 p-2 hover:bg-blue-50 rounded-lg cursor-pointer group transition-colors">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 group-hover:bg-blue-200 transition-colors">
                            <MapPin size={16} />
                        </div>
                        <div>
                            <p className="font-semibold text-blue-700 text-sm">Book Long Trip</p>
                            <p className="text-xs text-blue-500">Outstation, Tours, Temples</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
