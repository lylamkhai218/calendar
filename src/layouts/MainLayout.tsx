import React from 'react';
import { Sidebar } from '../components/Navigation/Sidebar';
import { Header } from '../components/Navigation/Header';

interface MainLayoutProps {
    children: React.ReactNode;
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export function MainLayout({ children, activeTab, onTabChange }: MainLayoutProps) {
    return (
        <div className="min-h-screen bg-navy-900 flex text-white font-sans selection:bg-office-primary/30">
            <Sidebar activeTab={activeTab} onTabChange={onTabChange} />

            <div className="flex-1 flex flex-col ml-64 min-w-0 transition-all duration-300">
                <Header />
                <main className="flex-1 p-8 overflow-auto">
                    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
