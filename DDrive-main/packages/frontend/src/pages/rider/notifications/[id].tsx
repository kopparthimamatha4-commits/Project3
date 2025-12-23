import React from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { useRouter } from 'next/router';
import {
    ArrowLeft, CheckCircle, DollarSign, Gift, Star, Info, Clock,
    Calendar, MapPin, User, Phone, Mail, ExternalLink
} from 'lucide-react';

export default function NotificationDetail() {
    const router = useRouter();
    const { id } = router.query;

    // Mock notification data - in real app, fetch based on ID
    const notificationData: any = {
        '1': {
            type: 'ride',
            title: 'Ride Completed',
            message: 'Your ride to Jubilee Hills has been completed. Rate your driver!',
            time: '5 minutes ago',
            timestamp: 'Dec 19, 2025 at 5:55 PM',
            icon: CheckCircle,
            color: 'emerald',
            details: {
                rideId: 'R-1234',
                from: 'Hitech City, Hyderabad',
                to: 'Jubilee Hills, Hyderabad',
                driver: 'Rajesh Kumar',
                amount: '₹245',
                distance: '8.5 km',
                duration: '25 minutes',
                rating: null
            },
            actions: [
                { label: 'Rate Driver', href: '/rider/rides/R-1234/rate', primary: true },
                { label: 'View Receipt', href: '/rider/rides/R-1234', primary: false }
            ]
        },
        '2': {
            type: 'payment',
            title: 'Payment Successful',
            message: '₹245 has been deducted from your wallet for ride #R-1234',
            time: '10 minutes ago',
            timestamp: 'Dec 19, 2025 at 5:50 PM',
            icon: DollarSign,
            color: 'blue',
            details: {
                transactionId: 'TXN-789456123',
                amount: '₹245',
                paymentMethod: 'Wallet',
                rideId: 'R-1234',
                status: 'Success',
                balanceAfter: '₹1,255'
            },
            actions: [
                { label: 'View Transaction', href: '/rider/wallet', primary: true },
                { label: 'Download Receipt', href: '#', primary: false }
            ]
        },
        '3': {
            type: 'promo',
            title: 'Special Offer!',
            message: 'Get 20% off on your next 3 rides. Use code: SAVE20',
            time: '1 hour ago',
            timestamp: 'Dec 19, 2025 at 5:00 PM',
            icon: Gift,
            color: 'purple',
            details: {
                promoCode: 'SAVE20',
                discount: '20% off',
                validFor: 'Next 3 rides',
                maxDiscount: '₹100 per ride',
                validUntil: 'Dec 31, 2025',
                termsAndConditions: 'Minimum ride value ₹200. Not applicable on outstation rides.'
            },
            actions: [
                { label: 'Book a Ride', href: '/rider/book', primary: true },
                { label: 'View All Offers', href: '/rider/offers', primary: false }
            ]
        },
        '4': {
            type: 'achievement',
            title: 'Achievement Unlocked!',
            message: 'You\'ve completed 50 rides! Enjoy a special reward.',
            time: '2 hours ago',
            timestamp: 'Dec 19, 2025 at 4:00 PM',
            icon: Star,
            color: 'yellow',
            details: {
                achievement: '50 Rides Milestone',
                reward: '₹50 Cashback',
                totalRides: '50',
                memberSince: 'Jan 2024',
                nextMilestone: '100 Rides',
                rewardStatus: 'Added to wallet'
            },
            actions: [
                { label: 'View Achievements', href: '/rider/profile', primary: true },
                { label: 'Check Wallet', href: '/rider/wallet', primary: false }
            ]
        },
        '5': {
            type: 'system',
            title: 'App Update Available',
            message: 'Version 2.1.0 is now available with new features and improvements.',
            time: '3 hours ago',
            timestamp: 'Dec 19, 2025 at 3:00 PM',
            icon: Info,
            color: 'slate',
            details: {
                version: '2.1.0',
                releaseDate: 'Dec 19, 2025',
                size: '45 MB',
                features: [
                    'Improved ride tracking',
                    'New payment options',
                    'Enhanced safety features',
                    'Bug fixes and performance improvements'
                ]
            },
            actions: [
                { label: 'Update Now', href: '#', primary: true },
                { label: 'View Release Notes', href: '#', primary: false }
            ]
        },
        '6': {
            type: 'ride',
            title: 'Ride Reminder',
            message: 'Your scheduled ride to Airport is tomorrow at 6:00 AM',
            time: 'Yesterday',
            timestamp: 'Dec 18, 2025 at 10:00 AM',
            icon: Clock,
            color: 'orange',
            details: {
                rideId: 'R-SCHEDULED-001',
                scheduledTime: 'Dec 20, 2025 at 6:00 AM',
                pickup: 'Your Home',
                destination: 'RGIA Airport, Hyderabad',
                estimatedDuration: '45 minutes',
                estimatedFare: '₹450 - ₹550'
            },
            actions: [
                { label: 'View Ride Details', href: '/rider/rides/R-SCHEDULED-001', primary: true },
                { label: 'Cancel Ride', href: '#', primary: false }
            ]
        },
        '7': {
            type: 'payment',
            title: 'Wallet Recharged',
            message: '₹500 has been added to your wallet successfully',
            time: '2 days ago',
            timestamp: 'Dec 17, 2025 at 2:30 PM',
            icon: DollarSign,
            color: 'blue',
            details: {
                transactionId: 'TXN-123456789',
                amount: '₹500',
                paymentMethod: 'UPI',
                status: 'Success',
                balanceAfter: '₹1,500',
                upiId: 'user@paytm'
            },
            actions: [
                { label: 'View Wallet', href: '/rider/wallet', primary: true },
                { label: 'Add More Money', href: '/rider/wallet/add', primary: false }
            ]
        },
        '8': {
            type: 'promo',
            title: 'Weekend Special',
            message: 'Flat ₹50 off on rides above ₹200 this weekend',
            time: '3 days ago',
            timestamp: 'Dec 16, 2025 at 9:00 AM',
            icon: Gift,
            color: 'purple',
            details: {
                promoCode: 'WEEKEND50',
                discount: 'Flat ₹50 off',
                validFor: 'All rides',
                minRideValue: '₹200',
                validDays: 'Saturday & Sunday',
                validUntil: 'Dec 22, 2025'
            },
            actions: [
                { label: 'Book a Ride', href: '/rider/book', primary: true },
                { label: 'Copy Code', href: '#', primary: false }
            ]
        }
    };

    const notification = notificationData[id as string];

    if (!notification) {
        return (
            <RiderLayout>
                <div className="h-full flex items-center justify-center bg-slate-50 dark:bg-slate-950">
                    <div className="text-center">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Notification not found</h2>
                        <button
                            onClick={() => router.push('/rider/notifications')}
                            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                        >
                            Back to Notifications
                        </button>
                    </div>
                </div>
            </RiderLayout>
        );
    }

    const Icon = notification.icon;

    const getIconColor = (color: string) => {
        const colors: any = {
            emerald: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
            blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
            purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
            yellow: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
            orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
            slate: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
        };
        return colors[color] || colors.slate;
    };

    return (
        <RiderLayout>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => router.push('/rider/notifications')}
                            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            <ArrowLeft size={20} className="text-slate-600 dark:text-slate-400" />
                        </button>
                        <div>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Notification Details</h1>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                {notification.timestamp}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto p-5">
                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">

                        {/* Header Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-start gap-4">
                                <div className={`w-16 h-16 rounded-full ${getIconColor(notification.color)} flex items-center justify-center flex-shrink-0`}>
                                    <Icon size={28} />
                                </div>
                                <div className="flex-1">
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                        {notification.title}
                                    </h2>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        {notification.message}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Details Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Details</h3>
                            <div className="space-y-3">
                                {Object.entries(notification.details).map(([key, value]) => (
                                    <div key={key} className="flex items-start justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
                                        <span className="text-sm font-medium text-slate-600 dark:text-slate-400 capitalize">
                                            {key.replace(/([A-Z])/g, ' $1').trim()}
                                        </span>
                                        {Array.isArray(value) ? (
                                            <ul className="text-sm text-slate-900 dark:text-white text-right space-y-1">
                                                {value.map((item, idx) => (
                                                    <li key={idx}>• {item}</li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <span className="text-sm font-semibold text-slate-900 dark:text-white text-right">
                                                {value}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Actions Section */}
                        {notification.actions && notification.actions.length > 0 && (
                            <div className="p-6">
                                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Actions</h3>
                                <div className="flex flex-wrap gap-3">
                                    {notification.actions.map((action: any, idx: number) => (
                                        <button
                                            key={idx}
                                            onClick={() => router.push(action.href)}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${action.primary
                                                    ? 'bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white'
                                                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                                                }`}
                                        >
                                            {action.label}
                                            {action.primary && <ExternalLink size={14} />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </RiderLayout>
    );
}
