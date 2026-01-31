import React, { createContext, useContext, useState, ReactNode } from 'react';

export type EventType = 'work' | 'meeting' | 'break' | 'personal';

export interface CalendarEvent {
    id: string;
    title: string;
    start: Date;
    end: Date;
    type: EventType;
    description?: string;
}

interface EventContextType {
    events: CalendarEvent[];
    addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
    updateEvent: (id: string, event: Partial<CalendarEvent>) => void;
    deleteEvent: (id: string) => void;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

const DEFAULT_EVENTS: CalendarEvent[] = [
    {
        id: '1',
        title: 'Team Standup',
        start: new Date(new Date().setHours(10, 0, 0, 0)),
        end: new Date(new Date().setHours(11, 0, 0, 0)),
        type: 'meeting',
        description: 'Daily sync with the dev team'
    }
];

export function EventProvider({ children }: { children: ReactNode }) {
    const [events, setEvents] = useState<CalendarEvent[]>(() => {
        const savedEvents = localStorage.getItem('calendar_events');
        if (savedEvents) {
            try {
                // Parse strings back into Date objects
                const parsed = JSON.parse(savedEvents, (key, value) => {
                    if (key === 'start' || key === 'end') {
                        return new Date(value);
                    }
                    return value;
                });

                // Validate that result is an array
                if (Array.isArray(parsed)) {
                    return parsed;
                }
                console.warn("Parsed events is not an array, resetting.");
                return DEFAULT_EVENTS;
            } catch (e) {
                console.error("Failed to parse events from local storage", e);
                return DEFAULT_EVENTS;
            }
        }
        // Default initial data if nothing saved
        return DEFAULT_EVENTS;
    });

    // Save to LocalStorage whenever events change
    React.useEffect(() => {
        localStorage.setItem('calendar_events', JSON.stringify(events));
    }, [events]);

    const addEvent = (newEvent: Omit<CalendarEvent, 'id'>) => {
        const event = {
            ...newEvent,
            id: Math.random().toString(36).substr(2, 9),
        };
        setEvents(prev => [...prev, event]);
    };

    const updateEvent = (id: string, updatedFields: Partial<CalendarEvent>) => {
        setEvents(prev => prev.map(event =>
            event.id === id ? { ...event, ...updatedFields } : event
        ));
    };

    const deleteEvent = (id: string) => {
        setEvents(prev => prev.filter(event => event.id !== id));
    };

    return (
        <EventContext.Provider value={{ events, addEvent, updateEvent, deleteEvent }}>
            {children}
        </EventContext.Provider>
    );
}

export function useEvents() {
    const context = useContext(EventContext);
    if (context === undefined) {
        throw new Error('useEvents must be used within an EventProvider');
    }
    return context;
}
