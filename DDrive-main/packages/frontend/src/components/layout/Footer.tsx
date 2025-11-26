import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer 
            className="border-t py-8 text-center"
            style={{ 
                backgroundColor: '#FFFFFF',
                borderTopColor: '#E5E5E5'
            }}
        >
            <p style={{ color: '#333333' }}>
                &copy; {new Date().getFullYear()} D-Drive. All rights reserved.
            </p>
        </footer>
    );
};
