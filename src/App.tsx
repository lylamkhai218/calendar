import { useState } from 'react';
import { MainLayout } from './layouts/MainLayout';
import { WeeklyGrid } from './components/Calendar/WeeklyGrid';
import { MonthlyGrid } from './components/Calendar/MonthlyGrid';
import { EventProvider } from './context/EventContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Calendar, LayoutGrid } from 'lucide-react';
import { cn } from './utils/cn';

function AppContent() {
    const [activeTab, setActiveTab] = useState('calendar');
    const [view, setView] = useState<'week' | 'month'>('week');
    const { t } = useLanguage();

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-navy-800 p-6 rounded-2xl border border-navy-700">
                                <h3 className="text-gray-400 text-sm font-medium mb-2">{t('total_hours')}</h3>
                                <p className="text-3xl font-bold text-white">42.5h</p>
                            </div>
                        ))}
                    </div>
                );
            case 'calendar':
                return view === 'week' ? <WeeklyGrid /> : <MonthlyGrid />;
            default:
                return (
                    <div className="flex items-center justify-center min-h-[400px] text-gray-500">
                        {t('coming_soon')}
                    </div>
                );
        }
    };

    return (
        <MainLayout activeTab={activeTab} onTabChange={setActiveTab}>
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold capitalize">{t(activeTab)}</h2>
                    <p className="text-gray-400">{t('manage_info')}</p>
                </div>

                {activeTab === 'calendar' && (
                    <div className="bg-navy-800 p-1 rounded-xl border border-navy-700 flex gap-1">
                        <button
                            onClick={() => setView('week')}
                            className={cn(
                                "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                                view === 'week' ? "bg-office-primary text-white" : "text-gray-400 hover:text-white"
                            )}
                        >
                            <LayoutGrid className="w-4 h-4" />
                            {t('week')}
                        </button>
                        <button
                            onClick={() => setView('month')}
                            className={cn(
                                "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                                view === 'month' ? "bg-office-primary text-white" : "text-gray-400 hover:text-white"
                            )}
                        >
                            <Calendar className="w-4 h-4" />
                            {t('month')}
                        </button>
                    </div>
                )}
            </div>
            {renderContent()}
        </MainLayout>
    );
}

function App() {
    return (
        <LanguageProvider>
            <EventProvider>
                <AppContent />
            </EventProvider>
        </LanguageProvider>
    );
}

export default App;
