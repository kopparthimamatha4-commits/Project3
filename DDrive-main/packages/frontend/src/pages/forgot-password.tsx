import React, { useState } from 'react';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { ArrowLeft, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import Head from 'next/head';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message?: string }>({
        type: 'idle'
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!email.trim()) {
            setError('Email is required.');
            return;
        }

        if (!/^[\w-.]+@([\w-]+\.)+[a-z]{2,}$/i.test(email)) {
            setError('Enter a valid email address.');
            return;
        }

        setLoading(true);
        setError('');

        // Simulate API call
        setTimeout(() => {
            setStatus({
                type: 'success',
                message: 'Password reset link has been sent to your email.'
            });
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
            <Head>
                <title>Forgot Password | D-Drive</title>
            </Head>

            {/* Header */}
            <div className="flex-none px-6 pt-8 pb-4">
                <div className="flex items-center justify-between">
                    <Link href="/login" className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                        <ArrowLeft size={24} className="text-slate-600 dark:text-slate-300" />
                    </Link>

                    <img src="/ddrive-logo-H.png" alt="D-Drive" className="h-8 dark:brightness-0 dark:invert" />

                    <div className="w-10" />
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col px-6 pb-6 overflow-y-auto">
                <div className="max-w-md w-full mx-auto my-auto animate-in fade-in slide-in-from-bottom-4 duration-500">

                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold mb-2">Forgot Password?</h1>
                        <p className="text-slate-500 dark:text-slate-400">
                            Enter your email address to reset your password
                        </p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                        <FormField
                            name="email"
                            type="email"
                            label="Email Address"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setError('');
                                setStatus({ type: 'idle' });
                            }}
                            error={error}
                            autoComplete="email"
                            required
                            className="h-12 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:ring-blue-500"
                        />

                        {status.type === 'success' ? (
                            <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 flex items-start gap-3">
                                <CheckCircle size={20} className="flex-shrink-0 mt-0.5" />
                                <p className="text-sm font-medium">{status.message}</p>
                            </div>
                        ) : (
                            <Button
                                type="submit"
                                variant="primary"
                                className="w-full h-12 text-base font-semibold shadow-lg shadow-blue-500/20"
                                disabled={loading}
                            >
                                {loading ? (
                                    <div className="flex items-center gap-2">
                                        <Loader2 size={20} className="animate-spin" />
                                        <span>Sending Link...</span>
                                    </div>
                                ) : (
                                    'Send Reset Link'
                                )}
                            </Button>
                        )}

                        <div className="text-center mt-6">
                            <Link href="/login" className="text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors">
                                Return to Login
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

