import { LayoutDashboard, Calendar, FileClock, PieChart } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useLanguage } from '../../context/LanguageContext';

interface SidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
    const { t } = useLanguage();

    const navItems = [
        { id: 'dashboard', label: t('dashboard'), icon: LayoutDashboard },
        { id: 'calendar', label: t('calendar'), icon: Calendar },
        { id: 'timesheet', label: t('timesheet'), icon: FileClock },
        { id: 'reports', label: t('reports'), icon: PieChart },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-navy-800 border-r border-navy-700 flex flex-col">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-office-primary rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    OfficeSphere
                </h1>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-2">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onTabChange(item.id)}
                        className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                            activeTab === item.id
                                ? "bg-office-primary/10 text-office-primary"
                                : "text-gray-400 hover:bg-navy-700 hover:text-white"
                        )}
                    >
                        <item.icon className={cn(
                            "w-5 h-5 transition-colors",
                            activeTab === item.id ? "text-office-primary" : "text-gray-500 group-hover:text-white"
                        )} />
                        <span className="font-medium">{item.label}</span>
                        {activeTab === item.id && (
                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-office-primary" />
                        )}
                    </button>
                ))}
            </nav>
        </aside>
    );
}
