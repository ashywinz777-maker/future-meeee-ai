"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    BarChart3, Heart, Wallet, Briefcase, Camera,
    Calendar, PieChart, MessageSquare, Target, Trophy,
    Menu, X, User, Bell, Search, Hexagon
} from "lucide-react";

const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { name: "Health", href: "/health", icon: Heart },
    { name: "Finance", href: "/finance", icon: Wallet },
    { name: "Career", href: "/career", icon: Briefcase },
    { name: "Food Scanner", href: "/food-scanner", icon: Camera },
    { name: "Habits", href: "/habits", icon: Calendar },
    { name: "Reports", href: "/reports", icon: PieChart },
    { name: "AI Coach", href: "/coach", icon: MessageSquare },
    { name: "Future Mirror", href: "/future-mirror", icon: Target },
    { name: "Achievements", href: "/achievements", icon: Trophy },
];

interface AppLayoutProps {
    children: React.ReactNode;
    userXP?: number;
    userLevel?: number;
}

export function AppLayout({ children, userXP, userLevel }: AppLayoutProps) {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const pathname = usePathname();

    return (
        <div className="min-height-screen bg-background flex text-foreground">
            {/* Sidebar - Fixed Professional Navigation */}
            <motion.aside
                initial={false}
                animate={{ width: isSidebarOpen ? 256 : 80 }}
                className="fixed left-0 top-0 h-full bg-card border-r border-border z-50 flex flex-col"
            >
                <div className="h-16 flex items-center px-6 border-b border-border">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-black group-hover:scale-110 transition-transform">
                            F
                        </div>
                        {isSidebarOpen && (
                            <span className="font-bold text-lg tracking-tight">FutureMe AI</span>
                        )}
                    </Link>
                </div>

                <nav className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-hide">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`sidebar-link ${isActive ? 'sidebar-link-active' : ''} ${!isSidebarOpen ? 'justify-center' : ''}`}
                                title={!isSidebarOpen ? item.name : undefined}
                            >
                                <item.icon size={20} className={isActive ? 'text-primary' : ''} />
                                {isSidebarOpen && <span>{item.name}</span>}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-border">
                    <button
                        onClick={() => setSidebarOpen(!isSidebarOpen)}
                        className="w-full h-10 flex items-center justify-center rounded-md hover:bg-secondary transition-colors text-muted-foreground"
                    >
                        {isSidebarOpen ? <Menu size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </motion.aside>

            {/* Main Content Area */}
            <main
                className="flex-1 transition-all duration-300 min-h-screen"
                style={{ marginLeft: isSidebarOpen ? 256 : 80 }}
            >
                {/* Header - SaaS Standard Top Bar */}
                <header className="h-16 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-40 px-8 flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="hover:text-foreground cursor-pointer">Pages</span>
                        <span className="text-secondary">/</span>
                        <span className="text-foreground font-medium capitalize">{pathname?.split('/').pop() || 'Dashboard'}</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-2 bg-secondary/50 px-3 py-1.5 rounded-md border border-border text-xs text-muted-foreground">
                            <Search size={14} />
                            <span>Search Projections...</span>
                            <span className="ml-4 opacity-50 px-1.5 py-0.5 bg-card rounded text-[10px]">⌘K</span>
                        </div>

                        <div className="flex items-center gap-4">
                            {userLevel !== undefined && (
                                <div className="hidden lg:flex items-center gap-3 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
                                    <div className="text-[10px] font-black text-amber-500 uppercase tracking-tighter">Level</div>
                                    <div className="text-sm font-bold text-amber-500">{userLevel}</div>
                                </div>
                            )}
                            {userXP !== undefined && (
                                <div className="hidden lg:flex items-center gap-3 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
                                    <div className="text-[10px] font-black text-primary uppercase tracking-tighter">XP</div>
                                    <div className="text-sm font-bold text-primary">{userXP}</div>
                                </div>
                            )}
                            <button className="text-muted-foreground hover:text-foreground relative">
                                <Bell size={20} />
                                <span className="absolute top-0 right-0 w-2 h-2 bg-destructive rounded-full border-2 border-card" />
                            </button>
                            <div className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center overflow-hidden">
                                <User size={18} className="text-muted-foreground" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dynamic Page Content */}
                <div className="p-8 pb-16">
                    {children}
                </div>
            </main>
        </div>
    );
}
