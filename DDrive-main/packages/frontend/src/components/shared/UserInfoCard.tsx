import React from 'react';
import { Phone, MessageSquare, Star, User } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface UserInfoCardProps {
    name: string;
    image?: string;
    subtitle?: string; // Car info or Phone
    rating?: number;
    showContactActions?: boolean;
    onCall?: () => void;
    onMessage?: () => void;
    className?: string;
}

export const UserInfoCard: React.FC<UserInfoCardProps> = ({
    name,
    image,
    subtitle,
    rating,
    showContactActions,
    onCall,
    onMessage,
    className = ''
}) => {
    return (
        <div className={`bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex items-center gap-4 transition-all hover:shadow-md ${className}`}>
            {/* Avatar */}
            <div className="relative">
                <div className="w-14 h-14 rounded-full bg-slate-100 overflow-hidden ring-2 ring-white shadow-sm flex items-center justify-center">
                    {image ? (
                        <img src={image} alt={name} className="w-full h-full object-cover" />
                    ) : (
                        <User className="w-6 h-6 text-slate-400" />
                    )}
                </div>
                {rating && (
                    <div className="absolute -bottom-1 -right-1 bg-slate-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5 ring-2 ring-white">
                        <span>{rating}</span>
                        <Star size={8} className="fill-yellow-400 text-yellow-400" />
                    </div>
                )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 text-lg leading-tight truncate">{name}</h3>
                {subtitle && (
                    <p className="text-sm text-slate-500 mt-0.5 truncate font-medium">
                        {subtitle}
                    </p>
                )}
            </div>

            {/* Actions */}
            {showContactActions && (
                <div className="flex items-center gap-2">
                    {onMessage && (
                        <button
                            onClick={onMessage}
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-600 hover:bg-white hover:shadow-md hover:text-blue-600 transition-all border border-transparent hover:border-slate-100"
                        >
                            <MessageSquare size={18} />
                        </button>
                    )}
                    {onCall && (
                        <button
                            onClick={onCall}
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white hover:shadow-lg hover:shadow-emerald-200 transition-all border border-transparent"
                        >
                            <Phone size={18} />
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};
