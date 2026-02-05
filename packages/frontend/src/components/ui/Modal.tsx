<<<<<<< HEAD
import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

export interface ModalProps {
    /** Whether the modal is open */
    isOpen: boolean;
    /** Callback to close the modal */
    onClose: () => void;
    /** Modal title displayed in the header */
    title?: React.ReactNode;
    /** Content of the modal */
    children?: React.ReactNode;
    /** Style variant of the modal */
    variant?: "standard" | "fullscreen" | "confirm";
    /** Width size of the modal (standard variant only) */
    size?: "sm" | "md" | "lg";
    /** Label for the confirm button (confirm variant only) */
    confirmLabel?: string;
    /** Label for the cancel button (confirm variant only) */
    cancelLabel?: string;
    /** Callback when confirm button is clicked */
    onConfirm?: () => void;
    /** Additional CSS classes */
    className?: string;
    /** Whether to show the close button */
    showCloseButton?: boolean;
}

// Hook to handle deferred unmounting for exit animations
const useDelayUnmount = (isMounted: boolean, delayTime: number) => {
    const [shouldRender, setShouldRender] = useState(false);

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;
        if (isMounted && !shouldRender) {
            setShouldRender(true);
        } else if (!isMounted && shouldRender) {
            timeoutId = setTimeout(() => setShouldRender(false), delayTime);
        }
        return () => clearTimeout(timeoutId);
    }, [isMounted, delayTime, shouldRender]);

    return shouldRender;
};

/**
 * Reusable Modal component with transitions, variants, and accessibility features.
 * 
 * Usage:
 * <Modal isOpen={isOpen} onClose={closeModal} title="My Modal">
 *   <p>Content goes here...</p>
 * </Modal>
 */
export const Modal: React.FC<ModalProps> = ({
    isOpen,
    onClose,
    title,
    children,
    variant = "standard",
    size = "md",
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    onConfirm,
    className = "",
    showCloseButton = true
}) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const shouldRender = useDelayUnmount(isOpen, 200); // Wait for transition duration

    // Focus Trap & Keyboard Handling
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
            if (e.key === 'Tab' && modalRef.current) {
                const focusableElements = modalRef.current.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );

                if (focusableElements.length === 0) return;

                const firstElement = focusableElements[0] as HTMLElement;
                const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        lastElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        firstElement.focus();
                        e.preventDefault();
                    }
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden'; // Lock Body Scroll

        // Initial Focus
        const timer = setTimeout(() => {
            if (modalRef.current) {
                const firstElement = modalRef.current.querySelector('button, input, [tabindex]') as HTMLElement;
                firstElement?.focus();
            }
        }, 50);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset'; // Unlock Body Scroll
            clearTimeout(timer);
        };
    }, [isOpen, onClose]);

    if (!shouldRender) return null;

    // --- Styles ---

    const getSizeClasses = () => {
        if (variant === 'fullscreen') return 'w-screen h-screen max-w-none rounded-none m-0';
        switch (size) {
            case 'sm': return 'max-w-sm';
            case 'lg': return 'max-w-4xl';
            default: return 'max-w-[400px]'; // md - compact small card
        }
    };

    const getVariantClasses = () => {
        if (variant === 'fullscreen') return 'h-screen w-screen';
        return 'rounded-2xl shadow-2xl m-4';
    };

    const isConfirm = variant === 'confirm';

    // Animation Classes
    const overlayClasses = isOpen ? "opacity-100" : "opacity-0";

    // Transition logic: 
    // If open: scale-100 opacity-100
    // If closed: scale-95 opacity-0 (for standard) OR translate-y-full (for fullscreen)
    let contentClasses = "";
    if (isOpen) {
        contentClasses = variant === 'fullscreen' ? "translate-y-0 opacity-100" : "scale-100 opacity-100";
    } else {
        contentClasses = variant === 'fullscreen' ? "translate-y-full opacity-0" : "scale-95 opacity-0";
    }

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center transition-all duration-200 ${!isOpen ? 'pointer-events-none' : ''}`}
            role="dialog"
            aria-modal="true"
        >
            {/* Backdrop */}
            <div
                className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-200 ${overlayClasses}`}
                onClick={variant !== 'fullscreen' ? onClose : undefined}
                aria-hidden="true"
            />

            {/* Modal Panel */}
            <div
                ref={modalRef}
                className={`relative bg-white w-full transition-all duration-300 ease-out transform
                    ${getSizeClasses()}
                    ${getVariantClasses()}
                    ${contentClasses}
                    ${className}
                `}
            >
                {/* Header: Show if there's a title OR if it's fullscreen OR if explicitly standard (close button always nice) */}
                {(title || variant === 'fullscreen' || variant === 'standard') && (
                    <div className={`flex items-center justify-between p-6 ${variant === 'fullscreen' ? 'border-b border-slate-100' : ''}`}>
                        {/* Title or Empty space for spacing if no title */}
                        <div className="flex-1">
                            {title && (
                                typeof title === 'string'
                                    ? <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
                                    : title
                            )}
                        </div>

                        {/* Close Button */}
                        {showCloseButton && (
                            <button
                                onClick={onClose}
                                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all ml-2 focus:outline-none"
                                aria-label="Close"
                            >
                                <X size={22} />
                            </button>
                        )}
                    </div>
                )}

                {/* Body */}
                <div className={`p-6 ${variant === 'fullscreen' ? 'overflow-auto h-[calc(100vh-80px)]' : ''}`}>
                    {children}

                    {isConfirm && (
                        <div className="mt-8 flex justify-end gap-3">
                            <button
                                onClick={onClose}
                                className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
                            >
                                {cancelLabel}
                            </button>
                            <button
                                onClick={() => { onConfirm?.(); onClose(); }}
                                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200/50 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
                            >
                                {confirmLabel}
                            </button>
                        </div>
                    )}
                </div>
=======
import React from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                    {title && <h2 className="text-xl font-bold">{title}</h2>}
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">&times;</button>
                </div>
                <div>{children}</div>
>>>>>>> origin/feature/all-ui-updates
            </div>
        </div>
    );
};
