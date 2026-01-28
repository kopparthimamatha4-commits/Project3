import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-slate-50 py-12 px-6 lg:px-8">
            <Head>
                <title>Privacy Policy | D-Drive</title>
            </Head>

            <div className="max-w-3xl mx-auto bg-white shadow sm:rounded-lg overflow-hidden">
                <div className="px-4 py-5 sm:px-6 border-b border-slate-200 flex items-center gap-4">
                    <Link href="/signup" className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors">
                        <ArrowLeft size={20} className="text-slate-600" />
                    </Link>
                    <h1 className="text-lg leading-6 font-medium text-slate-900">
                        Privacy Policy
                    </h1>
                </div>
                <div className="px-4 py-5 sm:p-6 text-slate-600 space-y-4">
                    <h2 className="text-xl font-bold text-slate-900">1. Information Collection</h2>
                    <p>We collect information you provide directly to us, such as when you create or modify your account, request services, contact customer support, or otherwise communicate with us. This information may include: name, email, phone number, profile picture, and payment method.</p>

                    <h2 className="text-xl font-bold text-slate-900">2. Location Information</h2>
                    <p>When you use the D-Drive app for transportation, we collect precise location data about the ride from the D-Drive app used by the Driver. We may also collect the precise location of your device when the app is running in the foreground or background.</p>

                    <h2 className="text-xl font-bold text-slate-900">3. Usage of Information</h2>
                    <p>We use the information we collect to provide, maintain, and improve our services, such as to faciliate payments, send receipts, provide products and services you request (and send related information), develop new features, provide customer support, develop safety features, authenticate users, and send product updates and administrative messages.</p>

                    <h2 className="text-xl font-bold text-slate-900">4. Sharing of Information</h2>
                    <p>We may share the information we collect about you as described in this Statement or as described at the time of collection or sharing, including with Drivers to enable them to provide the Services you request.</p>

                    <p className="text-sm italic mt-8">Last updated: January 2026</p>
                </div>
            </div>
        </div>
    );
}
