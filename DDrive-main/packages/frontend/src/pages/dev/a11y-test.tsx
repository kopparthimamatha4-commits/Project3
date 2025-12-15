import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { StatusTag } from '@/components/ui/status';
import { Select } from '@/components/ui/Select';
import { Modal } from '@/components/ui/modal/Modal'; // Using reusable modal
import { Search, User, ArrowRight, ArrowLeft, Check, AlertCircle, Bell } from 'lucide-react';

export default function AccessibilityTestPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [notifications, setNotifications] = useState<string[]>([]);

    // Simulate Form Validation
    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.includes('@')) {
            setError('Please enter a valid email address.');
            announce('Error: Invalid email address');
        } else {
            setError('');
            announce('Success: You have been subscribed!');
            setEmail('');
        }
    };

    // Simulate Live Region Announcement
    const announce = (message: string) => {
        setNotifications(prev => [...prev, message]);
        // Auto clear after 5s
        setTimeout(() => {
            setNotifications(prev => prev.slice(1));
        }, 5000);
    };

    return (
        <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-900">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* Header */}
                <div className="space-y-2 border-b border-slate-200 pb-6">
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Accessibility Design System</h1>
                    <p className="text-lg text-slate-600 max-w-3xl">
                        A comprehensive test suite to verify WCAG 2.1 AA compliance across D-Drive's UI components.
                        Use this page to valid keyboard navigation, screen reader announcements, and high-contrast modes.
                    </p>
                    <div className="flex gap-4 mt-4 text-sm text-slate-500">
                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"></div>Passes Focus Check</div>
                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"></div>Passes Contrast Check</div>
                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"></div>Passes Label Check</div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Section 1: Interactive Elements */}
                    <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-blue-50 rounded-lg text-blue-700">
                                <User className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-bold text-slate-900">Interactive Components</h2>
                        </div>
                        <p className="text-slate-500 text-sm">
                            Verify focus rings, hover states, and keyboard activation (Enter/Space).
                        </p>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Button Variants</h3>
                                <div className="flex flex-wrap gap-3">
                                    <Button variant="primary">Primary</Button>
                                    <Button variant="secondary">Secondary</Button>
                                    <Button variant="outline">Outline</Button>
                                    <Button variant="ghost">Ghost</Button>
                                    <Button variant="danger">Danger</Button>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Icon Controls</h3>
                                <div className="flex gap-4">
                                    <button
                                        className="p-3 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all border border-slate-200"
                                        aria-label="Search Database"
                                    >
                                        <Search className="w-5 h-5" />
                                    </button>
                                    <button
                                        className="p-3 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all border border-slate-200"
                                        aria-label="View Notifications"
                                        onClick={() => announce('New notification received')}
                                    >
                                        <Bell className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Form & Validation */}
                    <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-purple-50 rounded-lg text-purple-700">
                                <Check className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-bold text-slate-900">Forms & Validation</h2>
                        </div>
                        <p className="text-slate-500 text-sm">
                            Test error announcements via `aria-invalid` and `aria-describedby`.
                        </p>

                        <form onSubmit={handleSubscribe} className="space-y-5">
                            <Input
                                id="sub-email"
                                label="Email Subscription"
                                placeholder="Enter email address..."
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                error={error}
                            />

                            <Select
                                label="Preference"
                                options={[
                                    { value: 'weekly', label: 'Weekly Digest' },
                                    { value: 'daily', label: 'Daily Updates' },
                                    { value: 'never', label: 'No Emails' }
                                ]}
                            />

                            <div className="pt-2">
                                <Button type="submit" className="w-full">
                                    Subscribe
                                </Button>
                            </div>
                        </form>
                    </section>

                    {/* Section 3: Status & Visuals */}
                    <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-700">
                                <AlertCircle className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-bold text-slate-900">Semantics & Contrast</h2>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Status Indicators</h3>
                                <div className="flex flex-wrap gap-3">
                                    <StatusTag variant="success" label="Completed" />
                                    <StatusTag variant="warning" label="Pending Review" />
                                    <StatusTag variant="error" label="Payment Failed" />
                                    <StatusTag variant="info" label="Trip Started" />
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Pagination Flow</h3>
                                <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200">
                                    <button
                                        className="p-2 hover:bg-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:opacity-50"
                                        aria-label="Previous Page"
                                    >
                                        <ArrowLeft className="w-4 h-4 text-slate-600" />
                                    </button>
                                    <span className="text-sm font-medium text-slate-700">Page 1 of 12</span>
                                    <button
                                        className="p-2 hover:bg-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600"
                                        aria-label="Next Page"
                                    >
                                        <ArrowRight className="w-4 h-4 text-slate-600" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 4: Modal Dialogs */}
                    <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-orange-50 rounded-lg text-orange-700">
                                <Bell className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-bold text-slate-900">Modal Focus Trap</h2>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-4">
                            <p className="text-slate-600 text-sm">
                                Open the modal to verify:
                                <br />1. Focus moves inside immediately.
                                <br />2. Focus is trapped (Tab cycles inside).
                                <br />3. Esc closes the modal.
                                <br />4. Focus returns to trigger button on close.
                            </p>
                            <Button onClick={() => setIsModalOpen(true)}>Open Accessible Modal</Button>
                        </div>
                    </section>

                </div>

                {/* Live Region for Toasts */}
                <div
                    className="fixed bottom-6 right-6 flex flex-col gap-2 pointer-events-none"
                    role="status"
                    aria-live="polite"
                >
                    {notifications.map((note, i) => (
                        <div key={i} className="bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg text-sm font-medium animate-fade-in-up">
                            {note}
                        </div>
                    ))}
                </div>

                {/* Reusable Modal Component */}
                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="Confirm Action"
                    variant="confirm"
                    confirmLabel="Yes, Proceed"
                    cancelLabel="No, Cancel"
                    onConfirm={() => {
                        announce('Action confirmed successfully');
                        setIsModalOpen(false);
                    }}
                >
                    <p className="text-slate-600 text-sm leading-relaxed">
                        This modal implements a focus loop. Try tabbing through the buttons.
                        Before deleting your account, please confirm you have backed up your data.
                    </p>
                </Modal>

            </div>
        </div>
    );
}

