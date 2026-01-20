import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-slate-50 py-12 px-6 lg:px-8">
            <Head>
                <title>Terms and Conditions | D-Drive</title>
            </Head>

            <div className="max-w-3xl mx-auto bg-white shadow sm:rounded-lg overflow-hidden">
                <div className="px-4 py-5 sm:px-6 border-b border-slate-200 flex items-center gap-4">
                    <Link href="/signup" className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors">
                        <ArrowLeft size={20} className="text-slate-600" />
                    </Link>
                    <h1 className="text-lg leading-6 font-medium text-slate-900">
                        Terms and Conditions
                    </h1>
                </div>
                <div className="px-4 py-5 sm:p-6 text-slate-600 space-y-4">
                    <h2 className="text-xl font-bold text-slate-900">1. Introduction</h2>
                    <p>Welcome to D-Drive. By accessing our website and using our services, you agree to be bound by the following terms and conditions.</p>

                    <h2 className="text-xl font-bold text-slate-900">2. User Accounts</h2>
                    <p>To use our service, you must create an account. You are responsible for maintaining the confidentiality of your account credentials.</p>

                    <h2 className="text-xl font-bold text-slate-900">3. Driver Obligations</h2>
                    <p>Drivers must maintain valid documentation and insurance. D-Drive reserves the right to suspend accounts for safety violations.</p>

                    <h2 className="text-xl font-bold text-slate-900">4. Rider Responsibilities</h2>
                    <p>Riders must respect drivers and vehicle property. Payment is due upon completion of the ride.</p>

                    <p className="text-sm italic mt-8">Last updated: January 2026</p>
                </div>
            </div>
        </div>
    );
}
