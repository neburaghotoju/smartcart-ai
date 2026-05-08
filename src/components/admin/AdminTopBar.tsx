'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function AdminTopBar() {
    const router = useRouter();
    const { signOut, user } = useAuth();

    const handleLogout = async () => {
        await signOut();
        router.push('/admin/login');
    };

    return (
        <header className="fixed top-0 right-0 left-[260px] z-40 bg-surface/80 backdrop-blur-md border-b border-outline-variant flex justify-between items-center h-16 px-gutter w-full">
            <div className="flex items-center flex-1 max-w-xl">
                <div className="relative w-full group">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                    <input 
                        className="w-full bg-surface-container-low border border-outline-variant rounded-full pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary focus:border-primary transition-all text-body-sm outline-none" 
                        placeholder="Search analytics, orders, or products..." 
                        type="text"
                    />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button className="hover:bg-surface-container rounded-full p-2 transition-colors relative">
                    <span className="material-symbols-outlined text-on-surface-variant">notifications</span>
                    <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
                </button>
                <div className="flex items-center gap-3 ml-2 pl-4 border-l border-outline-variant">
                    <div className="flex items-center gap-2">
                        <img 
                            alt="Admin Avatar" 
                            className="w-8 h-8 rounded-full bg-surface-container" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzhJMxNWZoYUotj0BnmRNWdCLWSOoeNIqIzs8aIlH9w92_BM27Jk42SSbyjXagxn4-zNwPYXO-9YBknQcqDNgCuep2uSGUTTZDIOCX6XNevIbEYAD2g63iPbjNVWOnmNXki08zK56xuMnltvOvu-7D8ft7Wl0LCQJ6UCZMADhcJ-GOVovIe5Pq_M9ctIgsbZXPNoyIxLzuDoMqftRVy7IgymkmDyAI6CxpTleWp5nJ22kth2AtAViU7ZMqSv1xDUJNAnd8ZHAx4gE"
                        />
                        <div className="flex flex-col">
                            <span className="text-label-md font-label-md text-on-surface leading-tight">Admin</span>
                            <span className="text-[10px] text-on-surface-variant leading-tight truncate max-w-[120px]">{user?.email}</span>
                        </div>
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-error-container/10 text-on-surface-variant hover:text-error transition-colors"
                        title="Logout"
                    >
                        <span className="material-symbols-outlined text-xl">logout</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
