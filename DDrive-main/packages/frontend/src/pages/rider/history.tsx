import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Calendar, Search, Filter, Download, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface Trip {
    id: number;
    date: string;
    from: string;
    to: string;
    price: number;
    status: string;
    driver: string;
    vehicle: string;
    duration: string;
    distance: string;
    rating: number;
}

export default function RiderHistory() {
    const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

    const trips: Trip[] = [
        { id: 1, date: 'Today, 10:30 AM', from: 'Hitech City', to: 'Jubilee Hills', price: 250, status: 'completed', driver: 'Rajesh Kumar', vehicle: 'Swift Dzire (Sedan)', duration: '45 mins', distance: '12 km', rating: 5 },
        { id: 2, date: 'Yesterday, 6:15 PM', from: 'Gachibowli', to: 'Madhapur', price: 180, status: 'completed', driver: 'Mohammed Ali', vehicle: 'Honda City (Sedan)', duration: '30 mins', distance: '8 km', rating: 4 },
        { id: 3, date: 'Nov 28, 9:00 AM', from: 'Secunderabad Station', to: 'Banjara Hills', price: 320, status: 'cancelled', driver: 'Venkat Rao', vehicle: 'Innova (SUV)', duration: '0 mins', distance: '0 km', rating: 0 },
        { id: 4, date: 'Nov 25, 2:45 PM', from: 'Airport', to: 'Gachibowli', price: 850, status: 'completed', driver: 'Sai Krishna', vehicle: 'Ertiga (SUV)', duration: '1 hr 15 mins', distance: '35 km', rating: 5 },
        { id: 5, date: 'Nov 20, 8:15 AM', from: 'Kondapur', to: 'Hitech City', price: 150, status: 'completed', driver: 'Ravi Teja', vehicle: 'Auto', duration: '20 mins', distance: '5 km', rating: 5 },
    ];

    // Select first trip by default
    React.useEffect(() => {
        if (trips.length > 0 && !selectedTrip) {
            setSelectedTrip(trips[0]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <RiderLayout>
            <div className="h-full flex flex-col bg-slate-50 relative">
                {/* Page Header */}
                <div className="px-8 py-6 bg-white border-b border-slate-200 flex justify-between items-center shrink-0">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Your Trips</h1>
                        <p className="text-slate-500 text-sm">View and manage your past rides</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search trips..."
                                className="pl-10 pr-4 h-10 bg-white border border-slate-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-[#1A3A86]/10 focus:border-[#1A3A86] outline-none w-64 transition-all shadow-sm placeholder:font-normal"
                            />
                        </div>
                        <button className="h-10 w-10 flex items-center justify-center bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                            <Filter size={18} />
                        </button>
                        <Button
                            variant="outline"
                            className="h-10 px-4 gap-2 rounded-lg border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700 shadow-sm font-medium flex items-center"
                        >
                            <Download size={18} />
                            <span>Export</span>
                        </Button>
                    </div>
                </div>

                {/* Main Content - Split View */}
                <div className="flex-1 flex overflow-hidden">

                    {/* Left Panel: Trip List */}
                    <div className="w-full lg:w-[450px] border-r border-slate-200 bg-white overflow-y-auto p-4 space-y-3">
                        {trips.map((trip) => (
                            <div
                                key={trip.id}
                                onClick={() => setSelectedTrip(trip)}
                                className={`p-5 rounded-lg border transition-all duration-200 cursor-pointer group relative overflow-hidden ${selectedTrip?.id === trip.id
                                    ? 'bg-blue-50 border-blue-200 shadow-md scale-[1.02]'
                                    : 'bg-white border-slate-100 hover:border-blue-200 hover:shadow-md hover:scale-[1.01]'
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-3 relative z-10">
                                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                                        <Calendar size={12} />
                                        <span>{trip.date}</span>
                                    </div>
                                    <div className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide border ${trip.status === 'completed'
                                        ? 'bg-green-50 text-green-700 border-green-100'
                                        : 'bg-red-50 text-red-700 border-red-100'
                                        }`}>
                                        {trip.status}
                                    </div>
                                </div>

                                <div className="space-y-3 mb-4 relative z-10">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1.5 w-2 h-2 rounded-full bg-slate-900 shrink-0 ring-2 ring-slate-100"></div>
                                        <p className="text-sm font-bold text-slate-900 line-clamp-1">{trip.from}</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1.5 w-2 h-2 rounded-full bg-[#1A3A86] shrink-0 ring-2 ring-blue-100"></div>
                                        <p className="text-sm font-bold text-slate-900 line-clamp-1">{trip.to}</p>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-3 border-t border-slate-50 relative z-10">
                                    <span className="text-lg font-bold text-slate-900">₹{trip.price}</span>
                                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                        <span>{trip.vehicle}</span>
                                        <ChevronRight size={14} className={`transition-transform duration-300 ${selectedTrip?.id === trip.id ? 'translate-x-1 text-[#1A3A86]' : 'group-hover:translate-x-1'}`} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Panel: Trip Details */}
                    {selectedTrip ? (
                        <div className="flex-1 bg-slate-50 p-8 overflow-y-auto">
                            <div className="max-w-2xl mx-auto space-y-6">
                                {/* Map Placeholder */}
                                <div className="h-64 bg-slate-200 rounded-2xl border border-slate-300 flex items-center justify-center relative overflow-hidden">
                                    <div className="absolute inset-0 bg-[url('https://assets.website-files.com/5e832e12eb7ca02ee9064d42/5f7db426b676b95755fb2844_Group%20805.png')] bg-cover opacity-50 grayscale"></div>
                                    <div className="relative z-10 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-bold text-slate-600 shadow-sm">
                                        Map Preview
                                    </div>
                                </div>

                                {/* Details Card */}
                                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                                        <div>
                                            <h2 className="text-xl font-bold text-slate-900">Trip Details</h2>
                                            <p className="text-sm text-slate-500">ID: #{selectedTrip.id}8823 • {selectedTrip.date}</p>
                                        </div>
                                        <Button variant="outline" className="text-[#1A3A86] border-blue-100 bg-blue-50 hover:bg-blue-100">
                                            Download Invoice
                                        </Button>
                                    </div>

                                    <div className="p-6 space-y-8">
                                        {/* Route */}
                                        <div className="space-y-6 relative">
                                            <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-200"></div>
                                            <div className="flex gap-4 relative">
                                                <div className="w-6 h-6 rounded-full bg-slate-900 border-4 border-white shadow-sm shrink-0 z-10"></div>
                                                <div>
                                                    <p className="text-xs font-bold text-slate-400 uppercase mb-1">Pickup</p>
                                                    <p className="font-bold text-slate-900 text-lg">{selectedTrip.from}</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-4 relative">
                                                <div className="w-6 h-6 rounded-full bg-[#1A3A86] border-4 border-white shadow-sm shrink-0 z-10"></div>
                                                <div>
                                                    <p className="text-xs font-bold text-slate-400 uppercase mb-1">Dropoff</p>
                                                    <p className="font-bold text-slate-900 text-lg">{selectedTrip.to}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Stats */}
                                        <div className="grid grid-cols-3 gap-4 py-6 border-y border-slate-100">
                                            <div className="text-center border-r border-slate-100">
                                                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Duration</p>
                                                <p className="font-bold text-slate-900 text-lg">{selectedTrip.duration}</p>
                                            </div>
                                            <div className="text-center border-r border-slate-100">
                                                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Distance</p>
                                                <p className="font-bold text-slate-900 text-lg">{selectedTrip.distance}</p>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Rating</p>
                                                <div className="flex items-center justify-center gap-1 font-bold text-slate-900 text-lg">
                                                    <span>{selectedTrip.rating}</span>
                                                    <span className="text-yellow-400">★</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Driver */}
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xl">
                                                {selectedTrip.driver.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-900">{selectedTrip.driver}</p>
                                                <p className="text-sm text-slate-500">{selectedTrip.vehicle}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex-1 flex items-center justify-center bg-slate-50 text-slate-400">
                            Select a trip to view details
                        </div>
                    )}

                </div>
            </div>
        </RiderLayout>
    );
}
