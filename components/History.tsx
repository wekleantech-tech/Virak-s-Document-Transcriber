import React from 'react';
import { TranscriptionHistoryItem } from '../types';
import Icon from './Icon';

interface HistoryProps {
    history: TranscriptionHistoryItem[];
    onSelectItem: (item: TranscriptionHistoryItem) => void;
    onDeleteItem: (id: number) => void;
    onClearAll: () => void;
}

const History: React.FC<HistoryProps> = ({ history, onSelectItem, onDeleteItem, onClearAll }) => {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString(undefined, {
            dateStyle: 'medium',
            timeStyle: 'short',
        });
    };

    return (
        <div className="pt-4 mt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                    <Icon name="history" className="w-6 h-6 text-tg-hint" />
                    <h2 className="text-lg font-semibold text-tg-text">History</h2>
                </div>
                {history.length > 0 && (
                     <button
                        onClick={onClearAll}
                        className="px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-tg-bg focus:ring-red-500"
                    >
                        Clear All
                    </button>
                )}
            </div>

            {history.length === 0 ? (
                 <div className="text-center py-8 px-4 bg-tg-secondary-bg rounded-lg">
                    <p className="text-tg-hint">No past transcriptions found.</p>
                </div>
            ) : (
                <ul className="space-y-3">
                    {history.map(item => (
                        <li key={item.id} className="bg-tg-secondary-bg rounded-lg shadow-sm transition-all hover:shadow-md">
                            <div className="p-4 flex items-start justify-between gap-4">
                                <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onSelectItem(item)}>
                                    <p className="font-semibold text-tg-text truncate" title={item.fileName}>{item.fileName}</p>
                                    <p className="text-sm text-tg-hint mt-1 line-clamp-2">
                                        {item.text || 'No text transcribed.'}
                                    </p>
                                    <p className="text-xs text-tg-hint mt-2">{formatDate(item.date)}</p>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onDeleteItem(item.id);
                                    }}
                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full focus:outline-none flex-shrink-0"
                                    aria-label="Delete transcription"
                                >
                                    <Icon name="trash" className="w-5 h-5" />
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default History;
