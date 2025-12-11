import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/router';

export const PromoCarousel: React.FC = () => {
    const router = useRouter();

    const promos = [
        {
            id: 1,
            title: "50% OFF",
            subtitle: "On your first 3 rides",
            code: "WELCOME50",
            bg: "bg-black",
            textColor: "text-white",
            img: "/rider-app-assets/Promotional Coupons Banner – Generic Illustration.png",
            route: '/rider/promos'
        },
        {
            id: 2,
            title: "Outstation",
            subtitle: "Travel intercity",
            code: "TRAVEL20",
            bg: "bg-slate-100",
            textColor: "text-slate-900",
            img: "/rider-app-assets/Outstation Ride – Illustration.png",
            route: '/rider/dashboard?mode=booking&type=outstation'
        }
    ];

    return (
        <section className="px-4 py-4 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {promos.map((promo) => (
                    <button
                        key={promo.id}
                        onClick={() => router.push(promo.route)}
                        className={`
                            relative h-40 sm:h-48 overflow-hidden text-left group transition-transform active:scale-95
                            ${promo.bg === 'bg-slate-100' ? 'bg-slate-100 dark:bg-slate-900' : 'bg-black dark:bg-black'}
                            ${promo.bg === 'bg-slate-100' ? 'border border-slate-200 dark:border-slate-800' : ''}
                        `}
                    >
                        {/* Content */}
                        <div className="relative z-10 p-4 sm:p-6 h-full flex flex-col justify-center max-w-[65%]">
                            <h3 className={`text-xl sm:text-3xl font-black mb-1 tracking-tight uppercase ${promo.textColor === 'text-slate-900' ? 'text-slate-900 dark:text-white' : promo.textColor}`}>{promo.title}</h3>
                            <p className={`text-[10px] sm:text-sm opacity-80 mb-3 font-medium ${promo.textColor === 'text-slate-900' ? 'text-slate-900 dark:text-slate-300' : promo.textColor} leading-tight`}>{promo.subtitle}</p>

                            <div className={`
                                w-fit px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider flex items-center gap-2
                                ${promo.textColor === 'text-white' ? 'bg-white text-black' : 'bg-black text-white dark:bg-white dark:text-black'}
                            `}>
                                {promo.code} <ArrowRight size={10} />
                            </div>
                        </div>

                        {/* Illustration */}
                        <div className="absolute right-0 top-0 bottom-0 w-[45%]">
                            <img
                                src={promo.img}
                                alt={promo.title}
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </button>
                ))}
            </div>
        </section>
    );
};
