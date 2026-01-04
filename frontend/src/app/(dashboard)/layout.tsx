'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    BarChart3,
    Users,
    BookOpen,
    Settings,
    Bell,
    LogOut,
    LayoutDashboard,
    Calendar,
    FileText,
    UserCircle,
    Menu,
    X
} from 'lucide-react';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const pathname = usePathname();

    const menuItems = [
        { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
        { name: 'Manage Users', href: '/admin/users', icon: Users },
        { name: 'Academics', href: '/admin/academics', icon: BookOpen },
        { name: 'Placement Cell', href: '/admin/placements', icon: BarChart3 },
        { name: 'Events & News', href: '/admin/events', icon: Calendar },
        { name: 'Applications', href: '/admin/applications', icon: FileText },
        { name: 'Settings', href: '/admin/settings', icon: Settings },
    ];

    return (
        <div className="flex bg-muted/30 min-h-screen">
            {/* Sidebar */}
            <aside
                className={`fixed lg:static inset-y-0 left-0 z-50 bg-primary text-white transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'} transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
            >
                <div className="p-6 flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-3 overflow-hidden">
                        <div className="bg-accent p-2 rounded-lg shrink-0">
                            <UserCircle className="h-6 w-6 text-primary" />
                        </div>
                        {sidebarOpen && <span className="font-bold text-xl tracking-tight">ADMIN-P</span>}
                    </Link>
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden text-white/70">
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <nav className="mt-6 px-3 space-y-1">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-accent text-primary font-bold' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}
                            >
                                <item.icon className={`h-5 w-5 ${isActive ? 'text-primary' : 'text-white/60'}`} />
                                {sidebarOpen && <span>{item.name}</span>}
                            </Link>
                        );
                    })}
                </nav>

                <div className="absolute bottom-4 w-full px-3">
                    <button className="flex items-center space-x-3 w-full px-4 py-3 text-white/60 hover:bg-red-500/20 hover:text-red-400 rounded-xl transition-all">
                        <LogOut className="h-5 w-5" />
                        {sidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="bg-white border-b border-border h-16 flex items-center justify-between px-8 shrink-0">
                    <div className="flex items-center space-x-4">
                        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-muted-foreground p-2 hover:bg-muted rounded-lg">
                            <Menu className="h-6 w-6" />
                        </button>
                        <h2 className="text-xl font-bold text-primary capitalize">{pathname.split('/').pop() || 'Dashboard'}</h2>
                    </div>
                    <div className="flex items-center space-x-6">
                        <div className="relative">
                            <Bell className="h-6 w-6 text-muted-foreground cursor-pointer" />
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">3</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <div className="text-right">
                                <p className="text-sm font-bold text-primary">Dharaneesh</p>
                                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Super Admin</p>
                            </div>
                            <div className="w-10 h-10 bg-accent rounded-full border-2 border-white shadow-sm" />
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="p-8 overflow-y-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
