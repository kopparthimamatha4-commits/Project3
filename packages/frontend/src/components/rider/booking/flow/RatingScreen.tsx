import React, { useState } from 'react';
import { ShineButton } from '@/components/ui/ShineButton';
import { Star, ThumbsUp } from 'lucide-react';

interface Driver {
    id: string;
    name: string;
    rating: number;
    trips: number;
    image?: string;
    vehicle: {
        model: string;
        number: string;
        color: string;
    };
    phone: string;
}

interface RatingScreenProps {
    driver: Driver;
    onSubmit: (rating: number) => void;
}

export const RatingScreen: React.FC<RatingScreenProps> = ({ driver, onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    const tags = ["Polite", "Safe", "Fast", "Clean Car", "Good Music"];
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    const toggleTag = (tag: string) => {
        if (selectedTags.includes(tag)) setSelectedTags(prev => prev.filter(t => t !== tag));
        else setSelectedTags(prev => [...prev, tag]);
    };

    return (
        <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 animate-in fade-in duration-500 font-sans transition-colors duration-300">
            <div className="flex-1 p-6 flex flex-col items-center pt-10">
                {/* Driver Photo */}
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl mb-6 animate-[bounce_1s_ease-out_1]">
                    {/* @ts-ignore */}
                    <img src={driver.image || "/rider-app-assets/standard-driver.png"} alt={driver.name} className="w-full h-full object-cover" />
                </div>

                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">How was {driver.name}?</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-8 text-center">Your feedback helps us improve</p>

                {/* Stars */}
                <div className="flex gap-3 mb-8">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            onClick={() => setRating(star)}
                            className="p-1 hover:scale-110 transition-transform focus:outline-none"
                        >
                            <Star
                                size={36}
                                className={`${rating >= star ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200 dark:text-slate-700'} transition-colors duration-300`}
                            />
                        </button>
                    ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap justify-center gap-2 mb-8 max-w-xs">
                    {tags.map(tag => (
                        <button
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            className={`px-4 py-2 rounded-full text-sm font-bold border transition-all ${selectedTags.includes(tag)
                                ? 'bg-[#2D4A53] dark:bg-teal-600 text-white border-[#2D4A53] dark:border-teal-600'
                                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                                }`}
                        >
                            {tag}
                        </button>
                    ))}
                </div>

                {/* Textarea */}
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us more (optional)..."
                    className="w-full h-24 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#2D4A53] dark:focus:ring-teal-500 dark:placeholder:text-slate-500 outline-none resize-none mb-4"
                />
            </div>

            <div className="p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                <ShineButton
                    text="Submit Rating"
                    onClick={() => onSubmit(rating)}
                    disabled={rating === 0}
                    className="w-full rounded-xl py-4 shadow-lg shadow-emerald-900/10"
                />
            </div>
        </div>
    );
};
