import React from 'react';
<<<<<<< HEAD
import Link from 'next/link';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
            <div className="max-w-6xl mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-bold text-white mb-4">D-Drive</h3>
                        <p className="text-sm text-slate-400 mb-4">
                            Your trusted partner for safe, reliable, and affordable rides. Join the revolution in transportation today.
                        </p>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Product</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/ride" className="hover:text-white transition-colors">Ride</Link></li>
                            <li><Link href="/drive" className="hover:text-white transition-colors">Drive</Link></li>
                            <li><Link href="/business" className="hover:text-white transition-colors">Business</Link></li>
                            <li><Link href="/safety" className="hover:text-white transition-colors">Safety</Link></li>
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                            <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                            <li><Link href="/press" className="hover:text-white transition-colors">Press</Link></li>
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Support</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
                            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-500">
                        &copy; {new Date().getFullYear()} D-Drive Inc. All rights reserved.
                    </p>

                    {/* Social Icons (Placeholders) */}
                    <div className="flex gap-4">
                        <a href="#" className="text-slate-400 hover:text-white transition-colors text-xl">𝕏</a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors text-xl">📘</a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors text-xl">📸</a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors text-xl">💼</a>
                    </div>
                </div>
            </div>
=======

export const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-50 border-t border-gray-200 py-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} D-Drive. All rights reserved.</p>
>>>>>>> origin/feature/all-ui-updates
        </footer>
    );
};
