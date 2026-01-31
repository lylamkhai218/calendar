import { useState } from 'react';
import { format, startOfWeek, addDays, eachDayOfInterval, isToday, isSameDay, differenceInMinutes } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useEvents, CalendarEvent } from '../../context/EventContext';
import { EventModal } from '../Modals/EventModal';
import { getLunarDate } from '../../utils/lunar';
import { useLanguage } from '../../context/LanguageContext';

export function WeeklyGrid() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState<Date | undefined>(undefined);
    const [hoveredSlot, setHoveredSlot] = useState<{ dayIndex: number; hour: number } | null>(null);

    const { events, addEvent } = useEvents();
    const { t, dateLocale } = useLanguage();

    // Generate days for the current week
    const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 }); // Monday start
    const weekDays = eachDayOfInterval({
        start: weekStart,
        end: addDays(weekStart, 6)
    });

    // Generate time slots (6 AM to 10 PM)
    const timeSlots = Array.from({ length: 17 }, (_, i) => i + 6);

    const navigateWeek = (direction: 'prev' | 'next') => {
        setCurrentDate(prev => addDays(prev, direction === 'prev' ? -7 : 7));
    };

    const goToToday = () => setCurrentDate(new Date());

    const handleSlotClick = (day: Date, hour: number) => {
        const slotDate = new Date(day);
        slotDate.setHours(hour, 0, 0, 0);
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

    const getEventStyle = (event: CalendarEvent) => {
        const startHour = event.start.getHours();
        const startMinutes = event.start.getMinutes();
        const durationMinutes = differenceInMinutes(event.end, event.start);

        // Calculate top position relative to 6 AM start
        const top = ((startHour - 6) * 80) + ((startMinutes / 60) * 80);
        const height = (durationMinutes / 60) * 80;

        return {
            top: `${top}px`,
            height: `${height}px`,
        };
    };

    const getEventColor = (type: string) => {
        switch (type) {
            case 'work': return 'bg-blue-500/20 border-blue-500 text-blue-100';
            case 'meeting': return 'bg-office-primary/20 border-office-primary text-orange-100';
            case 'break': return 'bg-yellow-500/20 border-yellow-500 text-yellow-100';
            case 'personal': return 'bg-purple-500/20 border-purple-500 text-purple-100';
            default: return 'bg-gray-500/20 border-gray-500 text-white';
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-12rem)] bg-navy-800 rounded-2xl border border-navy-700 shadow-xl overflow-hidden">
            {/* Calendar Controls */}
            <div className="flex items-center justify-between p-4 border-b border-navy-700">
                <div className="flex items-center gap-4">
                    <h3 className="text-xl font-bold text-white capitalize">
                        {format(weekStart, 'MMMM yyyy', { locale: dateLocale })}
                    </h3>
                    <div className="flex items-center gap-1 bg-navy-900 rounded-lg p-1">
                        <button
                            onClick={() => navigateWeek('prev')}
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
                            onClick={() => navigateWeek('next')}
                            className="p-1 hover:bg-navy-700 rounded text-gray-400 hover:text-white transition-colors"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Calendar Header (Days) */}
            <div className="flex border-b border-navy-700">
                <div className="w-16 flex-none border-r border-navy-700 bg-navy-900/50" />
                {weekDays.map((day) => {
                    const lunar = getLunarDate(day);
                    return (
                        <div
                            key={day.toISOString()}
                            className={cn(
                                "flex-1 py-3 text-center border-r border-navy-700 last:border-r-0 transition-colors relative group/header min-h-[90px]",
                                isToday(day) ? "bg-office-primary/5" : "bg-navy-900/30",
                                lunar.isHoliday && "bg-red-500/10"
                            )}
                        >
                            <p className={cn(
                                "text-xs font-medium uppercase mb-1",
                                isToday(day) ? "text-office-primary" : "text-gray-500"
                            )}>
                                {format(day, 'EEE', { locale: dateLocale })}
                            </p>
                            <div className={cn(
                                "text-xl font-bold flex items-center justify-center gap-1",
                                isToday(day) ? "text-white" : "text-gray-400",
                                lunar.isHoliday && "text-red-400"
                            )}>
                                <span>{format(day, 'd')}</span>
                                {lunar.isHoliday && (
                                    <span className="text-base" title={lunar.holidayName}>
                                        {lunar.holidayIcon || "★"}
                                    </span>
                                )}
                            </div>
                            <p className={cn(
                                "text-xs mt-1 font-serif opacity-70",
                                lunar.isHoliday ? "text-red-400 font-medium" : "text-gray-500"
                            )}>
                                {lunar.dayString}
                            </p>

                            {lunar.isHoliday && (
                                <div className="absolute top-1 right-1 opacity-0 group-hover/header:opacity-100 transition-opacity pointer-events-none">
                                    <div className="bg-navy-900 border border-navy-700 text-[10px] text-white px-2 py-1 rounded shadow-lg whitespace-nowrap z-50 flex items-center gap-1">
                                        <span>{lunar.holidayIcon}</span>
                                        <span>{lunar.holidayName}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Scrollable Grid Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="flex relative min-h-[1360px]" onMouseLeave={() => setHoveredSlot(null)}> {/* 17 hours * 80px */}
                    {/* Time Column */}
                    <div className="w-16 flex-none border-r border-navy-700 bg-navy-900/30 sticky left-0 z-10">
                        {timeSlots.map((hour) => (
                            <div key={hour} className={cn(
                                "h-20 border-b border-navy-700/50 relative transition-colors",
                                hoveredSlot?.hour === hour && "bg-white/[0.03]"
                            )}>
                                <span className="absolute -top-3 right-2 text-xs text-gray-500 font-medium">
                                    {hour}:00
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Day Columns */}
                    {weekDays.map((day, dayIndex) => {
                        const isHoveredCol = hoveredSlot?.dayIndex === dayIndex;
                        return (
                            <div
                                key={day.toISOString()}
                                className={cn(
                                    "flex-1 border-r border-navy-700/50 last:border-r-0 relative transition-colors",
                                    isHoveredCol && "bg-white/[0.03]"
                                )}
                            >
                                {/* Grid Lines & Click Handlers */}
                                {timeSlots.map((hour) => {
                                    const isHoveredRow = hoveredSlot?.hour === hour;

                                    return (
                                        <div
                                            key={hour}
                                            onClick={() => handleSlotClick(day, hour)}
                                            onMouseEnter={() => setHoveredSlot({ dayIndex, hour })}
                                            className={cn(
                                                "h-20 border-b border-navy-700/50 group transition-colors relative cursor-pointer",
                                                isHoveredRow && !isHoveredCol && "bg-white/[0.03]",
                                                // We don't need generic hover:bg-white here because the column/row highlighting takes precedence
                                                // But we can keep the exact cell highlight if desired, or let the intersection handle it.
                                            )}
                                        >
                                            <button className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 flex items-center justify-center pointer-events-none">
                                                <div className="bg-office-primary/20 text-office-primary rounded p-1">
                                                    <span className="text-xs font-bold">+</span>
                                                </div>
                                            </button>
                                        </div>
                                    );
                                })}

                                {/* Events Rendering */}
                                {getEventsForDay(day).map(event => (
                                    <div
                                        key={event.id}
                                        className={cn(
                                            "absolute left-1 right-1 rounded-lg border-l-4 p-2 text-xs overflow-hidden transition-all hover:scale-[1.02] hover:z-20 cursor-pointer shadow-sm",
                                            getEventColor(event.type)
                                        )}
                                        style={getEventStyle(event)}
                                    >
                                        <div className="font-bold truncate">{event.title}</div>
                                        <div className="opacity-75 text-[10px] truncate">
                                            {format(event.start, 'h:mm a')} - {format(event.end, 'h:mm a')}
                                        </div>
                                    </div>
                                ))}

                                {/* Current Time Indicator (if today) */}
                                {isToday(day) && (
                                    <div
                                        className="absolute left-0 right-0 border-t-2 border-office-primary z-20 pointer-events-none"
                                        style={{
                                            top: `${((new Date().getHours() - 6) * 80) + ((new Date().getMinutes() / 60) * 80)}px`,
                                            display: new Date().getHours() >= 6 && new Date().getHours() <= 22 ? 'block' : 'none'
                                        }}
                                    >
                                        <div className="absolute -left-1.5 -top-1.5 w-3 h-3 bg-office-primary rounded-full" />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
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
