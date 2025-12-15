import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { useRouter } from 'next/router';
import { api } from '../../../services/api';
import { ArrowRight, Calendar } from 'lucide-react';

interface Article {
    id: string;
    title: string;
    excerpt: string;
    image: string;
    category: string;
    date: string;
}

export default function BlogList() {
    const router = useRouter();
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const data = await api.get('/data/articles');
                setArticles(data);
            } catch (error) {
                console.error('Failed to fetch articles', error);
            } finally {
                setLoading(false);
            }
        };
        fetchArticles();
    }, []);

    return (
        <RiderLayout>
            <div className="min-h-full p-6 lg:p-10 lg:pt-12 bg-slate-50 dark:bg-slate-950 transition-colors">
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">DDrive Blog</h1>
                        <p className="text-slate-500 dark:text-slate-400">Latest news, safety tips, and updates.</p>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div></div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {articles.map((article) => (
                                <div
                                    key={article.id}
                                    className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col border border-slate-200 dark:border-slate-800 cursor-pointer"
                                    onClick={() => router.push(`/rider/articles/${article.id}`)}
                                >
                                    <div className="h-48 bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
                                        {/* Placeholder for image if not real URL */}
                                        <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold bg-slate-100 dark:bg-slate-800 group-hover:scale-105 transition-transform duration-500">
                                            {article.image}
                                        </div>
                                        <div className="absolute top-4 left-4">
                                            <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">{article.category}</span>
                                        </div>
                                    </div>
                                    <div className="p-6 flex-1 flex flex-col">
                                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                                            <Calendar size={14} /> {article.date}
                                        </div>
                                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                                            {article.title}
                                        </h2>
                                        <p className="text-slate-500 text-sm mb-4 line-clamp-3 flex-1">{article.excerpt}</p>
                                        <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-bold gap-1 mt-auto">
                                            Read Article <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </RiderLayout>
    );
}
