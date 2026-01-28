import React from 'react';

interface PageContainerProps {
    children: React.ReactNode;
    className?: string;
}

export const PageContainer = ({ children, className = "" }: PageContainerProps) => {
    return (
        <div className={`min-h-screen bg-[#F8FAFC] pb-24 pt-6 px-4 md:px-8 font-sans ${className}`}>
            <div className="max-w-md md:max-w-2xl lg:max-w-4xl mx-auto w-full transition-all duration-300">
                {children}
            </div>
        </div>
    );
};
