import React, { useState, useEffect, useMemo } from 'react';
import { getHistoryItems, deleteHistoryItem } from '../../services/galleryService';
import { HistoryItem } from '../../types';
import { Card, Select, Input } from '../ui/CommonUI';
import { TrashIcon, ImageIcon } from '../icons/Icons';

export const HistoryView: React.FC = () => {
    const [items, setItems] = useState<HistoryItem[]>([]);
    const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'toolName'>('newest');
    const [filterTool, setFilterTool] = useState<string>('ឧបករណ៍ទាំងអស់');
    const [startDate, setStartDate] = useState<string>('');
    const [endDate, setEndDate] = useState<string>('');

    useEffect(() => {
        setItems(getHistoryItems());
    }, []);

    const handleDelete = (id: string) => {
        if (window.confirm('តើអ្នកប្រាកដទេថាចង់លុបរូបភាពនេះ?')) {
            deleteHistoryItem(id);
            setItems(items.filter(item => item.id !== id));
        }
    };

    const toolOptions = useMemo(() => {
        const tools = new Set(items.map(item => item.toolName));
        return ['ឧបករណ៍ទាំងអស់', ...Array.from(tools)];
    }, [items]);

    const filteredAndSortedItems = useMemo(() => {
        let result = [...items];

        if (filterTool !== 'ឧបករណ៍ទាំងអស់') {
             result = result.filter(item => item.toolName === filterTool);
        }

        if (startDate) {
            const startTimestamp = new Date(startDate).setHours(0, 0, 0, 0);
            result = result.filter(item => item.timestamp >= startTimestamp);
        }
        if (endDate) {
            const endTimestamp = new Date(endDate).setHours(23, 59, 59, 999);
            result = result.filter(item => item.timestamp <= endTimestamp);
        }

        result.sort((a, b) => {
            if (sortOrder === 'newest') {
                return b.timestamp - a.timestamp;
            }
            if (sortOrder === 'oldest') {
                return a.timestamp - b.timestamp;
            }
            if (sortOrder === 'toolName') {
                return a.toolName.localeCompare(b.toolName);
            }
            return 0;
        });

        return result;
    }, [items, sortOrder, filterTool, startDate, endDate]);
    
    // FIX: A helper function to map state to display text and back.
    const getSortDisplayValue = () => {
        if (sortOrder === 'newest') return 'ថ្មី​បំផុត​មុន';
        if (sortOrder === 'oldest') return 'ចាស់​បំផុត​មុន';
        return 'ឈ្មោះឧបករណ៍';
    };

    const handleSortChange = (value: string) => {
        if (value === 'ថ្មី​បំផុត​មុន') setSortOrder('newest');
        else if (value === 'ចាស់​បំផុត​មុន') setSortOrder('oldest');
        else setSortOrder('toolName');
    };


    if (items.length === 0) {
        return (
            <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center">
                <ImageIcon />
                <h2 className="text-2xl font-bold mt-4 text-text-light dark:text-text-dark">ប្រវត្តិរបស់អ្នកនៅទទេ</h2>
                <p className="mt-2 text-text-muted-light dark:text-text-muted-dark">ចាប់ផ្តើមបង្កើតរូបភាពដោយប្រើឧបករណ៍នានា ហើយរូបភាពទាំងនោះនឹងបង្ហាញនៅទីនេះដោយស្វ័យប្រវត្តិ។</p>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h1 className="text-3xl font-bold text-text-light dark:text-text-dark shrink-0">ប្រវត្តិ</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                    <Input
                        label="ចាប់ពីថ្ងៃ"
                        type="date"
                        value={startDate}
                        onChange={e => setStartDate(e.target.value)}
                    />
                     <Input
                        label="ដល់ថ្ងៃ"
                        type="date"
                        value={endDate}
                        onChange={e => setEndDate(e.target.value)}
                        min={startDate}
                    />
                    <Select
                        label="តម្រៀបតាម"
                        // FIX: Added 'Tool Name' to the list of sorting options.
                        options={['ថ្មី​បំផុត​មុន', 'ចាស់​បំផុត​មុន', 'ឈ្មោះឧបករណ៍']}
                        value={getSortDisplayValue()}
                        onChange={e => handleSortChange(e.target.value)}
                    />
                    <Select
                        label="ត្រងតាមឧបករណ៍"
                        options={toolOptions}
                        value={filterTool}
                        onChange={e => setFilterTool(e.target.value)}
                    />
                </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredAndSortedItems.map(item => (
                    <Card key={item.id} className="p-0 relative group overflow-hidden shadow-lg">
                        <img src={item.imageData} alt={item.toolName} className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                           <div className="absolute bottom-0 left-0 p-4 text-white w-full">
                                <h3 className="font-bold text-md drop-shadow-md">{item.toolName}</h3>
                                <p className="text-xs drop-shadow-md">{new Date(item.timestamp).toLocaleDateString('km-KH', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                           </div>
                           <button 
                                onClick={() => handleDelete(item.id)}
                                className="absolute top-2 right-2 p-2 rounded-full bg-red-600/80 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transform scale-75 group-hover:scale-100 transition-transform duration-300"
                                aria-label="Delete image"
                           >
                                <TrashIcon />
                           </button>
                        </div>
                    </Card>
                ))}
            </div>
            {filteredAndSortedItems.length === 0 && (
                 <div className="col-span-full text-center py-16">
                    <p className="text-text-muted-light dark:text-text-muted-dark">មិនមានរូបភាពត្រូវនឹងតម្រងរបស់អ្នកទេ។</p>
                </div>
            )}
        </div>
    );
};