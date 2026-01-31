import { useState, useEffect } from 'react';
import { X, Clock, AlignLeft, Type } from 'lucide-react';
import { cn } from '../../utils/cn';
import { EventType, CalendarEvent } from '../../context/EventContext';
import { format } from 'date-fns';

interface EventModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (event: Omit<CalendarEvent, 'id'>) => void;
    initialDate?: Date;
}

const EVENT_TYPES: { value: EventType; label: string; color: string }[] = [
    { value: 'work', label: 'Work', color: 'bg-blue-500' },
    { value: 'meeting', label: 'Meeting', color: 'bg-office-primary' },
    { value: 'break', label: 'Break', color: 'bg-yellow-500' },
    { value: 'personal', label: 'Personal', color: 'bg-purple-500' },
];

export function EventModal({ isOpen, onClose, onSubmit, initialDate }: EventModalProps) {
    const [title, setTitle] = useState('');
    const [type, setType] = useState<EventType>('work');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (isOpen && initialDate) {
            setStartTime(format(initialDate, "yyyy-MM-dd'T'HH:mm"));
            setEndTime(format(new Date(initialDate.getTime() + 60 * 60 * 1000), "yyyy-MM-dd'T'HH:mm"));
        }
    }, [isOpen, initialDate]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            title,
            type,
            start: new Date(startTime),
            end: new Date(endTime),
            description
        });
        onClose();
        resetForm();
    };

    const resetForm = () => {
        setTitle('');
        setDescription('');
        setType('work');
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-md bg-navy-800 rounded-2xl shadow-xl border border-navy-700 overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between p-4 border-b border-navy-700 bg-navy-900/50">
                    <h2 className="text-lg font-bold text-white">Add New Event</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1">Event Title</label>
                        <div className="relative">
                            <Type className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Enter event title"
                                className="w-full bg-navy-900 border border-navy-700 rounded-xl px-10 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-office-primary focus:ring-1 focus:ring-office-primary transition-all"
                                required
                                autoFocus
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-gray-400 mb-1">Start Time</label>
                            <div className="relative">
                                <Clock className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
                                <input
                                    type="datetime-local"
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}
                                    className="w-full bg-navy-900 border border-navy-700 rounded-xl pl-10 pr-3 py-2.5 text-white text-sm focus:outline-none focus:border-office-primary transition-all"
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-400 mb-1">End Time</label>
                            <input
                                type="datetime-local"
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                                className="w-full bg-navy-900 border border-navy-700 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-office-primary transition-all"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1">Event Type</label>
                        <div className="grid grid-cols-2 gap-2">
                            {EVENT_TYPES.map((t) => (
                                <button
                                    key={t.value}
                                    type="button"
                                    onClick={() => setType(t.value)}
                                    className={cn(
                                        "flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-all",
                                        type === t.value
                                            ? "border-office-primary bg-office-primary/10 text-white"
                                            : "border-navy-700 bg-navy-900 text-gray-400 hover:border-gray-500"
                                    )}
                                >
                                    <div className={cn("w-2 h-2 rounded-full", t.color)} />
                                    {t.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1">Description</label>
                        <div className="relative">
                            <AlignLeft className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Add description..."
                                className="w-full bg-navy-900 border border-navy-700 rounded-xl px-10 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-office-primary transition-all min-h-[80px]"
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 mt-6 pt-4 border-t border-navy-700">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2.5 rounded-xl border border-navy-700 text-gray-400 hover:text-white hover:bg-navy-700 transition-all font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2.5 rounded-xl bg-office-primary text-white hover:bg-office-primary/90 transition-all font-medium shadow-lg shadow-office-primary/20"
                        >
                            Create Event
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
