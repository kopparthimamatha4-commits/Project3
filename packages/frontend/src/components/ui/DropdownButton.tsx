import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Button } from './Button';
import { User, CarFront, ChevronDown } from 'lucide-react';

interface DropdownButtonProps {
    label: string | React.ReactNode;
    variant: 'primary' | 'outline';
    mode: 'login' | 'signup';
    className?: string;
    shape?: 'rounded' | 'pill';
    hideChevron?: boolean;
    size?: 'sm' | 'md' | 'lg';
}

export const DropdownButton: React.FC<DropdownButtonProps> = ({ label, variant, mode, className = '', shape = 'rounded', hideChevron = false, size = 'md' }) => {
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
        { label: 'Driver', icon: CarFront, role: 'driver' },
    ];

    const basePath = mode === 'signup' ? '/signup' : '/login';

    return (
        <div className="relative" ref={dropdownRef}>
            <Button
                variant={variant}
                shape={shape}
                size={size}
                className={`flex items-center justify-between gap-3 min-w-[140px] group ${className}`}
                onClick={toggleDropdown}
                aria-haspopup="true"
                aria-expanded={isOpen}
                aria-controls={`dropdown-menu`}
            >
                {label}
                {!hideChevron && (
                    <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                )}
            </Button>

            {isOpen && (
                <div
                    id={`dropdown-${label}`}
                    className="absolute top-full left-0 w-full mt-1 bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden z-50 flex flex-col p-1 animate-fade-in"
                    style={{ minWidth: '160px' }}
                    role="menu"
                >
                    {items.map((item) => (
                        <Link
                            key={item.role}
                            href={`${basePath}?role=${item.role}`}
                            className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:text-blue-900 hover:bg-slate-50 focus:bg-slate-50 rounded-lg transition-all border border-transparent hover:border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-inset"
                            onClick={closeDropdown}
                            role="menuitem"
                        >
                            <item.icon size={18} />
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );

};
