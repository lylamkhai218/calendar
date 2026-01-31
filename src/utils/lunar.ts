import { Solar } from 'lunar-javascript';

export interface LunarInfo {
    day: number;
    month: number;
    year: number;
    dayString: string;
    isHoliday: boolean;
    holidayName?: string;
    holidayIcon?: string;
}

export const getLunarDate = (date: Date): LunarInfo => {
    // Solar.fromYmd(year, month, day) - month is 1-indexed in library
    const solar = Solar.fromYmd(date.getFullYear(), date.getMonth() + 1, date.getDate());
    const lunar = solar.getLunar();

    const lunarDay = lunar.getDay();
    const lunarMonth = lunar.getMonth();
    const lunarYear = lunar.getYear();

    const holidayData = getHoliday(date, lunarDay, lunarMonth);

    return {
        day: lunarDay,
        month: lunarMonth,
        year: lunarYear,
        dayString: `${lunarDay}/${lunarMonth}`,
        isHoliday: !!holidayData,
        holidayName: holidayData?.name,
        holidayIcon: holidayData?.icon
    };
};

interface HolidayData {
    name: string;
    icon?: string;
}

const getHoliday = (solarDate: Date, lunarDay: number, lunarMonth: number): HolidayData | undefined => {
    const solarDay = solarDate.getDate();
    const solarMonth = solarDate.getMonth() + 1;

    // Solar Holidays
    if (solarDay === 1 && solarMonth === 1) return { name: "Tết Dương Lịch", icon: "🎉" };
    if (solarDay === 30 && solarMonth === 4) return { name: "Ngày Giải phóng", icon: "🇻🇳" };
    if (solarDay === 1 && solarMonth === 5) return { name: "Quốc tế Lao động", icon: "🛠️" };
    if (solarDay === 2 && solarMonth === 9) return { name: "Quốc khánh", icon: "🇻🇳" };

    // Lunar Holidays
    if (lunarDay === 23 && lunarMonth === 12) return { name: "Ông Công Ông Táo", icon: "🐟" };
    if (lunarMonth === 1) {
        if (lunarDay === 1) return { name: "Mùng 1 Tết", icon: "🌸" };
        if (lunarDay === 2) return { name: "Mùng 2 Tết", icon: "🌸" };
        if (lunarDay === 3) return { name: "Mùng 3 Tết", icon: "🌸" };
    }
    if (lunarDay === 10 && lunarMonth === 3) return { name: "Giỗ Tổ Hùng Vương", icon: "🏮" };
    if (lunarDay === 5 && lunarMonth === 5) return { name: "Tết Đoan Ngọ", icon: "🦟" };
    if (lunarDay === 15 && lunarMonth === 8) return { name: "Tết Trung Thu", icon: "🥮" };

    return undefined;
};
