import React, { useState } from 'react';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import DDriveLogo from '@/utils/ddrive-logo.svg';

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
        <div 
            className="min-h-screen py-10 flex items-center justify-center px-4"
            style={{ backgroundColor: '#F4F4F4' }}
        >
            <div 
                className="mx-auto max-w-md w-full rounded-lg p-8 shadow-lg"
                style={{ backgroundColor: '#FFFFFF' }}
            >
                {/* Logo Section - Transparent */}
                <div className="flex justify-center mb-6">
                    <img
                        src={DDriveLogo.src || DDriveLogo}
                        alt="D-Drive Logo"
                        className="w-12 h-12 object-contain"
                        style={{ maxWidth: '48px', maxHeight: '48px' }}
                    />
                </div>

                <h1 
                    className="text-2xl font-semibold mb-2 text-center"
                    style={{ color: '#1A3A86' }}
                >
                    Forgot Password
                </h1>
                <p 
                    className="text-sm mb-6 text-center"
                    style={{ color: '#333333' }}
                >
                    Enter your email address and we'll send you a link to reset your password.
                </p>

                <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                    <FormField
                        name="email"
                        type="email"
                        label="Email Address"
                        placeholder="Username@gmail.com"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            setError('');
                            setStatus({ type: 'idle' });
                        }}
                        error={error}
                        autoComplete="email"
                        required
                    />

                    <Button type="submit" variant="primary" className="w-full" disabled={loading}>
                        {loading ? 'Sending...' : 'Send Reset Link'}
                    </Button>

                    {status.type !== 'idle' && status.message && (
                        <div
                            className="rounded-lg px-4 py-3 text-sm font-medium"
                            style={{
                                backgroundColor: status.type === 'success' ? '#D1FAE5' : '#FEE2E2',
                                color: status.type === 'success' ? '#065F46' : '#991B1B'
                            }}
                        >
                            {status.message}
                        </div>
                    )}

                    <div 
                        className="text-center text-sm pt-2"
                        style={{ color: '#333333' }}
                    >
                        <Link 
                            href="/login" 
                            className="hover:underline font-medium"
                            style={{ color: '#1A3A86' }}
                        >
                            Back to Login
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

