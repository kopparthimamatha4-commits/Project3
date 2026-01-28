import React, { useState } from 'react';
import { Plus, Minus, Maximize2, Layers, MapPin, Star, Navigation2, MoreHorizontal, User, HelpCircle } from 'lucide-react';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';

export const StaticMapCard = () => {
    // Current state only for visual toggles, not real functionality
    const [view, setView] = useState('Map');

    return (
        <div className="bg-[#f0f3f5] h-full w-full relative overflow-hidden font-sans select-none group">

            {/* Map Canvas Layer */}
            <div className="absolute inset-0 z-0">
                {/* 1. Background blocks (simulating city blocks) */}
                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                    <defs>
                        <pattern id="city-grid" width="100" height="100" patternUnits="userSpaceOnUse">
                            <rect width="100" height="100" fill="#f0f3f5" />
                            {/* Irregular blocks */}
                            <path d="M 10 10 H 90 V 90 H 10 Z" fill="#ffffff" stroke="#e6e6e6" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#city-grid)" />
                </svg>

                {/* 2. Water Body (Lake) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice">
                    {/* Lake Shape - Top Right */}
                    <path
                        d="M 650 0 C 650 100, 700 300, 850 350 S 1000 200, 1000 0 Z"
                        fill="#aadaff"
                    />
                </svg>

                {/* 3. Roads Network */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice">
                    {/* Main Arteries (Thicker, Yellow/White) */}
                    <path d="M -50 600 Q 300 550 500 450 T 1050 350" fill="none" stroke="#ffffff" strokeWidth="25" strokeLinecap="round" />
                    <path d="M -50 600 Q 300 550 500 450 T 1050 350" fill="none" stroke="#fdfcf8" strokeWidth="18" strokeLinecap="round" />

                    <path d="M 400 -50 Q 450 300 550 500 T 800 850" fill="none" stroke="#ffffff" strokeWidth="25" strokeLinecap="round" />
                    <path d="M 400 -50 Q 450 300 550 500 T 800 850" fill="none" stroke="#fdfcf8" strokeWidth="18" strokeLinecap="round" />

                    {/* Secondary Roads (Thinner, White) */}
                    <path d="M 100 0 L 250 800" fill="none" stroke="#ffffff" strokeWidth="12" />
                    <path d="M 0 300 L 1000 200" fill="none" stroke="#ffffff" strokeWidth="10" />
                    <path d="M 600 0 L 500 800" fill="none" stroke="#ffffff" strokeWidth="10" />

                    {/* Street Names (Text along path or absolute) */}
                    {/* We use absolute divs for clearer text rendering than SVG text */}
                </svg>

                {/* 4. Labels & POIs */}
                <div className="absolute inset-0 pointer-events-none">
                    {/* Street Names */}
                    <div className="absolute top-[60%] left-[25%] -rotate-12 text-[10px] font-medium text-slate-400">Hanuman Temple Rd</div>
                    <div className="absolute top-[75%] right-[15%] rotate-45 text-[10px] font-medium text-slate-400">Road No. 8</div>

                    {/* POIs */}
                    <div className="absolute top-[30%] right-[15%] flex flex-col items-center">
                        <div className="bg-[#1a73e8] p-1 rounded-full shadow-sm"><div className="w-2 h-2 bg-white rounded-full text-[6px] flex items-center justify-center">🛒</div></div>
                        <span className="text-[10px] font-bold text-[#1a73e8] mt-0.5 bg-white/80 px-1 rounded-sm">Supermarket</span>
                    </div>

                    <div className="absolute top-[55%] left-[55%] flex flex-col items-center">
                        <div className="text-slate-500"><div className="w-3 h-3 bg-slate-400 rounded-full flex items-center justify-center opacity-50"></div></div>
                        <span className="text-[10px] font-semibold text-slate-500 mt-0.5">ITC Limited</span>
                        <span className="text-[8px] text-slate-400 -mt-0.5">Corporate Office</span>
                    </div>
                </div>
            </div>


            {/* UI Overlay Layer */}
            <div className="absolute inset-0 z-10 pointer-events-none">

                {/* Top Right Controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 pointer-events-auto">
                    <button className="bg-white p-2 rounded-sm shadow-md border border-slate-200 hover:bg-slate-50 text-slate-600">
                        <MoreHorizontal size={18} />
                    </button>
                    <button className="bg-white p-2 rounded-sm shadow-md border border-slate-200 hover:bg-slate-50 text-[#1a73e8]">
                        <User size={18} />
                    </button>
                </div>

                {/* Location Details Card (Floating Top Left) */}
                <div className="absolute top-4 left-4 w-80 bg-white rounded-lg shadow-lg pointer-events-auto overflow-hidden animate-in fade-in slide-in-from-left-4 duration-500">
                    <div className="relative">
                        {/* Close / Header */}
                        <div className="absolute top-4 right-4 flex gap-2">
                            <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={16} /></button>
                            <button className="text-slate-400 hover:text-slate-600">✕</button>
                        </div>

                        <div className="p-4 pt-6">
                            <h2 className="text-lg font-medium text-slate-900 mb-1">Tumu's Rajani Residency</h2>
                            <p className="text-sm text-slate-500 mb-2">Tumu's, Rajani Residency#39, opposite ITC limited, Bachupally, Hyderabad, Telangana 502325</p>

                            <div className="flex items-center gap-1 mb-3">
                                <span className="font-medium text-sm">4.2</span>
                                <div className="flex text-yellow-400 text-xs">
                                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStarHalfAlt />
                                </div>
                                <span className="text-xs text-slate-500">(92)</span>
                            </div>

                            <button className="flex items-center gap-2 text-[#1a73e8] border border-slate-200 rounded-full px-4 py-1.5 hover:bg-blue-50 transition-colors text-sm font-medium">
                                <Navigation2 size={16} className="fill-current" />
                                Directions
                            </button>
                        </div>
                    </div>
                    {/* View Larger Map strip */}
                    <div className="px-4 py-3 bg-white border-t border-slate-100">
                        <span className="text-xs font-medium text-[#1a73e8] hover:underline cursor-pointer">View larger map</span>
                    </div>
                </div>

                {/* Main Red Marker */}
                <div className="absolute top-[45%] left-[65%] -translate-x-1/2 -translate-y-full pointer-events-auto cursor-pointer hover:scale-110 transition-transform origin-bottom duration-300">
                    <div className="relative">
                        {/* Pin Body */}
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                            <path d="M20 0C11.1634 0 4 7.16344 4 16C4 26 20 40 20 40C20 40 36 26 36 16C36 7.16344 28.8366 0 20 0Z" fill="#EA4335" />
                            <circle cx="20" cy="16" r="6" fill="#75150D" fillOpacity="0.2" />
                        </svg>
                        {/* Label text next to pin */}
                        <div className="absolute left-full top-2 ml-1 bg-white/90 px-1.5 py-0.5 rounded shadow-sm whitespace-nowrap">
                            <span className="text-xs font-bold text-[#EA4335]">Tumu's Rajani Residency</span>
                        </div>
                    </div>
                </div>


                {/* Bottom Left Controls (Satellite / Layers) */}
                <div className="absolute bottom-8 left-4 pointer-events-auto group/layer">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-slate-200 border-2 border-white shadow-md cursor-pointer hover:border-slate-300 transition-all relative">
                        {/* Fake Satellite Image */}
                        <div className="absolute inset-0 bg-slate-800 opacity-80"></div>
                        <div className="absolute inset-0 flex items-center justify-center text-white text-[10px] font-bold z-10">Satellite</div>
                    </div>
                </div>

                {/* Bottom Right Zoom Controls */}
                <div className="absolute bottom-8 right-4 flex flex-col gap-1 pointer-events-auto">
                    <button className="w-8 h-8 bg-white flex items-center justify-center shadow rounded-sm text-slate-600 hover:text-black font-bold text-lg">+</button>
                    <button className="w-8 h-8 bg-white flex items-center justify-center shadow rounded-sm text-slate-600 hover:text-black font-bold text-lg">-</button>
                </div>

                {/* Bottom Bar Info */}
                <div className="absolute bottom-0 left-0 right-0 h-6 bg-[#f0f3f5]/80 backdrop-blur-[1px] flex items-center justify-end px-2 gap-4 text-[10px] text-slate-500 pointer-events-auto">
                    <span className="hover:underline cursor-pointer">Keyboard shortcuts</span>
                    <span className="hover:underline cursor-pointer">Map data ©2026</span>
                    <span className="hover:underline cursor-pointer">Terms</span>
                </div>
            </div>
        </div>
    );
};
