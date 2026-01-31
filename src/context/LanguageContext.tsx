import { createContext, useContext, useState, ReactNode } from 'react';
import { vi, enUS } from 'date-fns/locale';
import { Locale } from 'date-fns';

type Language = 'vi' | 'en';

type Translations = {
    [key in Language]: {
        [key: string]: string;
    }
};

const translations: Translations = {
    // ... existing translations ...
    en: {
        'dashboard': 'Dashboard',
        'calendar': 'Calendar',
        'timesheet': 'Timesheet',
        'reports': 'Reports',
        'today': 'Today',
        'search': 'Search...',
        'add_event': 'Add New Event',
        'event_title': 'Event Title',
        'start_time': 'Start Time',
        'end_time': 'End Time',
        'type': 'Type',
        'description': 'Description',
        'cancel': 'Cancel',
        'create': 'Create Event',
        'week': 'Week',
        'month': 'Month',
        'total_hours': 'Total Hours',
        'manage_info': 'Manage your information',
        'coming_soon': 'Coming soon...',
    },
    vi: {
        'dashboard': 'Tổng quan',
        'calendar': 'Lịch',
        'timesheet': 'Chấm công',
        'reports': 'Báo cáo',
        'today': 'Hôm nay',
        'search': 'Tìm kiếm...',
        'add_event': 'Thêm sự kiện',
        'event_title': 'Tên sự kiện',
        'start_time': 'Bắt đầu',
        'end_time': 'Kết thúc',
        'type': 'Loại',
        'description': 'Mô tả',
        'cancel': 'Hủy',
        'create': 'Tạo mới',
        'week': 'Tuần',
        'month': 'Tháng',
        'total_hours': 'Tổng giờ',
        'manage_info': 'Quản lý thông tin của bạn',
        'coming_soon': 'Đang phát triển...',
    }
};

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
    dateLocale: Locale;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>('vi');

    const t = (key: string) => {
        return translations[language][key] || key;
    };

    const dateLocale = language === 'vi' ? vi : enUS;

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, dateLocale }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
