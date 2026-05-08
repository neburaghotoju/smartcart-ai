'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const menuItems = [
    { icon: 'dashboard', label: 'Dashboard', href: '/admin' },
    { icon: 'shopping_bag', label: 'Products', href: '/admin/products' },
    { icon: 'add_box', label: 'Add Product', href: '/admin/add-product' },
    { icon: 'inventory_2', label: 'Inventory', href: '/admin/inventory' },
    { icon: 'receipt_long', label: 'Orders', href: '/admin/orders' },
    { icon: 'group', label: 'Customers', href: '/admin/customers' },
    { icon: 'sell', label: 'Promotions', href: '/admin/promotions' },
    { icon: 'analytics', label: 'Analytics', href: '/admin/analytics' },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const { signOut } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await signOut();
        router.push('/admin/login');
    };

    return (
        <aside className="fixed left-0 top-0 h-full w-[260px] z-50 bg-surface border-r border-outline-variant flex flex-col py-8 overflow-y-auto">
            <div className="px-6 mb-10 flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-on-primary">
                    <span className="material-symbols-outlined">shopping_cart</span>
                </div>
                <div>
                    <h1 className="text-headline-md font-headline-md font-extrabold text-primary leading-none">SmartCart AI</h1>
                    <p className="text-label-md font-label-md text-on-surface-variant">Admin Dashboard</p>
                </div>
            </div>

            <nav className="flex-grow flex flex-col">
                <div className="space-y-1">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-6 py-3 transition-colors ${
                                    isActive
                                        ? 'text-primary bg-primary-container/10 border-l-4 border-primary font-medium'
                                        : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-high'
                                }`}
                            >
                                <span className={`material-symbols-outlined ${isActive ? 'fill-1' : ''}`}>
                                    {item.icon}
                                </span>
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </div>

                <div className="mt-auto border-t border-outline-variant/30 pt-4">
                    <Link
                        href="/admin/settings"
                        className={`flex items-center gap-3 px-6 py-3 transition-colors ${
                            pathname === '/admin/settings'
                                ? 'text-primary bg-primary-container/10 border-l-4 border-primary font-medium'
                                : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-high'
                        }`}
                    >
                        <span className="material-symbols-outlined">settings</span>
                        <span>Settings</span>
                    </Link>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-6 py-3 text-on-surface-variant hover:text-error hover:bg-error-container/10 transition-colors"
                    >
                        <span className="material-symbols-outlined">logout</span>
                        <span>Logout</span>
                    </button>
                </div>
            </nav>
        </aside>
    );
}
