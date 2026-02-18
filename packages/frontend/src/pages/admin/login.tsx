
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import {
    ShieldCheck,
    Lock,
    User,
    Eye,
    EyeOff,
    Loader2,
    AlertCircle,
    ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { authService } from '@/services/auth.service';
import { useAuth } from '@/context/AuthContext';

export default function AdminLoginPage() {
    const router = useRouter();
    const { setUser, user } = useAuth();

    // Form State
    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    // Redirect if already logged in as admin
    useEffect(() => {
        if (user && user.role === 'admin') {
            router.push('/admin');
        }
    }, [user, router]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCredentials(prev => ({ ...prev, [name]: value }));
        if (error) setError(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!credentials.email || !credentials.password) {
            setError('Please enter both username and password.');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await authService.loginWithPassword(credentials.email, credentials.password);

            if (response.user?.role !== 'admin') {
                setError('Access Denied: Restricted to Administrator accounts only.');
                setLoading(false);
                return;
            }

            if (typeof window !== 'undefined') {
                // Use service to store data with proper role isolation
                authService.storeAuthData(response.token || '', response.user, response.profile);
                setUser(response.user);
            }

            setIsSuccess(true);
            setTimeout(() => {
                router.push('/admin');
            }, 500);

        } catch (err: any) {
            setError(err.message || 'Invalid credentials. Please verify and try again.');
        } finally {
            if (!isSuccess) setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#d1fbf0] via-white to-[#c7d9ff] flex items-center justify-center p-6 md:p-12 relative overflow-hidden font-sans">
            <Head>
                <title>Admin Portal Access | D-Drive</title>
            </Head>

            {/* Premium Dynamic Background */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#e2f1ee] 20% via-white to-[#e8eefc] pointer-events-none"></div>

            {/* Animated Background Orbs */}
            <motion.div
                animate={{
                    x: [0, 40, 0],
                    y: [0, -30, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-[#3b82f6]/[0.08] rounded-full blur-[140px] pointer-events-none"
            />
            <motion.div
                animate={{
                    x: [0, -40, 0],
                    y: [0, 30, 0],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-[-10%] left-[-5%] w-[800px] h-[800px] bg-[#10b981]/[0.05] rounded-full blur-[140px] pointer-events-none"
            />

            {/* Ultra-Refined Dot Pattern Grid */}
            <div className="absolute inset-0 bg-[#334155]/[0.02] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
                style={{ backgroundImage: 'radial-gradient(circle, currentColor 1.2px, transparent 1.2px)', backgroundSize: '36px 36px' }}>
            </div>

            <div className="relative z-10 w-full max-w-6xl flex flex-col md:flex-row items-center justify-center gap-16 md:gap-32">

                {/* Left Side: Modern Branding Terminal */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="flex-shrink-0 relative"
                >
                    {/* Concentric Decorative Rings */}
                    <div className="absolute inset-[-40px] border border-slate-200/40 rounded-full"></div>
                    <div className="absolute inset-[-80px] border border-slate-200/20 rounded-full"></div>

                    <div className="relative">
                        {/* Main Logo Container - Matches Image aesthetic */}
                        <div className="w-56 h-56 md:w-80 md:h-80 bg-white/60 backdrop-blur-3xl border border-white rounded-full flex items-center justify-center p-12 md:p-16 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.06)] relative z-10 overflow-hidden">
                            <motion.img
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.4, duration: 1 }}
                                src="/logo.png"
                                alt="D-Drive Corporate"
                                className="w-full h-auto object-contain relative z-20"
                            />
                            {/* Inner Glass Flare */}
                            <div className="absolute inset-0 bg-gradient-to-bl from-white/40 via-transparent to-transparent"></div>
                        </div>

                        {/* Scrolling Status Dot on Path - Accurate to Image */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-[-1px] z-10"
                        >
                            <div className="absolute top-[18%] right-[18%] w-4 h-4 md:w-5 md:h-5 bg-[#10b981] border-[3px] border-white rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                                <span className="absolute inset-0 bg-[#10b981] rounded-full animate-ping opacity-30"></span>
                            </div>
                        </motion.div>

                        {/* Static Subtle Orbit Path */}
                        <div className="absolute inset-[-1px] border border-white rounded-full shadow-inner pointer-events-none"></div>
                    </div>
                </motion.div>

                {/* Right Side: Minimal Glassmorphic Login Card */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                    className="w-full max-w-[420px]"
                >
                    <div className="bg-white/40 backdrop-blur-3xl border border-white/60 shadow-[0_40px_100px_-20px_rgba(30,58,138,0.1)] rounded-xl p-10 md:p-14 relative overflow-hidden transition-all duration-500 hover:shadow-[0_60px_120px_-20px_rgba(30,58,138,0.12)]">
                        <AnimatePresence mode="wait">
                            {!isSuccess ? (
                                <motion.div
                                    key="login-form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                                    className="space-y-10"
                                >
                                    <div className="space-y-3">
                                        <motion.h2
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.3 }}
                                            className="text-4xl font-extrabold text-slate-900 tracking-tight"
                                        >
                                            Login
                                        </motion.h2>
                                        <motion.p
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.4 }}
                                            className="text-slate-400 text-[13px] font-semibold uppercase tracking-widest"
                                        >
                                            Terminal Access 01
                                        </motion.p>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="space-y-5">
                                            <motion.div
                                                initial={{ opacity: 0, y: 15 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.5 }}
                                                className="relative group"
                                            >
                                                <input
                                                    type="text"
                                                    name="email"
                                                    value={credentials.email}
                                                    onChange={handleInputChange}
                                                    placeholder="Administrator ID"
                                                    className="w-full bg-white/60 border border-white/60 text-slate-900 px-6 py-4.5 rounded-xl focus:bg-white focus:ring-4 focus:ring-[#1e3a8a]/5 outline-none transition-all placeholder:text-slate-300 font-bold text-base shadow-[0_4px_12px_rgba(0,0,0,0.02)]"
                                                />
                                            </motion.div>

                                            <motion.div
                                                initial={{ opacity: 0, y: 15 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.6 }}
                                                className="relative group"
                                            >
                                                <input
                                                    type={showPassword ? "text" : "password"}
                                                    name="password"
                                                    value={credentials.password}
                                                    onChange={handleInputChange}
                                                    placeholder="Security Credentials"
                                                    className="w-full bg-white/60 border border-white/60 text-slate-900 px-6 py-4.5 rounded-xl focus:bg-white focus:ring-4 focus:ring-[#1e3a8a]/5 outline-none transition-all placeholder:text-slate-300 font-bold text-base shadow-[0_4px_12px_rgba(0,0,0,0.02)]"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute inset-y-0 right-0 pr-6 flex items-center text-slate-300 hover:text-[#1e3a8a] transition-colors"
                                                >
                                                    {showPassword ? <EyeOff size={18} strokeWidth={2} /> : <Eye size={18} strokeWidth={2} />}
                                                </button>
                                            </motion.div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <label className="flex items-center gap-2 cursor-pointer group">
                                                <input
                                                    type="checkbox"
                                                    checked={rememberMe}
                                                    onChange={(e) => setRememberMe(e.target.checked)}
                                                    className="w-4.5 h-4.5 rounded border-white/80 bg-white/50 text-[#1e3a8a] focus:ring-[#1e3a8a]/20 transition-all cursor-pointer"
                                                />
                                                <span className="text-sm font-medium text-slate-500 group-hover:text-slate-700 transition-colors">Keep me logged in</span>
                                            </label>
                                            <button
                                                type="button"
                                                onClick={() => setError("Recovery mode requires hardware validation.")}
                                                className="text-sm font-bold text-[#1e3a8a] hover:text-[#2563eb] transition-colors"
                                            >
                                                Forgot password?
                                            </button>
                                        </div>

                                        {error && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="flex items-center gap-2 p-3 bg-red-50/80 backdrop-blur-md text-red-600 rounded-lg text-sm font-medium border border-red-100/50"
                                            >
                                                <AlertCircle size={16} />
                                                <span>{error}</span>
                                            </motion.div>
                                        )}

                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.8 }}
                                            className="pt-2"
                                        >
                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="w-full relative group overflow-hidden bg-[#1e3a8a] hover:bg-[#162d6b] disabled:bg-slate-300 text-white font-black text-xs uppercase tracking-[0.25em] py-4.5 rounded-xl transition-all shadow-2xl shadow-[#1e3a8a]/20 active:scale-[0.97] flex items-center justify-center group"
                                            >
                                                {loading ? (
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                ) : (
                                                    <span className="flex items-center gap-2 relative z-10">
                                                        <span>Authorize Entry</span>
                                                        <ArrowRight size={14} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
                                                    </span>
                                                )}
                                                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
                                            </button>
                                        </motion.div>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="success-state"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex flex-col items-center justify-center py-10"
                                >
                                    <div className="w-24 h-24 rounded-full bg-emerald-50/80 backdrop-blur-md border border-white shadow-xl flex items-center justify-center mb-8 relative">
                                        <ShieldCheck className="w-12 h-12 text-emerald-500" />
                                        <motion.div
                                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="absolute inset-0 rounded-full border-2 border-emerald-500"
                                        />
                                    </div>
                                    <h2 className="text-2xl font-bold text-slate-900 mb-1 tracking-tight">Access Granted</h2>
                                    <p className="text-slate-400 font-bold uppercase tracking-widest text-[9px]">Initializing Terminal...</p>

                                    <div className="mt-10 w-48 h-1.5 bg-white/50 rounded-full overflow-hidden relative">
                                        <motion.div
                                            initial={{ x: '-100%' }}
                                            animate={{ x: '100%' }}
                                            transition={{ duration: 0.5, ease: "easeInOut", repeat: Infinity }}
                                            className="w-full h-full bg-[#1e3a8a]"
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Return link */}
                    <div className="mt-8 flex justify-center">
                        <button
                            onClick={() => router.push('/')}
                            className="flex items-center gap-2 text-slate-400 hover:text-[#1e3a8a] transition-all group"
                        >
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] group-hover:tracking-[0.25em]">Return to Core System</span>
                        </button>
                    </div>
                </motion.div>
            </div>

            <style jsx global>{`
                @keyframes shimmer {
                    100% {
                        transform: translateX(100%);
                    }
                }
                .group-hover\\:animate-shimmer {
                    animation: shimmer 1.8s infinite cubic-bezier(0.16, 1, 0.3, 1);
                }
            `}</style>
        </div>
    );
}
