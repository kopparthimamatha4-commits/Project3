import React from 'react';

interface Promotion {
    id: number;
    title: string;
    description: string;
    code: string;
    image: string;
}

interface PromoCarouselProps {
    promotions?: Promotion[];
}

export const PromoCarousel: React.FC<PromoCarouselProps> = ({ promotions }) => {
    if (!promotions || promotions.length === 0) return null;

    return (
        <div className="flex overflow-x-auto gap-4 scrollbar-hide pb-2">
            {promotions.map((promo) => (
                <div key={promo.id} className="min-w-[300px] h-40 rounded-2xl relative overflow-hidden group cursor-pointer shadow-md bg-slate-100 dark:bg-slate-900">
                    <img
                        src={promo.image}
                        alt={promo.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex flex-col justify-center p-6">
                        <span className="bg-yellow-400 text-black text-[10px] font-black px-2 py-0.5 rounded w-fit mb-2 uppercase tracking-wider">
                            {promo.code}
                        </span>
                        <h3 className="text-xl font-black text-white leading-tight mb-1">
                            {promo.title}
                        </h3>
                        <p className="text-xs text-white/80 font-medium">
                            {promo.description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};
