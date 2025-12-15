import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { useRouter } from 'next/router';
import { api } from '../../../services/api';
import { ArrowLeft, Calendar, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface Article {
    id: string;
    title: string;
    content: string;
    image: string;
    category: string;
    date: string;
}

export default function ArticleDetail() {
    const router = useRouter();
    const { id } = router.query;
    const [article, setArticle] = useState<Article | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        const fetchArticle = async () => {
            try {
                const data = await api.get(`/data/articles/${id}`);
                setArticle(data);
            } catch (error) {
                console.error('Failed to fetch article', error);
            } finally {
                setLoading(false);
            }
        };
        fetchArticle();
    }, [id]);

    if (loading) return (
        <RiderLayout>
            <div className="flex justify-center items-center py-40"><div className="animate-spin h-10 w-10 border-b-2 border-blue-600 rounded-full"></div></div>
        </RiderLayout>
    );

    if (!article) return (
        <RiderLayout>
            <div className="flex flex-col items-center justify-center py-40 gap-4">
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Article not found</h1>
                <Button onClick={() => router.push('/rider/articles')}>Go Back</Button>
            </div>
        </RiderLayout>
    );

    return (
        <RiderLayout>
            <div className="min-h-full bg-white dark:bg-slate-950 pb-20">
                {/* Hero Header */}
                <div className="h-[40vh] w-full bg-slate-900 relative">
                    {/* Placeholder Image */}
                    <div className="absolute inset-0 flex items-center justify-center text-slate-700 bg-slate-200 dark:bg-slate-800 text-4xl font-bold opacity-50">
                        {article.image}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>

                    <div className="absolute top-6 left-6 z-20">
                        <button onClick={() => router.back()} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                            <ArrowLeft size={16} /> Back to Blog
                        </button>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12 pb-12 max-w-4xl mx-auto">
                        <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block">{article.category}</span>
                        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">{article.title}</h1>
                        <div className="flex items-center gap-6 text-slate-300 text-sm">
                            <span className="flex items-center gap-2"><Calendar size={16} /> {article.date}</span>
                            <span>•</span>
                            <span>5 min read</span>
                        </div>
                    </div>
                </div>

                <div className="max-w-3xl mx-auto px-6 -mt-8 relative z-10">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 border border-slate-100 dark:border-slate-800">
                        {/* Share Links */}
                        <div className="flex justify-end gap-3 mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest self-center mr-auto">Share</span>
                            <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Twitter size={18} /></button>
                            <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Facebook size={18} /></button>
                            <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Linkedin size={18} /></button>
                            <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Share2 size={18} /></button>
                        </div>

                        {/* Content */}
                        <div
                            className="prose prose-lg dark:prose-invert prose-blue max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600 hover:prose-a:text-blue-500"
                            dangerouslySetInnerHTML={{ __html: article.content }}
                        />
                    </div>
                </div>
            </div>
        </RiderLayout>
    );
}
