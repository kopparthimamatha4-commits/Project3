import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Calendar, Search, Filter, Download, ChevronRight, MapPin, FileText, X, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import InteractiveMap from '@/components/map/InteractiveMap';
// import { jsPDF } from 'jspdf'; // Hypothetical if installed, else we mock
// import * as XLSX from 'xlsx'; // Hypothetical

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
    pickupLat: number;
    pickupLng: number;
    dropLat: number;
    dropLng: number;
}

export default function RiderHistory() {
    const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
    const [showInvoice, setShowInvoice] = useState(false);
    const [showExportMenu, setShowExportMenu] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    const [searchQuery, setSearchQuery] = useState('');

    const trips: Trip[] = [
        {
            id: 1, date: 'Today, 10:30 AM', from: 'Hitech City', to: 'Jubilee Hills', price: 250, status: 'completed',
            driver: 'Rajesh Kumar', vehicle: 'Swift Dzire (Sedan)', duration: '45 mins', distance: '12 km', rating: 5,
            pickupLat: 17.4435, pickupLng: 78.3772, dropLat: 17.4311, dropLng: 78.4112
        },
        {
            id: 2, date: 'Yesterday, 6:15 PM', from: 'Gachibowli', to: 'Madhapur', price: 180, status: 'completed',
            driver: 'Mohammed Ali', vehicle: 'Honda City (Sedan)', duration: '30 mins', distance: '8 km', rating: 4,
            pickupLat: 17.4401, pickupLng: 78.3489, dropLat: 17.4483, dropLng: 78.3915
        },
        {
            id: 3, date: 'Nov 28, 9:00 AM', from: 'Secunderabad Station', to: 'Banjara Hills', price: 320, status: 'cancelled',
            driver: 'Venkat Rao', vehicle: 'Innova (SUV)', duration: '0 mins', distance: '0 km', rating: 0,
            pickupLat: 17.4399, pickupLng: 78.4983, dropLat: 17.4126, dropLng: 78.4398
        },
        {
            id: 4, date: 'Nov 25, 2:45 PM', from: 'Airport', to: 'Gachibowli', price: 850, status: 'completed',
            driver: 'Sai Krishna', vehicle: 'Ertiga (SUV)', duration: '1 hr 15 mins', distance: '35 km', rating: 5,
            pickupLat: 17.2403, pickupLng: 78.4294, dropLat: 17.4401, dropLng: 78.3489
        },
        {
            id: 5, date: 'Nov 20, 8:15 AM', from: 'Kondapur', to: 'Hitech City', price: 150, status: 'completed',
            driver: 'Ravi Teja', vehicle: 'Auto', duration: '20 mins', distance: '5 km', rating: 5,
            pickupLat: 17.4622, pickupLng: 78.3569, dropLat: 17.4435, dropLng: 78.3772
        },
    ];

    const filteredTrips = trips.filter(trip =>
        trip.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trip.to.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trip.date.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trip.driver.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Check for mobile and set initial selection
    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 1024;
            setIsMobile(mobile);
            // If on desktop and no trip selected, select first
            if (!mobile && !selectedTrip && filteredTrips.length > 0) {
                setSelectedTrip(filteredTrips[0]);
            }
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Note: dependency on filteredTrips omitted to avoid reset loop, but logic may need revisit if search changes selection requirements.

    const handleExport = (format: 'excel' | 'pdf' | 'doc') => {
        // Trigger download from backend
        // Assuming riderId '1' for current user, matches backend default
        const downloadUrl = `http://localhost:4000/api/trips/rider/1/export?format=${format}`;
        window.open(downloadUrl, '_blank');
        setShowExportMenu(false);
    };

    const handleDownloadInvoice = () => {
        if (!selectedTrip) return;
        // Trigger download from backend
        // Assuming Backend runs on port 4000 and prefix is /api
        const downloadUrl = `http://localhost:4000/api/trips/${selectedTrip.id}/invoice`;
        window.open(downloadUrl, '_blank');
        setShowInvoice(false);
    };

    const handleBackToList = () => {
        setSelectedTrip(null);
    };

    return (
        <RiderLayout>
            <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 relative font-sans transition-colors duration-300">
                {/* Page Header */}
                <div className={`pl-16 pr-6 py-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 transition-all ${isMobile && selectedTrip ? 'hidden' : 'block'}`}>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Your Trips</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Manage past rides</p>
                    </div>
                    <div className="flex items-center gap-3 relative w-full sm:w-auto">
                        {/* Search */}
                        <div className="relative flex-1 sm:flex-initial">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={16} />
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-9 pr-3 h-9 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-none text-sm focus:border-slate-400 dark:focus:border-slate-500 outline-none w-full sm:w-56 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-900 dark:text-slate-100"
                            />
                        </div>

                        {/* Export Menu */}
                        <div className="relative">
                            <Button
                                variant="outline"
                                onClick={() => setShowExportMenu(!showExportMenu)}
                                className="h-9 px-3 flex items-center gap-2 rounded-none border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium bg-transparent"
                            >
                                <div className="flex items-center gap-2">
                                    <Download size={16} />
                                    <span className="hidden sm:inline">Export</span>
                                </div>
                            </Button>
                            {showExportMenu && (
                                <div className="absolute right-0 top-10 w-40 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-200">
                                    <button onClick={() => handleExport('excel')} className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200">Excel (.csv)</button>
                                    <button onClick={() => handleExport('pdf')} className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200">PDF Document</button>
                                    <button onClick={() => handleExport('doc')} className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200">Word (.doc)</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">

                    {/* Left Panel: Trip List */}
                    <div className={`w-full lg:w-[400px] border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-y-auto ${isMobile && selectedTrip ? 'hidden' : 'block'}`}>
                        {filteredTrips.length === 0 ? (
                            <div className="p-8 text-center text-slate-400 dark:text-slate-500 text-sm">No trips found matching "{searchQuery}"</div>
                        ) : (
                            filteredTrips.map((trip) => (
                                <div
                                    key={trip.id}
                                    onClick={() => setSelectedTrip(trip)}
                                    className={`p-4 border-b border-slate-100 dark:border-slate-800 cursor-pointer transition-colors ${selectedTrip?.id === trip.id
                                        ? 'bg-slate-50 dark:bg-slate-800 border-l-4 border-l-[#1A3A86] dark:border-l-blue-500'
                                        : 'bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border-l-4 border-l-transparent'
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{trip.date}</span>
                                        <span className={`text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider ${trip.status === 'completed' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                                            }`}>
                                            {trip.status}
                                        </span>
                                    </div>
                                    <div className="space-y-1 mb-3">
                                        <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">{trip.from}</p>
                                        <p className="text-xs text-slate-400 dark:text-slate-500">to</p>
                                        <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">{trip.to}</p>
                                    </div>
                                    <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
                                        <span className="font-semibold text-slate-900 dark:text-slate-300">₹{trip.price}</span>
                                        <span>{trip.vehicle}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Right Panel: Trip Details */}
                    {selectedTrip ? (
                        <div className={`flex-1 bg-slate-50 dark:bg-slate-950 flex flex-col h-full relative z-20 overflow-y-auto ${isMobile ? 'absolute inset-0' : ''}`}>

                            {/* Mobile Back Header */}
                            {isMobile && (
                                <div className="flex items-center gap-2 p-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0 sticky top-0 z-50">
                                    <button onClick={handleBackToList} className="p-2 -ml-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                                        <ChevronLeft size={20} className="text-slate-600 dark:text-slate-300" />
                                    </button>
                                    <h2 className="font-bold text-slate-900 dark:text-white text-sm">Trip Details</h2>
                                </div>
                            )}

                            {/* Trip Details Card */}
                            <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 transition-colors">
                                <div className="max-w-3xl mx-auto">
                                    {/* Header Row */}
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-lg font-bold text-slate-900 dark:text-white">₹{selectedTrip.price}</span>
                                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${selectedTrip.status === 'completed' ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'}`}>
                                                    {selectedTrip.status}
                                                </span>
                                            </div>
                                            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">#{selectedTrip.id}8823 • {selectedTrip.date}</p>
                                        </div>
                                        <Button
                                            onClick={() => setShowInvoice(true)}
                                            className="h-8 px-3 rounded-none bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-[10px] font-bold uppercase tracking-wider"
                                        >
                                            Invoice
                                        </Button>
                                    </div>

                                    {/* Route Row */}
                                    <div className="flex flex-col gap-3 mb-4">
                                        <div className="flex gap-3 items-center">
                                            <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600"></div>
                                            <p className="text-sm font-medium text-slate-900 dark:text-slate-200 truncate">{selectedTrip.from}</p>
                                        </div>
                                        <div className="flex gap-3 items-center">
                                            <div className="w-2 h-2 rounded-full bg-[#1A3A86] dark:bg-blue-500"></div>
                                            <p className="text-sm font-medium text-slate-900 dark:text-slate-200 truncate">{selectedTrip.to}</p>
                                        </div>
                                    </div>

                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-3 gap-2 py-3 border-t border-slate-100 dark:border-slate-800">
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Duration</p>
                                            <p className="text-sm font-bold text-slate-900 dark:text-slate-200">{selectedTrip.duration}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Distance</p>
                                            <p className="text-sm font-bold text-slate-900 dark:text-slate-200">{selectedTrip.distance}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Vehicle</p>
                                            <p className="text-sm font-bold text-slate-900 dark:text-slate-200 truncate">{selectedTrip.vehicle}</p>
                                        </div>
                                    </div>

                                    {/* Driver Row */}
                                    <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                            <img src="/rider-app-assets/standard-driver.png" alt="Driver" className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-900 dark:text-white">{selectedTrip.driver}</p>
                                            <div className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                                                <span>4.9</span>
                                                <span className="text-yellow-400">★</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Map Preview */}
                            <div className="flex-1 relative bg-slate-100 dark:bg-slate-900 min-h-[400px]">
                                <InteractiveMap
                                    center={[selectedTrip.pickupLat, selectedTrip.pickupLng]}
                                    zoom={13}
                                    pickup={{ lat: selectedTrip.pickupLat, lng: selectedTrip.pickupLng, name: selectedTrip.from }}
                                    dropoff={{ lat: selectedTrip.dropLat, lng: selectedTrip.dropLng, name: selectedTrip.to }}
                                    routeStatus="history"
                                />
                                <div className="absolute top-4 left-4 z-[400] bg-white/90 dark:bg-slate-800/90 backdrop-blur px-2 py-1 shadow-sm border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-600 dark:text-slate-300 rounded-sm">
                                    Route Map
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="hidden lg:flex flex-1 items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-600">
                            Select a trip to view details
                        </div>
                    )}
                </div>

                {/* Invoice Modal */}
                {showInvoice && selectedTrip && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-200 rounded-none border border-slate-200 dark:border-slate-700">
                            {/* Modal Header */}
                            <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                                <h3 className="font-bold text-slate-900 dark:text-white">Trip Invoice</h3>
                                <button onClick={() => setShowInvoice(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Invoice Content */}
                            <div className="p-8 bg-white dark:bg-slate-900 font-mono text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-h-[60vh] overflow-y-auto">
                                <div className="flex justify-between items-end mb-8 border-b border-slate-100 dark:border-slate-800 pb-4">
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tighter">D-DRIVE</h2>
                                        <p className="text-xs text-slate-400 mt-1">Invoice #INV-{selectedTrip.id}9923</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase">Date</p>
                                        <p className="font-bold text-slate-900 dark:text-white">{selectedTrip.date.split(',')[0]}</p>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <div className="flex justify-between py-2 border-b border-slate-50 dark:border-slate-800">
                                        <span>Customer</span>
                                        <span className="font-bold text-slate-900 dark:text-white">John Doe</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-slate-50 dark:border-slate-800">
                                        <span>Driver</span>
                                        <span className="font-bold text-slate-900 dark:text-white">{selectedTrip.driver}</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-slate-50 dark:border-slate-800">
                                        <span>Vehicle</span>
                                        <span className="font-bold text-slate-900 dark:text-white">{selectedTrip.vehicle}</span>
                                    </div>
                                </div>

                                <table className="w-full mb-8 text-left">
                                    <thead>
                                        <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-400 dark:text-slate-500">
                                            <th className="py-2">Description</th>
                                            <th className="py-2 text-right">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-slate-900 dark:text-slate-200">
                                        <tr className="border-b border-slate-50 dark:border-slate-800">
                                            <td className="py-3">Ride Charge ({selectedTrip.distance})</td>
                                            <td className="py-3 text-right">₹{selectedTrip.price - 45}</td>
                                        </tr>
                                        <tr className="border-b border-slate-50 dark:border-slate-800">
                                            <td className="py-3">Taxes & Fees</td>
                                            <td className="py-3 text-right">₹45.00</td>
                                        </tr>
                                        <tr>
                                            <td className="py-4 font-bold text-lg dark:text-white">Total</td>
                                            <td className="py-4 font-bold text-lg text-right dark:text-white">₹{selectedTrip.price}.00</td>
                                        </tr>
                                    </tbody>
                                </table>

                                <div className="text-xs text-slate-400 dark:text-slate-600 text-center">
                                    Thank you for riding with D-Drive.
                                </div>
                            </div>

                            {/* Modal Footer */}
                            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 flex justify-end gap-3">
                                <Button variant="outline" onClick={() => setShowInvoice(false)} className="h-12 px-6 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700 text-lg font-medium rounded-md">
                                    Close
                                </Button>
                                <Button onClick={handleDownloadInvoice} className="h-12 bg-[#1A3A86] dark:bg-blue-600 text-white hover:bg-[#153275] dark:hover:bg-blue-700 rounded-none px-6 flex flex-row items-center gap-3 border-none">
                                    <Download size={20} />
                                    <span className="text-sm font-bold uppercase tracking-wider">Download PDF</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </RiderLayout>
    );
}
