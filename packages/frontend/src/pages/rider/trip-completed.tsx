<<<<<<< HEAD
import React from 'react';
import { Home } from 'lucide-react';
import { CompletionHeader } from '@/components/rider/trip-completed/CompletionHeader';
import { FareBreakdown } from '@/components/rider/trip-completed/FareBreakdown';
import { PaymentSection } from '@/components/rider/trip-completed/PaymentSection';
import { RateDriver } from '@/components/rider/trip-completed/RateDriver';

// --- Brand Colors ---
const COLORS = {
    lightGray: '#F4F4F4',
    textGray: '#6B7280',
};

// --- Interfaces ---
interface TripDetails {
    id: string;
    date: string;
    driverName: string;
    vehicle: string;
    total: string;
    baseFare: string;
    distanceCharge: string;
    timeCharge: string;
    serviceFee: string;
    paymentMethod: string;
}

// Mock Data
const MOCK_TRIP: TripDetails = {
    id: 'TRIP-12345',
    date: 'Mon, 12 Aug - 10:30 AM',
    driverName: 'Michael R.',
    vehicle: 'Toyota Prius (White)',
    total: '350',
    baseFare: '50',
    distanceCharge: '200',
    timeCharge: '70',
    serviceFee: '30',
    paymentMethod: 'Visa •••• 4242',
};

import { PageContainer } from '@/components/shared/PageContainer';

export default function TripCompletedPage() {
    return (
        <PageContainer
            className="flex justify-center items-start pt-8 pb-12"
        >
            <div className="w-full flex flex-col items-center">

                {/* 1. Completion Animation */}
                <CompletionHeader />

                {/* 2. Fare Breakdown */}
                <FareBreakdown
                    total={MOCK_TRIP.total}
                    baseFare={MOCK_TRIP.baseFare}
                    distanceCharge={MOCK_TRIP.distanceCharge}
                    timeCharge={MOCK_TRIP.timeCharge}
                    serviceFee={MOCK_TRIP.serviceFee}
                />

                {/* 3. Payment Status & Receipt */}
                <PaymentSection
                    method={MOCK_TRIP.paymentMethod}
                    onDownloadReceipt={() => alert("Receipt Downloaded")}
                />

                {/* 4. Rate Driver UI */}
                <RateDriver
                    driverName={MOCK_TRIP.driverName}
                    onSubmit={(rating, feedback) => alert(`Rating: ${rating}, Feedback: ${feedback}`)}
                />

                {/* Bottom Action */}
                <button
                    className="mt-4 text-sm font-semibold flex items-center gap-2 hover:underline animate-in fade-in duration-1000 delay-500"
                    style={{ color: COLORS.textGray }}
                    onClick={() => window.location.href = '/'}
                >
                    <Home size={16} />
                    Back to Home
                </button>
            </div>
        </PageContainer >
=======
import React, { useState } from 'react';
import { BRAND_COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS, TRANSITIONS } from '../../styles/brand-colors';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';



const StarRating = ({ rating, onChange }: { rating: number; onChange: (r: number) => void }) => {
    return (
        <div className="star-rating">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    onClick={() => onChange(star)}
                    className={`star-btn ${star <= rating ? 'active' : ''}`}
                    aria-label={`Rate ${star} stars`}
                >
                    <svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="star-icon"
                    >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                </button>
            ))}
            <style jsx>{`
        .star-rating {
          display: flex;
          gap: ${SPACING.sm};
          justify-content: center;
          margin: ${SPACING.md} 0;
        }
        .star-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          transition: transform ${TRANSITIONS.fast};
          color: ${BRAND_COLORS.inputBorder};
        }
        .star-btn:hover {
          transform: scale(1.1);
        }
        .star-btn.active {
          color: ${BRAND_COLORS.warning};
          fill: ${BRAND_COLORS.warning};
        }
        .star-btn.active .star-icon {
            fill: ${BRAND_COLORS.warning};
        }
      `}</style>
        </div>
    );
};


const CheckCircleIcon = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke={BRAND_COLORS.tealGreen} strokeWidth="2" />
        <path d="M8 12L11 15L16 9" stroke={BRAND_COLORS.tealGreen} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const DownloadIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
);

const UserIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
    </svg>
);

const CarIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="22" height="13" rx="2" ry="2"></rect>
        <line x1="16" y1="21" x2="16" y2="16"></line>
        <line x1="8" y1="21" x2="8" y2="16"></line>
        <line x1="4" y1="8" x2="20" y2="8"></line>
    </svg>
);

const CreditCardIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
        <line x1="1" y1="10" x2="23" y2="10"></line>
    </svg>
);

const CheckIconSmall = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);




export default function TripCompletedPage() {
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [downloadState, setDownloadState] = useState<'idle' | 'loading' | 'success'>('idle');

    const QUICK_TAGS = ['Polite', 'Safe Driving', 'Clean Car', 'On Time', 'Good Music'];

    const toggleTag = (tag: string) => {
        setSelectedTags(prev =>
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    };


    const tripDetails = {
        total: '255.50',
        baseFare: '50.00',
        distance: '125.50',
        time: '45.00',
        serviceFee: '35.00',
        paymentMethod: 'Visa ending in 4242',
        driverName: 'Michael',
        vehicle: 'Toyota Camry • CRN 1234',
        date: 'Mon, Dec 8 • 11:23 AM',
    };

    const handleDownloadReceipt = () => {
        if (downloadState !== 'idle') return;
        setDownloadState('loading');
        setTimeout(() => {
            setDownloadState('success');
            setTimeout(() => setDownloadState('idle'), 2000);
        }, 1500);
    };

    const handleSubmitRating = () => {
        alert(`Rating: ${rating}, Feedback: ${feedback}`);
    };

    return (
        <div className="page-container">
            <main className="content">


                <div className="header-section fade-in">
                    <div className="icon-container">
                        <div className="success-animation">
                            <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                                <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
                                <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
                            </svg>
                            <div className="ripple"></div>
                            <div className="ripple delayed"></div>
                        </div>
                    </div>
                    <h1>Trip Completed</h1>
                    <p className="subtitle">You arrived at your destination</p>
                </div>

                <Card className="fare-card slide-up-1">
                    <div className="total-section">
                        <div className="total-label-group">
                            <span className="label">Total Fare</span>
                            <span className="sub-label">Including taxes & fees</span>
                        </div>
                        <span className="amount">₹{tripDetails.total}</span>
                    </div>

                    <div className="divider-dashed" />

                    <div className="breakdown-list">
                        <div className="item">
                            <span className="item-label">Base Fare</span>
                            <span className="item-value">₹{tripDetails.baseFare}</span>
                        </div>
                        <div className="item">
                            <span className="item-label">Distance <span className="item-meta">(5.2 km)</span></span>
                            <span className="item-value">₹{tripDetails.distance}</span>
                        </div>
                        <div className="item">
                            <span className="item-label">Time <span className="item-meta">(15 min)</span></span>
                            <span className="item-value">₹{tripDetails.time}</span>
                        </div>
                        <div className="item">
                            <span className="item-label">Service Fee</span>
                            <span className="item-value">₹{tripDetails.serviceFee}</span>
                        </div>
                        <div className="item highlight">
                            <span className="item-label">Trip Savings</span>
                            <span className="item-value positive">-₹2.00</span>
                        </div>
                    </div>
                </Card>


                <div className="payment-card slide-up-2">
                    <div className="payment-left">
                        <div className="payment-icon-bg">
                            <CreditCardIcon />
                        </div>
                        <div className="payment-details">
                            <span className="payment-label">Payment</span>
                            <div className="payment-method-row">
                                <span className="method-text">{tripDetails.paymentMethod}</span>
                                <span className="status-badge">
                                    <CheckIconSmall /> Paid
                                </span>
                            </div>
                        </div>
                    </div>

                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={handleDownloadReceipt}
                        className={`receipt-btn ${downloadState}`}
                        disabled={downloadState !== 'idle'}
                    >
                        {downloadState === 'loading' ? (
                            <span className="spinner"></span>
                        ) : downloadState === 'success' ? (
                            <><CheckIconSmall /> Saved</>
                        ) : (
                            <><DownloadIcon /> Receipt</>
                        )}
                    </Button>
                </div>


                <div className="rating-section slide-up-3">
                    <div className="driver-header">
                        <div className="avatar-placeholder">
                            <span className="avatar-text">M</span>
                        </div>
                        <div className="driver-info">
                            <h3>{tripDetails.driverName}</h3>
                            <p className="vehicle-info">{tripDetails.vehicle}</p>
                        </div>
                        <div className="ride-meta">
                            <span className="ride-date">{tripDetails.date}</span>
                        </div>
                    </div>

                    <div className="divider-sm" />

                    <h4 className="rate-title">How was your ride?</h4>
                    <p className="rate-subtitle">Your feedback helps us improve.</p>

                    <StarRating rating={rating} onChange={setRating} />

                    {
                        rating > 0 && (
                            <div className="tags-container fade-in">
                                {QUICK_TAGS.map(tag => (
                                    <button
                                        key={tag}
                                        onClick={() => toggleTag(tag)}
                                        className={`tag-btn ${selectedTags.includes(tag) ? 'selected' : ''}`}
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        )
                    }

                    <textarea
                        className="feedback-input"
                        placeholder="Other comments (optional)..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        rows={3}
                    />

                    <Button fullWidth onClick={handleSubmitRating} disabled={rating === 0} size="lg">
                        Submit Rating
                    </Button>
                </div >

            </main >

            <style jsx>{`
        .page-container {
          min-height: 100vh;
          background-color: ${BRAND_COLORS.lightGray};
          display: flex;
          justify-content: center;
          padding: ${SPACING.lg} ${SPACING.md};
          font-family: ${TYPOGRAPHY.fontFamily.sans};
        }

        .content {
          width: 100%;
          max-width: 480px; /* Mobile-first constrained width */
          display: flex;
          flex-direction: column;
          gap: ${SPACING.lg};
        }

        /* HEADER */
        .header-section {
          text-align: center;
          margin-bottom: ${SPACING.sm};
        }
        
        .icon-container {
            margin-bottom: ${SPACING.lg};
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100px; /* Allocated space for animation */
        }

        /* SUCCESS ANIMATION */
        .success-animation {
            position: relative;
            width: 80px;
            height: 80px;
        }

        .checkmark {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            display: block;
            stroke-width: 2.5;
            stroke: ${BRAND_COLORS.white};
            stroke-miterlimit: 10;
            box-shadow: inset 0px 0px 0px ${BRAND_COLORS.tealGreen};
            animation: fill .4s ease-in-out .4s forwards, scale .3s ease-in-out .9s both;
            position: relative;
            z-index: 10;
        }

        .checkmark-circle {
            stroke-dasharray: 166;
            stroke-dashoffset: 166;
            stroke-width: 2.5;
            stroke-miterlimit: 10;
            stroke: ${BRAND_COLORS.tealGreen};
            fill: none;
            animation: stroke .6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .checkmark-check {
            transform-origin: 50% 50%;
            stroke-dasharray: 48;
            stroke-dashoffset: 48;
            animation: stroke .3s cubic-bezier(0.65, 0, 0.45, 1) .8s forwards;
        }

        /* RIPPLE EFFECT */
        .ripple {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 80px;
            height: 80px;
            border-radius: 50%;
            border: 2px solid ${BRAND_COLORS.tealGreen};
            opacity: 0;
            z-index: 1;
            animation: ripple 1.5s cubic-bezier(0.4, 0, 0.2, 1) 0.6s infinite;
        }

        .ripple.delayed {
            animation-delay: 0.9s;
        }

        @keyframes stroke {
            100% { stroke-dashoffset: 0; }
        }

        @keyframes scale {
            0%, 100% { transform: none; }
            50% { transform: scale3d(1.1, 1.1, 1); }
        }

        @keyframes fill {
            100% { box-shadow: inset 0px 0px 0px 50px ${BRAND_COLORS.tealGreen}; }
        }

        @keyframes ripple {
            0% {
                width: 80px;
                height: 80px;
                opacity: 0.6;
                border-width: 2px;
            }
            100% {
                width: 140px;
                height: 140px;
                opacity: 0;
                border-width: 0px;
            }
        }

        h1 {
          font-size: ${TYPOGRAPHY.h1.size};
          font-weight: ${TYPOGRAPHY.h1.weight};
          color: ${BRAND_COLORS.black};
          margin: 0 0 ${SPACING.xs} 0;
          opacity: 0;
          animation: fadeInUp .5s ease-out 1s forwards; /* Delayed after icon */
        }

        .subtitle {
          color: ${BRAND_COLORS.mediumGray};
          font-size: ${TYPOGRAPHY.body.size};
          margin: 0;
          opacity: 0;
          animation: fadeInUp .5s ease-out 1.1s forwards;
        }

        /* FARE CARD */
        .fare-card {
            background: ${BRAND_COLORS.white};
            padding: ${SPACING.lg} !important;
            border-radius: ${BORDER_RADIUS.lg} !important;
            box-shadow: ${SHADOWS.card} !important;
            border: 1px solid ${BRAND_COLORS.border};
        }

        .total-section {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: ${SPACING.lg};
        }
        
        .total-label-group {
            display: flex;
            flex-direction: column;
        }

        .total-section .label {
            font-weight: ${TYPOGRAPHY.fontWeight.bold};
            color: ${BRAND_COLORS.black};
            font-size: ${TYPOGRAPHY.h2.size};
        }

        .total-section .sub-label {
            font-size: ${TYPOGRAPHY.caption.size};
            color: ${BRAND_COLORS.mediumGray};
            margin-top: 2px;
        }

        .total-section .amount {
            font-weight: ${TYPOGRAPHY.fontWeight.bold};
            color: ${BRAND_COLORS.deepBlue};
            font-size: ${TYPOGRAPHY.h1.size};
        }

        .divider-dashed {
            height: 1px;
            border-bottom: 2px dashed ${BRAND_COLORS.border};
            margin: ${SPACING.md} 0 ${SPACING.lg} 0;
            opacity: 0.6;
        }

        .breakdown-list {
            display: flex;
            flex-direction: column;
            gap: ${SPACING.md};
        }

        .breakdown-list .item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: ${TYPOGRAPHY.body.size};
            color: ${BRAND_COLORS.darkGray};
        }

        .item-meta {
            color: ${BRAND_COLORS.mediumGray};
            font-size: ${TYPOGRAPHY.caption.size};
            margin-left: 4px;
        }

        .item-value {
            font-weight: ${TYPOGRAPHY.fontWeight.medium};
            color: ${BRAND_COLORS.black};
            font-variant-numeric: tabular-nums;
        }

        .item.highlight {
            color: ${BRAND_COLORS.tealGreen};
        }

        .item-value.positive {
            color: ${BRAND_COLORS.tealGreen};
            font-weight: ${TYPOGRAPHY.fontWeight.bold};
        }

        /* PAYMENT CARD */
        .payment-card {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: ${BRAND_COLORS.white};
            padding: ${SPACING.md} ${SPACING.lg};
            border-radius: ${BORDER_RADIUS.lg};
            box-shadow: ${SHADOWS.sm};
            border: 1px solid ${BRAND_COLORS.border};
        }

        .payment-left {
            display: flex;
            align-items: center;
            gap: ${SPACING.md};
        }

        .payment-icon-bg {
            width: 40px;
            height: 40px;
            border-radius: ${BORDER_RADIUS.md};
            background-color: ${BRAND_COLORS.lightGray};
            display: flex;
            align-items: center;
            justify-content: center;
            color: ${BRAND_COLORS.darkGray};
        }

        .payment-details {
            display: flex;
            flex-direction: column;
        }

        .payment-label {
            font-size: ${TYPOGRAPHY.caption.size};
            color: ${BRAND_COLORS.mediumGray};
            text-transform: uppercase;
            letter-spacing: 0.5px;
            font-weight: ${TYPOGRAPHY.fontWeight.semibold};
        }

        .payment-method-row {
            display: flex;
            align-items: center;
            gap: ${SPACING.sm};
        }

        .method-text {
            font-weight: ${TYPOGRAPHY.fontWeight.bold};
            color: ${BRAND_COLORS.black};
            font-size: ${TYPOGRAPHY.body.size};
        }

        .status-badge {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            background-color: #ECFDF5; /* Light green bg */
            color: ${BRAND_COLORS.tealGreen};
            font-size: 11px;
            padding: 2px 6px;
            border-radius: ${BORDER_RADIUS.full};
            font-weight: ${TYPOGRAPHY.fontWeight.bold};
            text-transform: uppercase;
        }
        
        .receipt-btn {
            background-color: transparent !important;
            border: 1px solid ${BRAND_COLORS.border} !important;
            color: ${BRAND_COLORS.darkGray} !important;
            min-width: 100px;
            transition: all ${TRANSITIONS.normal};
        }

        .receipt-btn:hover:not(:disabled) {
            background-color: ${BRAND_COLORS.lightGray} !important;
            border-color: ${BRAND_COLORS.darkGray} !important;
        }

        .receipt-btn.success {
            background-color: #ECFDF5 !important;
            border-color: ${BRAND_COLORS.tealGreen} !important;
            color: ${BRAND_COLORS.tealGreen} !important;
        }

        .spinner {
            width: 14px;
            height: 14px;
            border: 2px solid ${BRAND_COLORS.inputBorder};
            border-top-color: ${BRAND_COLORS.deepBlue};
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        /* RATING */
        
        /* RATING */
        .rating-section {
            background: ${BRAND_COLORS.white};
            padding: ${SPACING.lg};
            border-radius: ${BORDER_RADIUS.lg};
            box-shadow: ${SHADOWS.card};
        }
        
        .driver-header {
            display: flex;
            align-items: center;
            gap: ${SPACING.md};
            margin-bottom: ${SPACING.md};
            text-align: left;
        }

        .avatar-placeholder {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background-color: ${BRAND_COLORS.lightGray};
            display: flex;
            align-items: center;
            justify-content: center;
            color: ${BRAND_COLORS.deepBlue};
            font-weight: ${TYPOGRAPHY.fontWeight.bold};
            font-size: ${TYPOGRAPHY.h2.size};
            border: 2px solid ${BRAND_COLORS.border};
        }

        .driver-info {
            flex: 1;
        }

        .driver-info h3 {
            margin: 0;
            font-size: ${TYPOGRAPHY.h3.size};
            color: ${BRAND_COLORS.black};
            font-weight: ${TYPOGRAPHY.fontWeight.bold};
        }

        .vehicle-info {
            margin: 0;
            color: ${BRAND_COLORS.mediumGray};
            font-size: ${TYPOGRAPHY.bodySmall.size};
        }

        .ride-meta {
            text-align: right;
        }

        .ride-date {
            font-size: ${TYPOGRAPHY.caption.size};
            color: ${BRAND_COLORS.lightTextGray};
        }

        .divider-sm {
            height: 1px;
            background-color: ${BRAND_COLORS.lightGray};
            margin: ${SPACING.md} 0;
            width: 100%;
        }

        .rate-title {
            text-align: center;
            font-size: ${TYPOGRAPHY.h2.size};
            color: ${BRAND_COLORS.black};
            margin: 0 0 ${SPACING.xs} 0;
            font-weight: ${TYPOGRAPHY.fontWeight.semibold};
        }

        .rate-subtitle {
            text-align: center;
            color: ${BRAND_COLORS.mediumGray};
            font-size: ${TYPOGRAPHY.bodySmall.size};
            margin-bottom: ${SPACING.sm};
        }

        .tags-container {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: ${SPACING.sm};
            margin-bottom: ${SPACING.md};
        }

        .tag-btn {
            background: ${BRAND_COLORS.lightGray};
            border: 1px solid transparent;
            border-radius: ${BORDER_RADIUS.full};
            padding: 6px 12px;
            font-size: ${TYPOGRAPHY.caption.size};
            cursor: pointer;
            color: ${BRAND_COLORS.darkGray};
            transition: all ${TRANSITIONS.fast};
        }

        .tag-btn:hover {
            background: ${BRAND_COLORS.border};
        }

        .tag-btn.selected {
            background: #ECFDF5;
            color: ${BRAND_COLORS.tealGreen};
            border-color: ${BRAND_COLORS.tealGreen};
            font-weight: ${TYPOGRAPHY.fontWeight.semibold};
        }

        .feedback-input {
            width: 100%;
            border: 1px solid ${BRAND_COLORS.inputBorder};
            border-radius: ${BORDER_RADIUS.md};
            padding: ${SPACING.md};
            margin-bottom: ${SPACING.lg};
            font-family: inherit;
            resize: vertical;
            outline: none;
            transition: border-color ${TRANSITIONS.normal};
            background-color: ${BRAND_COLORS.lightGray};
        }
        
        .feedback-input:focus {
            background-color: ${BRAND_COLORS.white};
            border-color: ${BRAND_COLORS.deepBlue};
        }

        /* ANIMATIONS */
        @keyframes fadeInUp {
            from { transform: translateY(10px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }

        .fade-in { animation: fadeIn 0.6s ease-out; }
        .slide-up-1 { animation: slideUp 0.5s ease-out 1.2s backwards; }
        .slide-up-2 { animation: slideUp 0.5s ease-out 1.3s backwards; }
        .slide-up-3 { animation: slideUp 0.5s ease-out 1.4s backwards; }

      `}</style>
        </div>
>>>>>>> origin/feature/all-ui-updates
    );
}
