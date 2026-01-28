import React from 'react';
import { Heart, MapPin, ChevronRight } from 'lucide-react';

interface SavedPlace {
    id: number;
    label?: string;
    address: string;
    lat: number;
    lng: number;
}

interface QuickActionsProps {
    savedPlaces?: SavedPlace[];
    onQuickBook: (place: SavedPlace) => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ savedPlaces, onQuickBook }) => {
    return (
        <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2 px-1">
                <Heart size={20} className="text-pink-500 fill-current" /> Saved Places
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {savedPlaces && savedPlaces.map((place) => (
                    <button
                        key={place.id}
                        onClick={() => onQuickBook(place)}
                        className="bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-2xl p-4 text-left transition-all group shadow-sm hover:shadow-md"
                    >
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-2xl shrink-0 group-hover:bg-[#1A3A86] group-hover:text-white dark:group-hover:bg-blue-600 transition-colors">
                                <MapPin size={24} className="text-slate-400 group-hover:text-white" />
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-slate-900 dark:text-white mb-0.5 text-base">
                                    {place.label || "Custom Place"}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 font-medium">
                                    {place.address}
                                </p>
                            </div>
                            <ChevronRight size={18} className="text-slate-300 dark:text-slate-600 group-hover:text-[#1A3A86] dark:group-hover:text-blue-400 transition-colors self-center" />
                        </div>
                    </button>
                ))}
                {!savedPlaces?.length && (
                    <p className="text-slate-400 text-sm italic col-span-3">No saved places yet.</p>
                )}
            </div>
        </div>
    );
};
