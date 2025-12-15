import React from 'react';
import { RefreshCw, MapPin, Navigation } from 'lucide-react';
import { api } from '../../../services/api';

export const RecentRides: React.FC = () => {
    const [rides, setRides] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchRides = async () => {
            try {
                // Hardcoded user ID '1' for now
                const data = await api.get('/trips/history');
                const recent = data.slice(0, 5).map((trip: any) => ({
                    id: trip.id,
                    pickup: trip.pickup?.name || trip.pickup?.address || 'Unknown Pickup',
                    drop: trip.dropoff?.name || trip.dropoff?.address || 'Unknown Dropoff',
                    price: trip.fare || 0,
                    date: new Date(trip.createdAt || trip.date).toLocaleDateString()
                }));
                setRides(recent);
            } catch (error) {
                console.error('Failed to fetch recent rides', error);
            } finally {
                setLoading(false);
            }
        };

        fetchRides();
    }, []);

    if (rides.length === 0) return null;

    return (
        <section className="px-4 py-2 max-w-7xl mx-auto pb-4">
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white tracking-tight">Recent Rides</h2>
            </div>

            <div className="flex flex-row gap-3 overflow-x-auto pb-4 scrollbar-hide">
                {rides.map((ride) => (
                    <div
                        key={ride.id}
                        className="
                            flex-1 min-w-[300px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-0 
                            hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-sm transition-all group rounded-xl overflow-hidden
                        "
                    >
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="font-bold text-slate-900 dark:text-white">₹{ride.price}</p>
                                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">{ride.date}</p>
                                </div>
                                <div className="p-2 bg-slate-50 dark:bg-slate-800 group-hover:bg-slate-100 dark:group-hover:bg-slate-700 transition-colors rounded-lg">
                                    <Navigation size={16} className="text-slate-700 dark:text-slate-300" />
                                </div>
                            </div>

                            <div className="space-y-3 relative">
                                <div className="absolute left-[7px] top-2 bottom-6 w-px bg-slate-200 dark:bg-slate-700"></div>

                                <div className="flex items-center gap-3">
                                    <div className="w-3.5 h-3.5 bg-slate-200 dark:bg-slate-600 border-2 border-white dark:border-slate-900 relative z-10 rounded-full"></div>
                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{ride.pickup}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-3.5 h-3.5 bg-[#2D4A53] dark:bg-teal-500 border-2 border-white dark:border-slate-900 relative z-10 rounded-full"></div>
                                    <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{ride.drop}</p>
                                </div>
                            </div>
                        </div>

                        <button className="w-full py-3 bg-slate-50 dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors flex items-center justify-center gap-2">
                            <RefreshCw size={14} /> Repeat Ride
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
};
