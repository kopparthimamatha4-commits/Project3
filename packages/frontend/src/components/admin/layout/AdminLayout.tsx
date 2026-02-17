
import React from 'react';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';
import { useRouter } from 'next/router';
import { RoleGuard } from '@/components/auth/RoleGuard';

interface AdminLayoutProps {
    children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 flex transition-colors duration-300">
            {/* Sidebar */}
            <AdminSidebar isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

            {/* Main Content Area */}
            <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
                <AdminHeader />

                <main className="flex-1 p-8 overflow-y-auto overflow-x-hidden">
                    <div className="max-w-7xl mx-auto w-full animate-fade-in">
                        <RoleGuard allowedRoles={['admin']}>
                            {children}
                        </RoleGuard>
                    </div>
                </main>
            </div>
        </div>
    );
};
