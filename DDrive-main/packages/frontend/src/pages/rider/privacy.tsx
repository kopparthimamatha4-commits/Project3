import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { api } from '../../services/api';
import { Shield } from 'lucide-react';

export default function PrivacyPolicy() {
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const data = await api.get('/data/content/privacy');
                setContent(data.content);
            } catch (error) {
                console.error('Failed to fetch privacy policy', error);
            } finally {
                setLoading(false);
            }
        };
        fetchContent();
    }, []);

    return (
        <RiderLayout>
            <div className="min-h-full p-6 lg:p-10 lg:pt-12 bg-slate-50 dark:bg-slate-950">
                <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                    <div className="p-8 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-4">
                            <Shield size={24} />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Privacy Policy</h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-2">Last updated: October 2025</p>
                    </div>

                    <div className="p-8">
                        {loading ? (
                            <div className="space-y-4 animate-pulse">
                                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>
                                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
                                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6"></div>
                            </div>
                        ) : (
                            <div
                                className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300"
                                dangerouslySetInnerHTML={{ __html: content }}
                            />
                        )}
                    </div>
                </div>
            </div>
        </RiderLayout>
    );
}
