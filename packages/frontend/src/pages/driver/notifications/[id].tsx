import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    ArrowLeft, IndianRupee, MapPin, FileText, Check, AlertCircle, Info,
    Calendar, Clock, Trash2
} from 'lucide-react';

interface NotificationDetail {
    id: string;
    type: 'info' | 'success' | 'warning' | 'earnings' | 'document' | 'trip';
    title: string;
    message: string;
    fullContent: string;
    timestamp: string;
    read: boolean;
    actionUrl?: string;
    metadata?: {
        amount?: string;
        location?: string;
        documentType?: string;
        tripId?: string;
        rating?: number;
    };
}

export default function NotificationDetail() {
    const router = useRouter();
    const { id } = router.query;
    const [notification, setNotification] = useState<NotificationDetail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            fetchNotificationDetail(id as string);
        }
    }, [id]);

    const fetchNotificationDetail = async (notificationId: string) => {
        try {
            const response = await fetch(`http://127.0.0.1:4000/api/driver/notifications/${notificationId}/detail`);
            const data = await response.json();

            if (data.success) {
                setNotification(data.data);

                // Mark as read when opened
                if (!data.data.read) {
                    await fetch(`http://127.0.0.1:4000/api/driver/notifications/${notificationId}/read`, {
                        method: 'PUT'
                    });
                }
            }
        } catch (error) {
            console.error('Failed to fetch notification:', error);
            // Use dummy data as fallback
            setNotification(getDummyNotification(notificationId));
        } finally {
            setLoading(false);
        }
    };

    const getDummyNotification = (notificationId: string): NotificationDetail => {
        const dummyNotifications: { [key: string]: NotificationDetail } = {
            '1': {
                id: '1',
                type: 'earnings',
                title: 'Payout Processed',
                message: 'Your payout of ₹5,000 has been successfully processed to your bank account.',
                fullContent: `Dear Driver,

We're pleased to inform you that your payout request has been successfully processed.

**Payout Details:**
- Amount: ₹5,000
- Processing Date: ${new Date().toLocaleDateString()}
- Bank Account: ****1234
- Transaction ID: TXN${Math.floor(Math.random() * 1000000)}

The amount should reflect in your bank account within 1-2 business days. If you don't see the amount after 2 business days, please contact our support team.

**Important Notes:**
- Keep your bank details updated in your profile
- Check your earnings summary for detailed breakdown
- Contact support if you notice any discrepancies

Thank you for being a valued driver partner!

Best regards,
D-Drive Team`,
                timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                read: false,
                metadata: {
                    amount: '₹5,000'
                }
            },
            '2': {
                id: '2',
                type: 'trip',
                title: 'Trip Completed',
                message: 'You completed a trip to Jubilee Hills. Earnings: ₹285',
                fullContent: `Trip Completed Successfully!

**Trip Summary:**
- Trip ID: #TRP${Math.floor(Math.random() * 10000)}
- Pickup: Hitech City, Hyderabad
- Drop-off: Jubilee Hills, Hyderabad
- Distance: 8.5 km
- Duration: 22 minutes
- Fare: ₹285

**Breakdown:**
- Base Fare: ₹50
- Distance Charge: ₹170 (8.5 km × ₹20/km)
- Time Charge: ₹44 (22 min × ₹2/min)
- Service Fee: ₹21

**Passenger Feedback:**
The passenger has rated your service. Check your profile to see your updated rating.

**Next Steps:**
- Continue accepting rides to maximize your earnings
- Check the heatmap for high-demand areas
- Maintain your excellent service for better ratings

Keep up the great work!

D-Drive Team`,
                timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
                read: false,
                metadata: {
                    amount: '₹285',
                    location: 'Jubilee Hills',
                    tripId: `TRP${Math.floor(Math.random() * 10000)}`
                }
            },
            '3': {
                id: '3',
                type: 'success',
                title: 'Rating Received',
                message: 'You received a 5-star rating from your last passenger!',
                fullContent: `Congratulations! 🌟

You've received an excellent 5-star rating from your recent passenger!

**Rating Details:**
- Overall Rating: ⭐⭐⭐⭐⭐ (5.0)
- Trip ID: #TRP${Math.floor(Math.random() * 10000)}
- Date: ${new Date().toLocaleDateString()}

**Passenger Comments:**
"Excellent service! Very professional and courteous driver. The car was clean and the ride was smooth. Highly recommended!"

**Your Performance:**
- Current Average Rating: 4.8
- Total 5-Star Ratings: 142
- Total Trips: 180
- Acceptance Rate: 92%

**Benefits of High Ratings:**
✓ Priority ride requests
✓ Higher visibility to passengers
✓ Eligibility for bonuses and incentives
✓ Better earning opportunities

Keep maintaining your excellent service to continue receiving great ratings!

Thank you for being an outstanding driver!

D-Drive Team`,
                timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                read: false,
                actionUrl: '/driver/profile',
                metadata: {
                    rating: 5
                }
            },
            '4': {
                id: '4',
                type: 'document',
                title: 'Document Expiring Soon',
                message: 'Your driving license will expire in 30 days. Please renew it.',
                fullContent: `Important: Document Renewal Required

**Document Expiry Alert:**

Your Driving License is set to expire soon. To continue driving with D-Drive, you must renew your document before the expiry date.

**Document Details:**
- Document Type: Driving License
- License Number: DL-****5678
- Issue Date: ${new Date(Date.now() - 365 * 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
- Expiry Date: ${new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}
- Days Remaining: 30 days

**Action Required:**
1. Visit your local RTO office or apply online
2. Complete the renewal process
3. Upload the renewed document to your D-Drive profile
4. Wait for verification (usually 24-48 hours)

**Important Notes:**
⚠️ You will not be able to accept rides after the expiry date
⚠️ Driving with an expired license is illegal
⚠️ Upload your renewed document as soon as possible

**How to Upload:**
1. Go to Driver Profile → Documents
2. Click on "Upload" for Driving License
3. Select your renewed document
4. Submit for verification

If you have any questions or need assistance, please contact our support team.

D-Drive Team`,
                timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                read: true,
                actionUrl: '/driver/documents',
                metadata: {
                    documentType: 'Driving License'
                }
            },
            '5': {
                id: '5',
                type: 'info',
                title: 'New Feature Available',
                message: 'Check out our new heatmap feature to find high-demand areas!',
                fullContent: `Exciting New Feature: Demand Heatmap! 🗺️

We're thrilled to introduce our new **Demand Heatmap** feature to help you maximize your earnings!

**What is the Heatmap?**
The heatmap shows real-time demand across different areas in your city, helping you identify where passengers are most likely to request rides.

**How to Use:**
1. Open the D-Drive app
2. Navigate to the Dashboard
3. Look for the "Heatmap" section
4. Red/Orange areas = High demand
5. Yellow areas = Medium demand
6. Green areas = Low demand

**Benefits:**
✓ Find high-demand areas quickly
✓ Reduce idle time between rides
✓ Increase your daily earnings
✓ Plan your route efficiently

**Pro Tips:**
- Check the heatmap during peak hours (8-10 AM, 5-8 PM)
- Position yourself in high-demand areas
- Monitor demand changes throughout the day
- Combine with your local knowledge for best results

Start using the heatmap today and boost your earnings!

Happy Driving!
D-Drive Team`,
                timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
                read: true
            },
            '6': {
                id: '6',
                type: 'warning',
                title: 'Low Acceptance Rate',
                message: 'Your acceptance rate has dropped to 85%. Maintain above 90% for better earnings.',
                fullContent: `Acceptance Rate Alert ⚠️

**Current Status:**
Your acceptance rate has dropped to **85%**, which is below our recommended threshold of 90%.

**What is Acceptance Rate?**
Acceptance rate is the percentage of ride requests you accept out of all requests sent to you.

**Current Performance:**
- Acceptance Rate: 85%
- Recommended: 90% or above
- Requests Sent: 100
- Requests Accepted: 85
- Requests Declined: 15

**Why It Matters:**
✗ Lower priority for ride requests
✗ Reduced visibility to passengers
✗ May affect eligibility for bonuses
✗ Could impact your overall rating

**How to Improve:**
1. Accept more ride requests when online
2. Only go online when you're ready to drive
3. Avoid declining short-distance trips
4. Plan your availability better

**Tips:**
- Set your status to offline during breaks
- Accept requests promptly
- Maintain a 90%+ acceptance rate for best results
- Contact support if you're facing technical issues

We believe in you! Let's get that acceptance rate back up.

D-Drive Team`,
                timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
                read: true
            },
            '7': {
                id: '7',
                type: 'earnings',
                title: 'Weekly Earnings Summary',
                message: 'You earned ₹8,500 this week! Keep up the great work.',
                fullContent: `Weekly Earnings Report 📊

**Congratulations!**
You had an excellent week with total earnings of **₹8,500**!

**This Week's Performance:**
- Total Earnings: ₹8,500
- Total Trips: 42
- Average per Trip: ₹202
- Online Hours: 38 hours
- Hourly Rate: ₹224/hour

**Daily Breakdown:**
- Monday: ₹1,200 (6 trips)
- Tuesday: ₹1,450 (7 trips)
- Wednesday: ₹1,100 (5 trips)
- Thursday: ₹1,350 (6 trips)
- Friday: ₹1,600 (8 trips)
- Saturday: ₹1,800 (10 trips)

**Comparison:**
- Last Week: ₹7,200
- Improvement: +18% 📈
- Monthly Average: ₹7,800

**Top Performing Days:**
🥇 Saturday: ₹1,800
🥈 Friday: ₹1,600
🥉 Tuesday: ₹1,450

**Insights:**
- Weekend earnings were strong
- Consistent performance throughout the week
- Above average hourly rate

Keep up the excellent work! Your dedication is paying off.

D-Drive Team`,
                timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                read: true,
                actionUrl: '/driver/earnings',
                metadata: {
                    amount: '₹8,500'
                }
            },
            '8': {
                id: '8',
                type: 'trip',
                title: 'Long Trip Bonus',
                message: 'You completed a long-distance trip and earned a bonus of ₹150!',
                fullContent: `Long Distance Bonus Earned! 🎉

**Congratulations!**
You've earned a special bonus for completing a long-distance trip!

**Trip Details:**
- Trip ID: #TRP${Math.floor(Math.random() * 10000)}
- Distance: 45 km
- Duration: 1 hour 15 minutes
- Base Fare: ₹850
- Long Distance Bonus: ₹150
- **Total Earnings: ₹1,000**

**Route:**
Pickup: Hyderabad Airport
Drop-off: Warangal

**Why You Earned This Bonus:**
Long-distance trips (over 40 km) qualify for special bonuses to reward drivers for extended journeys.

**Bonus Breakdown:**
- Distance Bonus: ₹100
- Time Bonus: ₹50
- Total Bonus: ₹150

**Keep It Up!**
Complete more long-distance trips to earn additional bonuses and increase your earnings.

Great job on this trip!

D-Drive Team`,
                timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
                read: true,
                metadata: {
                    amount: '₹150',
                    tripId: `TRP${Math.floor(Math.random() * 10000)}`
                }
            },
            '9': {
                id: '9',
                type: 'success',
                title: 'Milestone Achieved',
                message: 'Congratulations! You have completed 100 trips. Keep driving!',
                fullContent: `🎊 Milestone Achievement: 100 Trips! 🎊

**Congratulations!**
You've reached an incredible milestone - **100 completed trips**!

**Your Journey So Far:**
- Total Trips: 100
- Total Earnings: ₹18,500
- Average Rating: 4.8 ⭐
- Member Since: ${new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toLocaleDateString()}
- Days Active: 60

**Achievement Unlocked:**
🏆 Century Driver Badge
✓ Added to your profile
✓ Visible to passengers
✓ Shows your experience and reliability

**Special Reward:**
As a token of appreciation, you've earned:
- Bonus: ₹500
- Priority Support Access
- Exclusive Driver Benefits

**What's Next?**
- Next Milestone: 250 trips
- Reward: ₹1,000 bonus + Premium Badge
- Keep maintaining your excellent service!

**Your Stats:**
- 5-Star Ratings: 78%
- On-Time Pickups: 95%
- Completion Rate: 98%
- Acceptance Rate: 92%

Thank you for being a dedicated D-Drive partner. Here's to many more successful trips!

Congratulations once again!

D-Drive Team`,
                timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
                read: true
            },
            '10': {
                id: '10',
                type: 'info',
                title: 'Peak Hours Alert',
                message: 'Peak hours are from 8 AM - 10 AM and 5 PM - 8 PM. Plan your schedule accordingly.',
                fullContent: `Peak Hours Guide 📅

**Maximize Your Earnings!**

Based on data analysis, here are the peak demand hours in your area:

**Morning Peak:**
🌅 8:00 AM - 10:00 AM
- Office commute time
- High demand for airport rides
- Average surge: 1.5x

**Evening Peak:**
🌆 5:00 PM - 8:00 PM
- Return commute time
- Shopping and dining trips
- Average surge: 1.8x

**Additional High-Demand Times:**
- Friday & Saturday nights (9 PM - 12 AM)
- Sunday mornings (10 AM - 12 PM)
- Public holidays

**Strategic Tips:**
1. **Position Yourself Early**
   - Be in high-demand areas 15 minutes before peak hours
   - Common hotspots: Business districts, malls, metro stations

2. **Stay Online Longer**
   - Peak hours offer 40% more earnings
   - Back-to-back rides are common

3. **Plan Your Breaks**
   - Take breaks during off-peak hours (11 AM - 4 PM)
   - Maximize availability during peaks

4. **Monitor Surge Pricing**
   - Accept surge rides for higher earnings
   - Surge multipliers can reach 2.5x during extreme demand

**This Week's Forecast:**
- Monday-Friday: Normal peak patterns
- Saturday: Extended evening peak (5 PM - 10 PM)
- Sunday: Moderate demand

Plan your schedule around these peak hours to maximize your daily earnings!

Happy Driving!
D-Drive Team`,
                timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
                read: true
            },
            '11': {
                id: '11',
                type: 'warning',
                title: 'Vehicle Insurance Expiring',
                message: 'Your vehicle insurance will expire in 15 days. Please renew to continue driving.',
                fullContent: `⚠️ Urgent: Vehicle Insurance Renewal Required

**Important Notice:**
Your vehicle insurance is expiring soon. Immediate action is required to continue driving with D-Drive.

**Insurance Details:**
- Policy Number: INS-****9012
- Insurance Provider: HDFC ERGO
- Issue Date: ${new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toLocaleDateString()}
- Expiry Date: ${new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toLocaleDateString()}
- **Days Remaining: 15 days**

**Critical Information:**
🚫 You cannot drive without valid insurance
🚫 Driving without insurance is illegal
🚫 Your account will be suspended after expiry
🚫 No rides can be accepted without valid insurance

**Action Required:**
1. **Renew Your Insurance**
   - Contact your insurance provider
   - Or purchase new policy online
   - Ensure comprehensive coverage

2. **Upload New Policy**
   - Go to Driver Profile → Documents
   - Upload insurance certificate
   - Include all required pages

3. **Verification**
   - Our team will verify within 24 hours
   - You'll receive confirmation notification
   - Account will remain active

**Recommended Providers:**
- HDFC ERGO
- ICICI Lombard
- Bajaj Allianz
- National Insurance

**Need Help?**
Contact our support team for:
- Insurance provider recommendations
- Document upload assistance
- Policy verification status

**Timeline:**
- Day 15: This notification
- Day 10: Reminder notification
- Day 5: Final warning
- Day 0: Account suspension

Don't wait until the last minute. Renew your insurance today!

D-Drive Support Team`,
                timestamp: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
                read: true,
                actionUrl: '/driver/documents',
                metadata: {
                    documentType: 'Vehicle Insurance'
                }
            },
            '12': {
                id: '12',
                type: 'earnings',
                title: 'Referral Bonus Credited',
                message: 'You earned ₹500 referral bonus for inviting a new driver!',
                fullContent: `Referral Bonus Credited! 💰

**Congratulations!**
Your referral bonus has been successfully credited to your account!

**Referral Details:**
- Referred Driver: Rajesh Kumar
- Driver ID: DRV-${Math.floor(Math.random() * 1000)}
- Registration Date: ${new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
- Bonus Amount: ₹500
- Status: ✅ Credited

**How It Works:**
You earn ₹500 for each driver you refer who:
1. Completes registration
2. Uploads all required documents
3. Gets verified
4. Completes 10 trips

**Your Referral Stats:**
- Total Referrals: 3
- Active Drivers: 2
- Total Bonus Earned: ₹1,500
- Pending Referrals: 1

**Earn More:**
Share your referral code with friends and family:
**Your Referral Code: DRV001REF**

**Referral Benefits:**
- ₹500 per successful referral
- No limit on referrals
- Bonus credited within 24 hours
- Track referrals in your profile

**How to Share:**
1. Go to Driver Profile
2. Click on "Refer & Earn"
3. Share your unique code
4. Track your referrals

**Next Bonus:**
You have 1 pending referral. Once they complete 10 trips, you'll earn another ₹500!

Keep referring and keep earning!

Thank you for growing the D-Drive community!

D-Drive Team`,
                timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
                read: true,
                metadata: {
                    amount: '₹500'
                }
            }
        };

        return dummyNotifications[notificationId] || {
            id: notificationId,
            type: 'info',
            title: 'Notification',
            message: 'Notification details',
            fullContent: 'Full notification content not available.',
            timestamp: new Date().toISOString(),
            read: false
        };
    };

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this notification?')) return;

        try {
            await fetch(`http://127.0.0.1:4000/api/driver/notifications/${id}`, {
                method: 'DELETE'
            });
            router.push('/driver/notifications');
        } catch (error) {
            console.error('Failed to delete notification:', error);
            router.push('/driver/notifications');
        }
    };

    const getNotificationIcon = (type: string) => {
        switch (type) {
            case 'earnings': return IndianRupee;
            case 'trip': return MapPin;
            case 'document': return FileText;
            case 'success': return Check;
            case 'warning': return AlertCircle;
            default: return Info;
        }
    };

    const getNotificationColor = (type: string) => {
        switch (type) {
            case 'earnings': return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400';
            case 'trip': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
            case 'document': return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400';
            case 'success': return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
            case 'warning': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
            default: return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400';
        }
    };

    const getTimeAgo = (timestamp: string) => {
        const now = new Date();
        const time = new Date(timestamp);
        const diff = now.getTime() - time.getTime();

        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 60) return `${minutes} minutes ago`;
        if (hours < 24) return `${hours} hours ago`;
        if (days === 1) return 'Yesterday';
        return `${days} days ago`;
    };

    if (loading) {
        return (
            <DriverLayout>
                <div className="h-full flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-12 h-12 border-3 border-emerald-200 dark:border-emerald-700 border-t-emerald-600 rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">Loading notification...</p>
                    </div>
                </div>
            </DriverLayout>
        );
    }

    if (!notification) {
        return (
            <DriverLayout>
                <div className="h-full flex items-center justify-center">
                    <div className="text-center">
                        <Info size={48} className="mx-auto mb-4 text-slate-300 dark:text-slate-700" />
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Notification not found</h3>
                        <button
                            onClick={() => router.push('/driver/notifications')}
                            className="px-4 py-2 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold text-sm transition-colors"
                        >
                            Back to Notifications
                        </button>
                    </div>
                </div>
            </DriverLayout>
        );
    }

    const Icon = getNotificationIcon(notification.type);

    return (
        <DriverLayout>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => router.push('/driver/notifications')}
                            className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                        >
                            <ArrowLeft size={20} />
                            <span className="text-sm font-semibold">Back to Notifications</span>
                        </button>
                        <button
                            onClick={handleDelete}
                            className="px-3 py-1.5 rounded-lg bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-700 dark:text-red-400 text-xs font-medium flex items-center gap-1 transition-colors"
                        >
                            <Trash2 size={14} />
                            Delete
                        </button>
                    </div>
                </div>

                <div className="max-w-3xl mx-auto p-5">
                    {/* Notification Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
                        {/* Header Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-start gap-4">
                                <div className={`w-14 h-14 rounded-lg ${getNotificationColor(notification.type)} flex items-center justify-center flex-shrink-0`}>
                                    <Icon size={24} />
                                </div>
                                <div className="flex-1">
                                    <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                        {notification.title}
                                    </h1>
                                    <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                                        <div className="flex items-center gap-1">
                                            <Clock size={12} />
                                            <span>{getTimeAgo(notification.timestamp)}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Calendar size={12} />
                                            <span>{new Date(notification.timestamp).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Metadata Section */}
                        {notification.metadata && Object.keys(notification.metadata).length > 0 && (
                            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {notification.metadata.amount && (
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Amount</p>
                                            <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                                                {notification.metadata.amount}
                                            </p>
                                        </div>
                                    )}
                                    {notification.metadata.location && (
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Location</p>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                {notification.metadata.location}
                                            </p>
                                        </div>
                                    )}
                                    {notification.metadata.tripId && (
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Trip ID</p>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                {notification.metadata.tripId}
                                            </p>
                                        </div>
                                    )}
                                    {notification.metadata.rating && (
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Rating</p>
                                            <p className="text-sm font-semibold text-yellow-600 dark:text-yellow-400">
                                                {'⭐'.repeat(notification.metadata.rating)}
                                            </p>
                                        </div>
                                    )}
                                    {notification.metadata.documentType && (
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Document</p>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                {notification.metadata.documentType}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Content Section */}
                        <div className="p-6">
                            <div className="prose prose-sm dark:prose-invert max-w-none">
                                <div className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                                    {notification.fullContent}
                                </div>
                            </div>
                        </div>

                        {/* Action Section */}
                        {notification.actionUrl && (
                            <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                                <a
                                    href={notification.actionUrl}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold text-sm transition-colors"
                                >
                                    View Details
                                    <ArrowLeft size={16} className="rotate-180" />
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DriverLayout>
    );
}
