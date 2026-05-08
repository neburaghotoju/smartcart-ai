'use client';

import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminTopBar from '@/components/admin/AdminTopBar';
import AdminProtectedRoute from '@/components/admin/AdminProtectedRoute';
import { usePathname } from 'next/navigation';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const isLoginPage = pathname === '/admin/login';

    if (isLoginPage) {
        return <div className="bg-surface min-h-screen">{children}</div>;
    }

    return (
        <AdminProtectedRoute>
            <div className="bg-background min-h-screen">
                <AdminSidebar />
                <div className="ml-[260px] flex flex-col min-h-screen">
                    <AdminTopBar />
                    <main className="mt-16 p-gutter flex-grow max-w-[1440px] mx-auto w-full">
                        {children}
                    </main>
                    <footer className="w-full bg-background border-t border-outline-variant py-stack-md px-gutter">
                        <div className="flex justify-between items-center max-w-[1440px] mx-auto w-full">
                            <div className="flex items-center gap-2">
                                <p className="text-label-md font-label-md font-bold text-on-surface-variant uppercase">SmartCart AI</p>
                                <span className="text-body-sm text-on-surface-variant">|</span>
                                <p className="text-body-sm text-on-surface-variant">© 2026 SmartCart AI Admin Panel</p>
                            </div>
                            <div className="flex gap-6">
                                <a href="#" className="text-body-sm text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</a>
                                <a href="#" className="text-body-sm text-on-surface-variant hover:text-primary transition-colors">Terms of Service</a>
                                <a href="#" className="text-body-sm text-on-surface-variant hover:text-primary transition-colors">Support</a>
                            </div>
                        </div>
                    </footer>
                </div>
            </div>
        </AdminProtectedRoute>
    );
}
