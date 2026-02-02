import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { useRouter } from 'next/router';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
    ArrowLeft, MapPin, Clock, DollarSign, Star, Navigation, Calendar,
    User, Phone, Car, CreditCard, Download, Share2, MessageCircle,
    AlertCircle, CheckCircle, X
} from 'lucide-react';

export default function RideDetail() {
    const router = useRouter();
    const { id } = router.query;
    const [showRatingModal, setShowRatingModal] = useState(false);
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [ratingSubmitted, setRatingSubmitted] = useState(false);

    // Mock ride data - in real app, fetch based on ID
    const rideData: any = {
        'R-1234': {
            id: 'R-1234',
            status: 'completed',
            from: 'Hitech City',
            fromAddress: 'Hitech City, Hyderabad, Telangana 500081',
            to: 'Jubilee Hills',
            toAddress: 'Jubilee Hills, Hyderabad, Telangana 500033',
            date: 'Dec 19, 2025',
            time: '5:30 PM',
            bookingTime: '5:15 PM',
            startTime: '5:30 PM',
            endTime: '5:55 PM',
            amount: '₹245',
            baseFare: '₹50',
            distanceFare: '₹170',
            timeFare: '₹25',
            tax: '₹0',
            discount: '₹0',
            distance: '8.5 km',
            duration: '25 min',
            driver: {
                name: 'Rajesh Kumar',
                phone: '+91 98765 43210',
                rating: 4.8,
                totalRides: 1250,
                photo: null
            },
            vehicle: {
                type: 'Sedan',
                model: 'Honda City',
                number: 'TS 09 AB 1234',
                color: 'White'
            },
            paymentMethod: 'Wallet',
            rated: false
        },
        'R-1233': {
            id: 'R-1233',
            status: 'completed',
            from: 'Banjara Hills',
            fromAddress: 'Banjara Hills, Hyderabad, Telangana 500034',
            to: 'Gachibowli',
            toAddress: 'Gachibowli, Hyderabad, Telangana 500032',
            date: 'Dec 18, 2025',
            time: '6:45 PM',
            bookingTime: '6:30 PM',
            startTime: '6:45 PM',
            endTime: '7:20 PM',
            amount: '₹320',
            baseFare: '₹50',
            distanceFare: '₹240',
            timeFare: '₹30',
            tax: '₹0',
            discount: '₹0',
            distance: '12.3 km',
            duration: '35 min',
            driver: {
                name: 'Suresh Reddy',
                phone: '+91 98765 43211',
                rating: 4.9,
                totalRides: 2100,
                photo: null
            },
            vehicle: {
                type: 'SUV',
                model: 'Toyota Innova',
                number: 'TS 09 CD 5678',
                color: 'Silver'
            },
            paymentMethod: 'UPI',
            rated: true,
            userRating: 5
        },
        'R-1232': {
            id: 'R-1232',
            status: 'completed',
            from: 'Madhapur',
            fromAddress: 'Madhapur, Hyderabad, Telangana 500081',
            to: 'Kukatpally',
            toAddress: 'Kukatpally, Hyderabad, Telangana 500072',
            date: 'Dec 17, 2025',
            time: '2:15 PM',
            bookingTime: '2:00 PM',
            startTime: '2:15 PM',
            endTime: '2:35 PM',
            amount: '₹180',
            baseFare: '₹50',
            distanceFare: '₹115',
            timeFare: '₹15',
            tax: '₹0',
            discount: '₹0',
            distance: '6.2 km',
            duration: '20 min',
            driver: {
                name: 'Venkat Rao',
                phone: '+91 98765 43212',
                rating: 4.7,
                totalRides: 850,
                photo: null
            },
            vehicle: {
                type: 'Hatchback',
                model: 'Maruti Swift',
                number: 'TS 09 EF 9012',
                color: 'Red'
            },
            paymentMethod: 'Cash',
            rated: true,
            userRating: 4
        },
        'R-1231': {
            id: 'R-1231',
            status: 'cancelled',
            from: 'Secunderabad',
            fromAddress: 'Secunderabad Railway Station, Hyderabad',
            to: 'Charminar',
            toAddress: 'Charminar, Old City, Hyderabad',
            date: 'Dec 16, 2025',
            time: '11:00 AM',
            bookingTime: '10:55 AM',
            cancelTime: '11:05 AM',
            cancelReason: 'Driver not available',
            amount: '₹0',
            refundAmount: '₹0',
            distance: '5.8 km',
            driver: {
                name: 'Mohammed Ali',
                phone: '+91 98765 43213',
                rating: 4.6,
                totalRides: 650,
                photo: null
            },
            vehicle: {
                type: 'Sedan',
                model: 'Hyundai Verna',
                number: 'TS 09 GH 3456',
                color: 'Black'
            },
            paymentMethod: 'Wallet'
        },
        'R-1230': {
            id: 'R-1230',
            status: 'scheduled',
            from: 'Your Home',
            fromAddress: 'Kondapur, Hyderabad, Telangana 500084',
            to: 'RGIA Airport',
            toAddress: 'Rajiv Gandhi International Airport, Shamshabad',
            date: 'Dec 20, 2025',
            time: '6:00 AM',
            scheduledTime: 'Dec 20, 2025 at 6:00 AM',
            amount: '₹500',
            estimatedAmount: '₹450 - ₹550',
            distance: '28 km',
            duration: '45 min',
            driver: {
                name: 'To be assigned',
                phone: null,
                rating: 0,
                totalRides: 0,
                photo: null
            },
            vehicle: {
                type: 'Sedan',
                model: 'To be assigned',
                number: 'To be assigned',
                color: 'To be assigned'
            },
            paymentMethod: 'Wallet'
        }
    };

    const ride = rideData[id as string];

    if (!ride) {
        return (
            <RiderLayout>
                <div className="h-full flex items-center justify-center bg-slate-50 dark:bg-slate-950">
                    <div className="text-center">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Ride not found</h2>
                        <button
                            onClick={() => router.push('/rider/rides')}
                            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                        >
                            Back to My Rides
                        </button>
                    </div>
                </div>
            </RiderLayout>
        );
    }

    const handleCallDriver = () => {
        if (ride.driver.phone) {
            window.open(`tel:${ride.driver.phone}`);
        }
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `Ride with ${ride.driver.name}`,
                    text: `Check out my ride from ${ride.from} to ${ride.to} on ${ride.date}.`,
                    url: window.location.href,
                });
            } catch (error) {
                console.log('Error sharing:', error);
            }
        } else {
            if (typeof window !== 'undefined') {
                navigator.clipboard.writeText(window.location.href);
                alert('Ride link copied to clipboard!');
            }
        }
    };

    const handleDownloadReceipt = () => {
        const doc = new jsPDF();

        // Header - Company Branding
        doc.setFillColor(30, 58, 138); // Blue 900
        doc.rect(0, 0, 210, 40, 'F');
        
        doc.setFontSize(22);
        doc.setTextColor(255, 255, 255);
        doc.text('Rider', 14, 25);
        doc.setFontSize(12);
        doc.text('RECEIPT', 180, 25, { align: 'right' });

        // Ride Info
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Ride ID: ${ride.id}`, 14, 55);
        doc.text(`Date: ${ride.date} at ${ride.time}`, 14, 60);
        doc.text(`Driver: ${ride.driver.name}`, 14, 65);
        doc.text(`Vehicle: ${ride.vehicle.model} (${ride.vehicle.number})`, 14, 70);

        // Fare Breakdown
        autoTable(doc, {
            startY: 80,
            head: [['Description', 'Amount']],
            body: [
                ['Base Fare', ride.baseFare],
                ['Distance Fare', ride.distanceFare],
                ['Time Fare', ride.timeFare],
                ['Tax', ride.tax],
                ['Discount', ride.discount],
                ['Total Amount', ride.amount],
            ],
            theme: 'grid',
            headStyles: { 
                fillColor: [30, 58, 138],
                textColor: [255, 255, 255],
                fontStyle: 'bold'
            },
            bodyStyles: {
                textColor: [50, 50, 50]
            },
            alternateRowStyles: {
                fillColor: [240, 245, 255]
            },
            columnStyles: {
                0: { fontStyle: 'bold' },
                1: { halign: 'right' },
            },
            foot: [['TOTAL', ride.amount]],
            footStyles: {
                fillColor: [255, 255, 255],
                textColor: [30, 58, 138],
                fontStyle: 'bold',
                fontSize: 12,
                halign: 'right' // This might not apply to the whole row correctly for 'TOTAL' label, but usually works
            }
        });

        // Route Details
        // @ts-ignore
        const finalY = doc.lastAutoTable.finalY + 15;
        
        doc.setFontSize(12);
        doc.setTextColor(30, 58, 138);
        doc.text('Route Details', 14, finalY);

        doc.setFontSize(10);
        doc.setTextColor(60);
        
        doc.setDrawColor(200);
        doc.line(18, finalY + 5, 18, finalY + 15);
        
        doc.circle(18, finalY + 5, 1, 'F');
        doc.text(ride.from, 24, finalY + 5);
        doc.setFontSize(8);
        doc.setTextColor(100);
        doc.text(ride.fromAddress, 24, finalY + 9);
        
        doc.setFontSize(10);
        doc.setTextColor(60);
        doc.circle(18, finalY + 15, 1, 'F');
        doc.text(ride.to, 24, finalY + 15);
        doc.setFontSize(8);
        doc.setTextColor(100);
        doc.text(ride.toAddress, 24, finalY + 19);

        // Footer
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text('Thank you for riding with us!', 105, 280, { align: 'center' });

        doc.save(`Receipt_${ride.id}.pdf`);
    };

    const handleRatingSubmit = () => {
        if (rating === 0) {
            alert('Please select a rating');
            return;
        }
        setRatingSubmitted(true);
        setTimeout(() => {
            setShowRatingModal(false);
            setRatingSubmitted(false);
        }, 2000);
    };

    return (
        <RiderLayout>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => router.push('/rider/rides')}
                            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            <ArrowLeft size={20} className="text-slate-600 dark:text-slate-400" />
                        </button>
                        <div>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Ride Details</h1>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                {ride.id} • {ride.date}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto p-5">
                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">

                        {/* Status Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">Status</h2>
                                    <span className={`inline-block px-3 py-1 rounded-lg text-sm font-medium ${ride.status === 'completed'
                                            ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                                            : ride.status === 'cancelled'
                                                ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                                                : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                        }`}>
                                        {ride.status.charAt(0).toUpperCase() + ride.status.slice(1)}
                                    </span>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Total Amount</p>
                                    <p className="text-3xl font-bold text-slate-900 dark:text-white">{ride.amount}</p>
                                </div>
                            </div>
                        </div>

                        {/* Route Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Route</h2>
                            <div className="flex items-start gap-4">
                                <div className="flex flex-col items-center pt-1">
                                    <MapPin size={20} className="text-emerald-600 dark:text-emerald-400" />
                                    <div className="w-0.5 h-20 bg-slate-200 dark:bg-slate-700 my-2"></div>
                                    <MapPin size={20} className="text-red-600 dark:text-red-400" />
                                </div>
                                <div className="flex-1 space-y-8">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                                            {ride.from}
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            {ride.fromAddress}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                                            {ride.to}
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            {ride.toAddress}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Trip Details Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Trip Details</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Navigation size={16} className="text-blue-600 dark:text-blue-400" />
                                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Distance</p>
                                    </div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{ride.distance}</p>
                                </div>
                                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Clock size={16} className="text-purple-600 dark:text-purple-400" />
                                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Duration</p>
                                    </div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{ride.duration}</p>
                                </div>
                                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                                    <div className="flex items-center gap-2 mb-2">
                                        <CreditCard size={16} className="text-emerald-600 dark:text-emerald-400" />
                                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Payment</p>
                                    </div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{ride.paymentMethod}</p>
                                </div>
                            </div>
                        </div>

                        {/* Driver & Vehicle Section */}
                        {ride.status !== 'scheduled' && (
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Driver & Vehicle</h2>
                                <div className="space-y-4">
                                    {/* Driver */}
                                    <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                                        <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                            <User size={24} className="text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{ride.driver.name}</p>
                                            {ride.driver.phone && (
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{ride.driver.phone}</p>
                                            )}
                                            {ride.driver.rating > 0 && (
                                                <div className="flex items-center gap-1 mt-1">
                                                    <Star size={14} className="text-yellow-500 fill-yellow-500" />
                                                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                                                        {ride.driver.rating} ({ride.driver.totalRides} rides)
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                        {ride.driver.phone && (
                                            <button 
                                                onClick={handleCallDriver}
                                                className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                                            >
                                                <Phone size={18} />
                                            </button>
                                        )}
                                    </div>

                                    {/* Vehicle */}
                                    <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                                        <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                            <Car size={24} className="text-purple-600 dark:text-purple-400" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{ride.vehicle.model}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{ride.vehicle.number}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{ride.vehicle.type} • {ride.vehicle.color}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Fare Breakdown Section */}
                        {ride.status === 'completed' && (
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Fare Breakdown</h2>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between py-2">
                                        <span className="text-sm text-slate-600 dark:text-slate-400">Base Fare</span>
                                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{ride.baseFare}</span>
                                    </div>
                                    <div className="flex items-center justify-between py-2">
                                        <span className="text-sm text-slate-600 dark:text-slate-400">Distance Fare</span>
                                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{ride.distanceFare}</span>
                                    </div>
                                    <div className="flex items-center justify-between py-2">
                                        <span className="text-sm text-slate-600 dark:text-slate-400">Time Fare</span>
                                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{ride.timeFare}</span>
                                    </div>
                                    <div className="flex items-center justify-between py-2 border-t border-slate-200 dark:border-slate-700 pt-3">
                                        <span className="text-sm font-semibold text-slate-900 dark:text-white">Total</span>
                                        <span className="text-lg font-bold text-slate-900 dark:text-white">{ride.amount}</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Actions Section */}
                        <div className="p-6">
                            <div className="flex flex-wrap gap-3">
                                {ride.status === 'completed' && !ride.rated && (
                                    <button
                                        onClick={() => setShowRatingModal(true)}
                                        className="px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors flex items-center gap-2"
                                    >
                                        <Star size={16} />
                                        Rate Driver
                                    </button>
                                )}
                                <button 
                                    onClick={handleDownloadReceipt}
                                    className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors flex items-center gap-2"
                                >
                                    <Download size={16} />
                                    Download Receipt
                                </button>
                                <button 
                                    onClick={handleShare}
                                    className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors flex items-center gap-2"
                                >
                                    <Share2 size={16} />
                                    Share
                                </button>
                                {ride.status === 'scheduled' && (
                                    <button className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors flex items-center gap-2">
                                        <X size={16} />
                                        Cancel Ride
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Rating Modal */}
            {showRatingModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Rate Your Driver</h3>
                            <button onClick={() => setShowRatingModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            {ratingSubmitted ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle size={32} className="text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Thank you!</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        Your rating has been submitted
                                    </p>
                                </div>
                            ) : (
                                <>
                                    <div className="text-center mb-6">
                                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                            How was your ride with {ride.driver.name}?
                                        </p>
                                        <div className="flex items-center justify-center gap-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    onClick={() => setRating(star)}
                                                    className="transition-transform hover:scale-110"
                                                >
                                                    <Star
                                                        size={40}
                                                        className={star <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-slate-300 dark:text-slate-700'}
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="mb-6">
                                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                                            Additional Feedback (Optional)
                                        </label>
                                        <textarea
                                            value={feedback}
                                            onChange={(e) => setFeedback(e.target.value)}
                                            placeholder="Share your experience..."
                                            rows={4}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                        />
                                    </div>
                                    <button
                                        onClick={handleRatingSubmit}
                                        className="w-full px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors"
                                    >
                                        Submit Rating
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </RiderLayout>
    );
}
