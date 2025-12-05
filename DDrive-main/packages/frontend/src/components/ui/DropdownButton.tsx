import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Button } from './Button';
import { User, Car, Shield, ChevronDown } from 'lucide-react';

interface DropdownButtonProps {
    label: string;
    variant: 'primary' | 'outline';
    mode: 'login' | 'signup';
    className?: string;
}

export const DropdownButton: React.FC<DropdownButtonProps> = ({ label, variant, mode, className = '' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const toggleDropdown = () => setIsOpen(!isOpen);
    const closeDropdown = () => setIsOpen(false);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const items = [
        { label: 'Rider', icon: User, role: 'rider' },
        { label: 'Driver', icon: Car, role: 'driver' },
        { label: 'Admin', icon: Shield, role: 'admin' },
    ];

    const basePath = mode === 'signup' ? '/signup' : '/login';

    return (
        <div className="relative" ref={dropdownRef}>
            <div
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
            >
                <Button
                    variant={variant}
                    className={`flex items-center justify-between gap-2 min-w-[140px] ${className}`}
                    // We can also make the button itself a link to the general page if clicked without selecting a role
                    // But usually a dropdown button just opens the dropdown. 
                    // However, the user might expect clicking "Sign Up" to go to the general sign up page.
                    // Let's make the button clickable but also hoverable for dropdown.
                    onClick={() => {
                        // Optional: Navigate to base path if clicked? 
                        // For now, let's just let it be a trigger or maybe a link.
                        // If we wrap it in Link, it might conflict with dropdown logic if not careful.
                        // Let's keep it as a button that shows dropdown on hover.
                    }}
                >
                    {label}
                    <ChevronDown size={16} />
                </Button>

                {isOpen && (
                    <div
                        className="absolute top-full left-0 w-full mt-1 bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden z-50 flex flex-col p-1"
                        style={{ minWidth: '160px' }}
                    >
                        {items.map((item) => (
                            <Link
                                key={item.role}
                                href={`${basePath}?role=${item.role}`}
                                className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:text-blue-900 hover:bg-gray-50 rounded-lg transition-all border border-transparent hover:border-gray-200"
                                onClick={closeDropdown}
                            >
                                <item.icon size={18} />
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
