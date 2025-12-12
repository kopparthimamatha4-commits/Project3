import React, { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import {
    MapPin, Phone, MessageSquare, Star, User, X, ShieldCheck,
    Navigation2, Clock, ThumbsUp, Send, Share2, Info, Bell, CheckCircle
} from 'lucide-react';

// --- Types ---
type TripState = 'pickup' | 'boarding' | 'ongoing' | 'end';

// --- Toast Notification Component ---
const NotificationToast = ({ message, visible }: { message: string, visible: boolean }) => (
    <div className={`fixed top-4 left-4 right-4 z-50 transition-all duration-700 cubic-bezier(0.34, 1.56, 0.64, 1) transform ${visible ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-24 opacity-0 scale-95'}`}>
        <div className="bg-white/95 backdrop-blur-xl shadow-2xl shadow-blue-900/10 border border-white/50 rounded-2xl p-4 flex items-center gap-4">
            <div className="bg-blue-600 text-white p-2.5 rounded-xl shadow-lg shadow-blue-600/20">
                <Bell size={20} fill="currentColor" />
            </div>
            <div>
                <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-0.5">LIVE STATUS UPDATE</h4>
                <p className="text-sm font-semibold text-slate-800">{message}</p>
            </div>
        </div>
    </div>
);

// --- 3D SVG Car Component (v2 - Fixed Orientation) ---
const ThreeDCar = () => (
    <div className="relative w-20 h-20 -mt-10 -ml-10 transition-transform duration-300 ease-linear">
        {/* Shadow - Long along X axis */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-8 bg-black/40 blur-lg rounded-full transform skew-x-12 translate-y-6"></div>

        {/* Isometric 3D Car SVG - FACING RIGHT (+X) */}
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl" style={{ filter: 'drop-shadow(0px 8px 8px rgba(0,0,0,0.25))' }}>
            <g transform="translate(100,100)"> {/* Centered, NO rotation (Face Right) */}
                {/* Chassis Shadow */}
                <path d="M-45,30 L45,30 L45,-30 L-45,-30 Z" fill="rgba(0,0,0,0.15)" transform="translate(4,8)" />

                {/* Wheels (Simple Cylinders) */}
                <rect x="-35" y="28" width="16" height="8" rx="3" fill="#0f172a" />
                <rect x="19" y="28" width="16" height="8" rx="3" fill="#0f172a" />
                <rect x="-35" y="-36" width="16" height="8" rx="3" fill="#0f172a" />
                <rect x="19" y="-36" width="16" height="8" rx="3" fill="#0f172a" />

                {/* Car Main Body (Blue Gradient) */}
                <path d="M-50,-28 L45,-28 Q50,-28 52,-23 L52,23 Q50,28 45,28 L-50,28 Q-55,28 -55,23 L-55,-23 Q-55,-28 -50,-28 Z" fill="#2563eb" />
                <path d="M-50,-28 L45,-28 L45,28 L-50,28 Z" fill="url(#carGradient)" opacity="0.9" />

                {/* Roof/Cabin */}
                <path d="M-20,-24 L25,-24 L32,-15 L32,15 L25,24 L-20,24 L-28,15 L-28,-15 Z" fill="#172554" />

                {/* Windshield (Front) */}
                <path d="M25,-24 L32,-15 L32,15 L25,24 Z" fill="#93c5fd" opacity="0.9" />

                {/* Rear Window */}
                <path d="M-20,-24 L-28,-15 L-28,15 L-20,24 Z" fill="#1e40af" />

                {/* Roof Top */}
                <rect x="-20" y="-23" width="45" height="46" rx="3" fill="#3b82f6" />

                {/* Headlights */}
                <circle cx="50" cy="-18" r="3.5" fill="#fef08a" filter="url(#glow)" />
                <circle cx="50" cy="18" r="3.5" fill="#fef08a" filter="url(#glow)" />

                {/* Bumper/Grill Detail */}
                <rect x="51" y="-12" width="2" height="24" rx="1" fill="#cbd5e1" />

                {/* Taxi Stripe/Detail */}
                <rect x="-10" y="-23" width="6" height="46" fill="#fbbf24" opacity="0.95" />
            </g>

            <defs>
                <linearGradient id="carGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1d4ed8" />
                    <stop offset="40%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#1e40af" />
                </linearGradient>
                <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
        </svg>
    </div>
);

// --- Components ---

const MockMap = ({ driverPos, tripState }: { driverPos: number, tripState: TripState }) => (
    <div className="fixed inset-0 w-full h-full bg-slate-100/50 overflow-hidden perspective-container">
        <style jsx>{`
      .perspective-container {
         perspective: 1200px;
         background: radial-gradient(circle at 50% 50%, #f1f5f9 0%, #cbd5e1 100%);
      }
      .map-plane {
         transform: rotateX(42deg) scale(1.4);
         transform-style: preserve-3d;
      }
    `}</style>

        <div className="map-plane absolute inset-0 w-full h-full">
            {/* Grid Texture */}
            <div className="absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage: 'linear-gradient(#64748b 1px, transparent 1px), linear-gradient(90deg, #64748b 1px, transparent 1px)',
                    backgroundSize: '80px 80px'
                }}>
            </div>

            {/* Soft Ambient Glows */}
            <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-blue-300/10 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-emerald-300/10 rounded-full blur-[100px]"></div>

            {/* 3D Road Container */}
            <div className="absolute top-1/2 left-0 w-full h-40 -translate-y-1/2 transform-style-3d">
                {/* Road Surface */}
                <div className="absolute inset-0 bg-slate-200 border-y-[12px] border-slate-300 shadow-xl origin-left" style={{ transform: 'translateZ(-2px)' }}></div>
                <div className="absolute inset-x-0 top-3 bottom-3 bg-white opacity-80 mix-blend-overlay"></div>

                {/* Lane Markings */}
                <div className="absolute top-1/2 left-0 w-full h-0 border-t-4 border-dashed border-slate-400/40 translate-y-[-14px]"></div>
                <div className="absolute top-1/2 left-0 w-full h-0 border-t-4 border-dashed border-slate-400/40 translate-y-[14px]"></div>

                {/* Active Path Line (Visual Only) */}
                {/* Active Path Line - Static Background */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                    <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="#94a3b8" strokeWidth="40" strokeLinecap="round" strokeDasharray="10 10" />
                </svg>
                {/* Future Path - Navigation Line Ahead of Car */}
                <div
                    className="absolute top-1/2 right-0 h-10 -translate-y-1/2 bg-blue-500/30 blur-sm transition-all duration-300 ease-linear rounded-l-full"
                    style={{ left: `${driverPos}%`, width: 'auto', right: 0 }}
                ></div>
                <div
                    className="absolute top-1/2 right-0 h-1 -translate-y-1/2 bg-blue-500/80 transition-all duration-300 ease-linear shadow-[0_0_15px_rgba(59,130,246,0.8)]"
                    style={{ left: `${driverPos}%`, width: 'auto', right: 0 }}
                ></div>
            </div>

            {/* Dynamic Markers */}
            {/* Pickup Marker (20%) */}
            <div className="absolute top-1/2 left-[20%] z-10" style={{ transform: 'translate(-50%, -50%) rotateX(-42deg)' }}>
                <div className="relative group flex flex-col items-center">
                    <div className="w-3 h-3 bg-slate-900 rounded-full ring-4 ring-white shadow-xl mb-1"></div>
                    <div className="w-1 h-8 bg-slate-900/20 rounded-full"></div>
                    {/* Floating Label */}
                    <div className="absolute -top-16 bg-white/95 px-3 py-1.5 rounded-xl shadow-xl border border-slate-100 flex flex-col items-center min-w-[80px] hover:scale-110 transition-transform">
                        <span className="text-[10px] uppercase font-bold text-slate-400 leading-none mb-0.5">Start</span>
                        <span className="text-xs font-bold text-slate-800">Pickup</span>
                        <div className="absolute -bottom-1.5 w-3 h-3 bg-white rotate-45"></div>
                    </div>
                </div>
            </div>

            {/* Dropoff Marker (80%) */}
            <div className="absolute top-1/2 left-[80%] z-10" style={{ transform: 'translate(-50%, -50%) rotateX(-42deg)' }}>
                <div className="relative group flex flex-col items-center">
                    <MapPin className="w-14 h-14 text-red-500 drop-shadow-2xl -mt-12 animate-bounce" fill="#ef4444" strokeWidth={1} />
                    <div className="w-8 h-2 bg-black/20 blur-sm rounded-full -mt-1"></div>
                    <div className="absolute -top-20 bg-red-500 text-white px-3 py-1.5 rounded-xl shadow-lg shadow-red-500/30 flex flex-col items-center min-w-[80px] hover:scale-110 transition-transform">
                        <span className="text-xs font-bold">Destination</span>
                        <div className="absolute -bottom-1 w-3 h-3 bg-red-500 rotate-45"></div>
                    </div>
                </div>
            </div>

            {/* The 3D Car Element */}
            <div
                className="absolute z-[100] will-change-transform" // Extreme Z-index
                style={{
                    top: '50%',
                    left: `${driverPos}%`,
                    transform: `translate(-50%, -50%) rotateX(-42deg) scale(1.3) translateZ(50px)` // Higher lift
                }}
            >
                <ThreeDCar />

                {/* Speech Bubble */}
                {tripState !== 'end' && (
                    <div className="absolute -top-20 -right-20 bg-white/95 backdrop-blur px-3 py-2 rounded-2xl rounded-bl-sm shadow-xl flex items-center gap-2 animate-bounce-custom border border-white/50">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh" className="w-7 h-7 rounded-full bg-slate-100 ring-2 ring-white" alt="driver" />
                        <div>
                            <p className="text-[9px] font-bold text-slate-400 uppercase leading-none mb-0.5">Status</p>
                            <p className="text-xs font-bold text-blue-600">
                                {tripState === 'pickup' ? 'Arriving...' : tripState === 'boarding' ? 'Picking Up' : 'En Route...'}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Front HUD Elements */}
        <div className="absolute top-safe-area pt-4 left-4 right-4 flex justify-between pointer-events-none z-50">
            <div className="bg-white/90 backdrop-blur-xl border border-white/50 px-4 py-2 rounded-full shadow-lg shadow-blue-900/5 flex items-center gap-2.5 pointer-events-auto">
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white"></span>
                </span>
                <span className="text-xs font-bold text-slate-700 tracking-wide">LIVE GPS • PRECISION</span>
            </div>
            <div className="flex gap-2 pointer-events-auto">
                <button className="bg-white/90 backdrop-blur-xl p-2.5 rounded-full shadow-lg shadow-blue-900/5 border border-white/50 text-slate-600 hover:text-blue-600 hover:bg-white active:scale-95 transition-all">
                    <ShieldCheck size={20} />
                </button>
                <button className="bg-white/90 backdrop-blur-xl p-2.5 rounded-full shadow-lg shadow-blue-900/5 border border-white/50 text-slate-600 hover:text-blue-600 hover:bg-white active:scale-95 transition-all">
                    <Navigation2 size={20} />
                </button>
            </div>
        </div>
    </div>
);

const TripProgress = ({ state, driverPos }: { state: TripState, driverPos: number }) => {
    // Map driverPos (20 -> 80) to Progress Width (0% -> 100%)
    const getProgressWidth = () => {
        if (state === 'pickup') return '0%';
        if (state === 'end') return '100%';

        // During active trip (20 to 80 range)
        const progress = ((driverPos - 20) / 60) * 100;
        return `${Math.max(0, Math.min(100, progress))}%`;
    };

    return (
        <div className="mb-8 relative px-2">
            {/* Background Line */}
            <div className="h-1.5 bg-slate-100 w-full absolute top-1/2 -translate-y-1/2 -z-10 rounded-full overflow-hidden">
                <div className="w-full h-full bg-slate-200/50"></div>
            </div>
            {/* Active Progress Line */}
            <div className={`h-1.5 bg-gradient-to-r from-blue-500 to-blue-600 absolute top-1/2 -translate-y-1/2 -z-10 rounded-full transition-all duration-300 ease-linear shadow-[0_0_12px_rgba(37,99,235,0.3)]`}
                style={{ width: getProgressWidth() }}>
            </div>

            <div className="flex justify-between relative">
                {[
                    { id: 'pickup', label: 'Pickup', time: '10:42 AM' },
                    { id: 'ongoing', label: 'En Route', time: 'On Time' },
                    { id: 'end', label: 'Dropoff', time: '10:55 AM' }
                ].map((step, idx) => {
                    // Logic to show active steps
                    let isActive = false;
                    let isCompleted = false;

                    if (step.id === 'pickup') {
                        isActive = state === 'pickup' || state === 'boarding';
                        isCompleted = state === 'ongoing' || state === 'end';
                    } else if (step.id === 'ongoing') {
                        isActive = state === 'ongoing';
                        isCompleted = state === 'end';
                    } else if (step.id === 'end') {
                        isCompleted = state === 'end';
                    }

                    return (
                        <div key={step.id} className="flex flex-col items-center gap-1.5">
                            <div className={`w-4 h-4 rounded-full transition-all duration-500 border-[3px] shadow-sm z-10
                                ${isActive
                                    ? 'bg-white border-blue-600 scale-125 ring-4 ring-blue-50'
                                    : isCompleted
                                        ? 'bg-blue-600 border-blue-600'
                                        : 'bg-slate-100 border-slate-300'
                                }
                            `}></div>
                            <div className="flex flex-col items-center">
                                <span className={`text-[11px] font-bold uppercase tracking-wider transition-colors duration-300
                                    ${isActive ? 'text-blue-700' : isCompleted ? 'text-slate-800' : 'text-slate-400'}
                                `}>{step.label}</span>
                                <span className="text-[10px] text-slate-400 font-medium">{step.time}</span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
};

const DriverCard = () => (
    <div className="bg-white border border-slate-100 p-5 rounded-3xl flex items-center justify-between mb-6 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] relative overflow-hidden group hover:border-blue-100/50 transition-all">
        {/* Decor */}
        <div className="absolute right-0 top-0 w-32 h-32 bg-blue-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <div className="flex items-center gap-4 relative z-10">
            <div className="relative group-hover:scale-105 transition-transform duration-300">
                <div className="w-14 h-14 bg-white rounded-2xl p-0.5 shadow-sm ring-1 ring-slate-100 rotate-3">
                    <div className="w-full h-full bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden">
                        {/* Using avatar image for more realism */}
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh" className="w-full h-full object-cover" alt="driver" />
                    </div>
                </div>
                <div className="absolute -bottom-1.5 -right-1.5 bg-slate-900 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg border-2 border-white flex items-center gap-0.5 shadow-md">
                    <span>4.9</span>
                    <Star size={8} fill="currentColor" className="text-yellow-400" />
                </div>
            </div>
            <div>
                <h3 className="font-bold text-slate-900 text-lg leading-tight">Rajesh Kumar</h3>
                <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">Toyota Etios</span>
                    <span className="text-xs font-medium text-slate-400">MP09 AB 1234</span>
                </div>
            </div>
        </div>
        <div className="flex gap-2 relative z-10">
            <button className="w-11 h-11 flex items-center justify-center rounded-full bg-slate-50 text-slate-600 border border-transparent hover:border-slate-200 hover:bg-white hover:text-blue-600 hover:shadow-md transition-all active:scale-95 group/btn">
                <MessageSquare size={20} className="group-hover/btn:scale-110 transition-transform" />
            </button>
            <button className="w-11 h-11 flex items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700 hover:shadow-blue-300 hover:-translate-y-0.5 transition-all active:scale-95 group/btn">
                <Phone size={20} className="group-hover/btn:animate-tada" />
            </button>
        </div>
    </div>
);

const TripDetailsTimeline = () => (
    <div className="space-y-0 mb-8 relative px-1">
        <div className="absolute left-[8px] top-3 bottom-8 w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-red-500 opacity-30"></div>

        <div className="relative pl-10 pb-8 group cursor-pointer">
            <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-white border-[3px] border-blue-500 shadow-sm z-10 group-hover:scale-110 transition-transform ring-4 ring-blue-50"></div>
            <div>
                <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-0.5">Pickup Location</p>
                <p className="text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">Phoenix Citadel Mall</p>
                <p className="text-xs text-slate-500 mt-0.5">MR 10 Road, Indore</p>
            </div>
        </div>

        <div className="relative pl-10 group cursor-pointer">
            <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-white border-[3px] border-red-500 shadow-sm z-10 group-hover:scale-110 transition-transform ring-4 ring-red-50"></div>
            <div>
                <p className="text-[10px] font-bold text-red-500 uppercase tracking-wider mb-0.5">Final Destination</p>
                <p className="text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">Vijay Nagar Square</p>
                <p className="text-xs text-slate-500 mt-0.5">AB Road, Indore</p>
            </div>
        </div>
    </div>
);

const RatingModal = ({ isOpen, setRating, rating, setSelectedTip, selectedTip }: any) => {
    const [submitted, setSubmitted] = useState(false);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-500"></div>
            <div className="relative w-full max-w-md bg-white rounded-[32px] shadow-2xl overflow-hidden animate-spring-up ring-1 ring-white/20">

                {!submitted ? (
                    <>
                        <div className="h-32 bg-blue-600 relative overflow-hidden flex items-center justify-center">
                            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #fff 2px, transparent 2.5px)', backgroundSize: '16px 16px' }}></div>
                            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
                            <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>

                            <div className="text-center z-10 transform translate-y-2">
                                <div className="w-14 h-14 bg-white rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-lg animate-bounce-custom rotate-3">
                                    <ThumbsUp className="text-blue-600 w-7 h-7" fill="currentColor" />
                                </div>
                                <h2 className="text-white text-xl font-bold tracking-tight">You've Arrived!</h2>
                            </div>
                        </div>
                        <div className="px-6 py-8 text-center bg-white">
                            <div className="mb-8">
                                <p className="text-slate-500 text-sm font-medium mb-1">How was your ride with</p>
                                <h3 className="text-2xl font-bold text-slate-900">Rajesh Kumar?</h3>
                            </div>
                            <div className="flex justify-center gap-2 mb-10">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button key={star} onClick={() => setRating(star)} className="group relative transition-transform hover:scale-110 focus:outline-none p-1">
                                        <Star size={40} className={`transition-colors duration-200 ${rating >= star ? 'text-yellow-400 fill-yellow-400 drop-shadow-md' : 'text-slate-100 fill-slate-50 group-hover:text-yellow-200'}`} strokeWidth={rating >= star ? 0 : 2} />
                                    </button>
                                ))}
                            </div>
                            {rating > 0 && (
                                <div className="flex flex-wrap justify-center gap-2 mb-8 animate-fade-in-up">
                                    {['Clean Car', 'Good Driving', 'Polite', 'Safe'].map((tag) => (
                                        <button key={tag} className="px-4 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors">{tag}</button>
                                    ))}
                                </div>
                            )}
                            <div className="mb-8 bg-slate-50 p-4 rounded-2xl">
                                <p className="text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-3">Add a Tip for Rajesh</p>
                                <div className="flex justify-center gap-3">
                                    {[10, 20, 50].map((amt) => (
                                        <button key={amt} onClick={() => setSelectedTip(amt === selectedTip ? 0 : amt)} className={`w-16 h-12 rounded-xl font-bold text-sm transition-all border-2 ${selectedTip === amt ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' : 'bg-white text-slate-600 border-transparent shadow-sm hover:border-slate-200'}`}>₹{amt}</button>
                                    ))}
                                </div>
                            </div>
                            <button
                                onClick={() => setSubmitted(true)}
                                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-slate-200 hover:bg-black hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 active:scale-95"
                            >
                                <span>Submit Feedback</span>
                                <Send size={18} />
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="p-12 flex flex-col items-center justify-center text-center animate-fade-in">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-spring-up">
                            <CheckCircle size={40} className="text-green-600" strokeWidth={3} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Thank you!</h2>
                        <p className="text-slate-500 font-medium">Your feedback helps us improve.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

// --- Main Page Component ---

export default function LiveTrip() {
    const [tripState, setTripState] = useState<TripState>('pickup');
    const [eta, setEta] = useState(8);
    const [distance, setDistance] = useState(2.4);
    const [showRatingModal, setShowRatingModal] = useState(false);
    const [rating, setRating] = useState(0);
    const [selectedTip, setSelectedTip] = useState(0);
    const [notification, setNotification] = useState<{ msg: string, visible: boolean }>({ msg: '', visible: false });
    const [driverPos, setDriverPos] = useState(0); // 0 to 100 on the route

    // State Management & Transitions
    useEffect(() => {
        // 1. Initial Pickup Phase
        setTimeout(() => {
            setNotification({ msg: 'Driver is arriving in 2 mins', visible: true });
            setTimeout(() => setNotification(n => ({ ...n, visible: false })), 4000);
        }, 1000);

        // 2. Arrive at pickup (at 6s)
        const pickupArrive = setTimeout(() => {
            setTripState('boarding');
            setNotification({ msg: 'Driver is here!', visible: true });
            setTimeout(() => setNotification(n => ({ ...n, visible: false })), 3000);
        }, 6000);

        // 3. Start Trip (at 9s)
        const startTrip = setTimeout(() => {
            setTripState('ongoing');
            setNotification({ msg: 'On Your Way! Heading to destination.', visible: true });
            setTimeout(() => setNotification(n => ({ ...n, visible: false })), 4000);
        }, 9000);

        // 4. End Trip (at 21s)
        const endTrip = setTimeout(() => {
            setTripState('end');
            setShowRatingModal(true);
        }, 21000);

        return () => { clearTimeout(pickupArrive); clearTimeout(startTrip); clearTimeout(endTrip); };
    }, []);

    // Stats Simulation
    useEffect(() => {
        if (tripState === 'end') return;
        const interval = setInterval(() => {
            setEta((prev) => Math.max(0, prev - 1));
            setDistance((prev) => Math.max(0, parseFloat((prev - 0.1).toFixed(1))));
        }, 2000);
        return () => clearInterval(interval);
    }, [tripState]);

    // SMOOTH CAR MOVEMENT LOGIC
    // Pickup: 0 -> 20%
    // Boarding: Stay at 20%
    // Ongoing: 20% -> 80%
    // End: Stay at 80%
    useEffect(() => {
        let targetPos = 0;
        let speed = 0.05;

        if (tripState === 'pickup') {
            targetPos = 20;
            speed = 0.1; // Fast arrival
        } else if (tripState === 'boarding') {
            targetPos = 20; // Stop
            speed = 1.0; // Snap/Stop
        } else if (tripState === 'ongoing') {
            targetPos = 80;
            speed = 0.15; // Drive
        } else if (tripState === 'end') {
            targetPos = 80;
        }

        const moveInterval = setInterval(() => {
            setDriverPos(prev => {
                // Logic to handle boarding pause explicitly
                if (tripState === 'boarding') {
                    if (Math.abs(prev - 20) < 0.5) return 20;
                    // fallthrough to snap
                }

                const diff = targetPos - prev;
                if (Math.abs(diff) < speed) return targetPos;

                const direction = diff > 0 ? 1 : -1;
                return prev + (speed * direction);
            });
        }, 30);
        return () => clearInterval(moveInterval);
    }, [tripState]);


    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden font-sans selection:bg-blue-100">
            <Head>
                <title>Live Trip | DDrive</title>
                <meta name="theme-color" content="#ffffff" />
            </Head>

            <MockMap driverPos={driverPos} tripState={tripState} />

            <NotificationToast message={notification.msg} visible={notification.visible} />

            {/* Dynamic Floating HUD */}
            <div className={`absolute left-0 right-0 z-20 flex justify-center transition-all duration-500 will-change-transform
          ${showRatingModal ? '-bottom-20 opacity-0' : 'bottom-[460px] md:bottom-[480px] opacity-100'}`
            }>
                <div className="bg-white/80 backdrop-blur-xl shadow-2xl shadow-blue-900/10 rounded-2xl px-6 py-3 flex items-center gap-8 border border-white/60">
                    <div className="flex flex-col items-center">
                        <div className="flex items-center gap-1.5 text-blue-600 mb-0.5">
                            <Clock size={16} strokeWidth={2.5} />
                            <span className="text-lg font-bold font-mono tracking-tight">{tripState === 'end' ? '--' : `${eta}.0`}</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Minutes</span>
                    </div>
                    <div className="w-px h-8 bg-slate-200"></div>
                    <div className="flex flex-col items-center">
                        <div className="flex items-center gap-1.5 text-slate-800 mb-0.5">
                            <Navigation2 size={16} strokeWidth={2.5} className="text-emerald-500" />
                            <span className="text-lg font-bold font-mono tracking-tight">{tripState === 'end' ? '0' : `${distance}`}</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Kilometers</span>
                    </div>
                </div>
            </div>

            <div className={`absolute bottom-0 left-0 right-0 z-30 transition-transform duration-500 cubic-bezier(0.32, 0.72, 0, 1) ${showRatingModal ? 'translate-y-[110%]' : 'translate-y-0'}`}>
                <div className="bg-white rounded-t-[40px] shadow-[0_-10px_60px_-15px_rgba(0,0,0,0.08)] pb-safe-pb overflow-hidden relative">

                    {/* Handle */}
                    <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mt-4 mb-2"></div>

                    <div className="px-6 pt-4 pb-8">

                        <TripProgress state={tripState} driverPos={driverPos} />

                        <DriverCard />

                        <TripDetailsTimeline />

                        {/* Footer Controls */}
                        <div className="grid grid-cols-[1fr_auto_auto] gap-3 items-center border-t border-slate-100 pt-6 mt-2">
                            <div className="mr-auto">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Total Fare</p>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-2xl font-bold text-slate-900">₹145</span>
                                    <span className="text-sm text-slate-400 font-semibold line-through decoration-2 decoration-red-200">₹160</span>
                                </div>
                            </div>

                            <button className="flex items-center justify-center w-12 h-12 rounded-2xl bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                <Share2 size={20} strokeWidth={2} />
                            </button>

                            <button className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-red-50 text-red-600 font-bold text-sm hover:bg-red-100 hover:shadow-lg hover:shadow-red-50 transition-all active:scale-95 border border-transparent hover:border-red-100">
                                <X size={18} strokeWidth={2.5} />
                                Cancel Trip
                            </button>
                        </div>

                        <div className="mt-6 flex justify-center">
                            <button className="flex items-center gap-2 text-[10px] font-bold text-emerald-700 bg-emerald-50/80 px-4 py-2 rounded-full border border-emerald-100 hover:bg-emerald-100 transition-colors">
                                <ShieldCheck size={14} />
                                <span>VERIFIED SAFE RIDE</span>
                                <Info size={12} className="opacity-50 ml-1" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <RatingModal
                isOpen={showRatingModal}
                setRating={setRating}
                rating={rating}
                setSelectedTip={setSelectedTip}
                selectedTip={selectedTip}
            />

        </div>
    );
}
 