
import { Bell, Search } from 'lucide-react';
import { format } from 'date-fns';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';

export function Header() {
    const today = new Date();
    const { language, setLanguage, t, dateLocale } = useLanguage();

    return (
        <header className="h-16 border-b border-navy-700 bg-navy-900/50 backdrop-blur-sm sticky top-0 z-10 px-8 flex items-center justify-between">
            <div className="flex flex-col">
                <h2 className="text-lg font-semibold text-white capitalize">
                    {format(today, 'MMMM yyyy', { locale: dateLocale })}
                </h2>
                <p className="text-sm text-gray-400 capitalize">
                    {format(today, 'EEEE, do', { locale: dateLocale })}
                </p>
            </div>

            <div className="flex items-center gap-4">
                {/* Language Switcher */}
                <div className="flex items-center bg-navy-800 rounded-lg p-1 border border-navy-700">
                    <button
                        onClick={() => setLanguage('vi')}
                        className={cn(
                            "px-2 py-1 rounded text-xs font-bold transition-colors",
                            language === 'vi' ? "bg-office-primary text-white" : "text-gray-400 hover:text-white"
                        )}
                    >
                        VI
                    </button>
                    <button
                        onClick={() => setLanguage('en')}
                        className={cn(
                            "px-2 py-1 rounded text-xs font-bold transition-colors",
                            language === 'en' ? "bg-office-primary text-white" : "text-gray-400 hover:text-white"
                        )}
                    >
                        EN
                    </button>
                </div>

                <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder={t('search')}
                        className="bg-navy-800 border-none rounded-full py-2 pl-10 pr-4 text-sm text-white focus:ring-1 focus:ring-office-primary outline-none w-64 placeholder-gray-500"
                    />
                </div>

                <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-office-primary rounded-full border-2 border-navy-900" />
                </button>
            </div>
        </header>
    );
}
