import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, startOfWeek, endOfWeek, isToday, isSameMonth, isSameDay, addDays } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useEvents, CalendarEvent } from '../../context/EventContext';
import { useLanguage } from '../../context/LanguageContext';
import { getLunarDate } from '../../utils/lunar';
import { EventModal } from '../Modals/EventModal';

export function MonthlyGrid() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState<Date | undefined>(undefined);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const { events, addEvent } = useEvents();
    const { t, dateLocale } = useLanguage();

    // Generate days for the current month view (including padding days)
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const calendarDays = eachDayOfInterval({
        start: startDate,
        end: endDate
    });

    const navigateMonth = (direction: 'prev' | 'next') => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(prev.getMonth() + (direction === 'prev' ? -1 : 1));
            return newDate;
        });
    };

    const goToToday = () => setCurrentDate(new Date());

    const handleDayClick = (day: Date) => {
        const slotDate = new Date(day);
        slotDate.setHours(9, 0, 0, 0); // Default to 9 AM
        setSelectedSlot(slotDate);
        setIsModalOpen(true);
    };

    const handleCreateEvent = (eventData: Omit<CalendarEvent, 'id'>) => {
        addEvent(eventData);
        setIsModalOpen(false);
    };

    const getEventsForDay = (day: Date) => {
        return events.filter(event => isSameDay(event.start, day));
    };

    const getEventColor = (type: string) => {
        switch (type) {
            case 'work': return 'bg-blue-500';
            case 'meeting': return 'bg-office-primary';
            case 'break': return 'bg-yellow-500';
            case 'personal': return 'bg-purple-500';
            default: return 'bg-gray-500';
        }
    };


    return (
        <div className="flex flex-col h-[calc(100vh-12rem)] bg-navy-800 rounded-2xl border border-navy-700 shadow-xl overflow-hidden">
            {/* Calendar Controls */}
            <div className="flex items-center justify-between p-4 border-b border-navy-700">
                <div className="flex items-center gap-4">
                    <h3 className="text-xl font-bold text-white capitalize">
                        {format(currentDate, 'MMMM yyyy', { locale: dateLocale })}
                    </h3>
                    <div className="flex items-center gap-1 bg-navy-900 rounded-lg p-1">
                        <button
                            onClick={() => navigateMonth('prev')}
                            className="p-1 hover:bg-navy-700 rounded text-gray-400 hover:text-white transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        <button
                            onClick={goToToday}
                            className="px-3 py-1 text-sm font-medium text-gray-400 hover:text-white hover:bg-navy-700 rounded transition-colors"
                        >
                            {t('today')}
                        </button>

                        <button
                            onClick={() => navigateMonth('next')}
                            className="p-1 hover:bg-navy-700 rounded text-gray-400 hover:text-white transition-colors"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Weekday Header */}
            <div className="grid grid-cols-7 border-b border-navy-700 bg-navy-900/30">
                {[0, 1, 2, 3, 4, 5, 6].map(i => {
                    // Get weekday name from valid date
                    const dayName = format(addDays(startDate, i), 'EEE', { locale: dateLocale });
                    return (
                        <div key={i} className="py-2 text-center text-xs font-semibold text-gray-500 uppercase">
                            {dayName}
                        </div>
                    );
                })}
            </div>

            {/* Days Grid */}
            <div className="flex-1 grid grid-cols-7 grid-rows-6" onMouseLeave={() => setHoveredIndex(null)}>
                {calendarDays.map((day, idx) => {
                    const lunar = getLunarDate(day);
                    const dayEvents = getEventsForDay(day);
                    const isCurrentMonth = isSameMonth(day, monthStart);

                    const updateHover = () => setHoveredIndex(idx);

                    const isHoveredRow = hoveredIndex !== null && Math.floor(idx / 7) === Math.floor(hoveredIndex / 7);
                    const isHoveredCol = hoveredIndex !== null && idx % 7 === hoveredIndex % 7;
                    const isHovered = isHoveredRow || isHoveredCol;

                    return (
                        <div
                            key={day.toISOString()}
                            onClick={() => handleDayClick(day)}
                            onMouseEnter={updateHover}
                            className={cn(
                                "border-r border-b border-navy-700/50 p-2 relative group cursor-pointer transition-colors",
                                !isCurrentMonth && "bg-black/20 opacity-50",
                                isToday(day) ? "bg-office-primary/5" : (isHovered ? "bg-white/[0.03]" : "hover:bg-white/[0.02]"),
                                lunar.isHoliday && isCurrentMonth && "bg-red-500/10"
                            )}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <div className="flex flex-col items-start gap-0.5">
                                    <span className={cn(
                                        "text-sm font-bold w-6 h-6 flex items-center justify-center rounded-full",
                                        isToday(day) ? "bg-office-primary text-white" : (isCurrentMonth ? "text-gray-300" : "text-gray-600"),
                                        lunar.isHoliday && isCurrentMonth && !isToday(day) && "text-red-400"
                                    )}>
                                        {format(day, 'd')}
                                    </span>
                                    <div className="flex items-center gap-1">
                                        <span className={cn(
                                            "text-[10px] font-serif",
                                            lunar.isHoliday && isCurrentMonth ? "text-red-400 font-bold" : "text-gray-500"
                                        )}>
                                            {lunar.dayString}
                                        </span>
                                    </div>
                                </div>

                                {lunar.isHoliday && isCurrentMonth && (
                                    <div
                                        className="text-lg leading-none cursor-help"
                                        title={lunar.holidayName}
                                    >
                                        {lunar.holidayIcon || "★"}
                                    </div>
                                )}
                            </div>

                            {/* Event Dots/Bars */}
                            <div className="space-y-1 overflow-hidden max-h-[50px]">
                                {dayEvents.slice(0, 3).map(event => (
                                    <div
                                        key={event.id}
                                        className={cn(
                                            "text-[10px] px-1.5 py-0.5 rounded truncate text-white/90 font-medium",
                                            getEventColor(event.type)
                                        )}
                                    >
                                        {event.title}
                                    </div>
                                ))}
                                {dayEvents.length > 3 && (
                                    <div className="text-[10px] text-gray-500 pl-1">
                                        + {dayEvents.length - 3} more
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            <EventModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleCreateEvent}
                initialDate={selectedSlot}
            />
        </div>
    );
}
