import { useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Check, X, Edit2, ChevronDown } from 'lucide-react';

interface ReviewItemProps {
    transaction: {
        id: string;
        bank: string;
        time: string;
        amount: number;
        merchant?: string;
        card?: string;
        recipient?: string;
        type?: string;
        suggestedCategory: {
            id: string;
            name: string;
            icon: string;
            color?: string; // Hex color if needed
        };
        description?: string;
    };
    onAdd: (id: string) => void;
    onIgnore: (id: string) => void;
}

export const ReviewItem: React.FC<ReviewItemProps> = ({ transaction, onAdd, onIgnore }) => {
    const [description, setDescription] = useState(transaction.description || '');

    return (
        <Card className="overflow-hidden border-l-4 border-l-indigo-500">
            <div className="p-4 space-y-4">
                {/* Header: Bank & Time */}
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">{transaction.bank}</span>
                        <span className="text-slate-400">•</span>
                        <span className="text-sm text-slate-500">{transaction.time}</span>
                    </div>
                    <div className="text-lg font-bold text-slate-900 dark:text-white">
                        ৳ {transaction.amount.toLocaleString()}
                    </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                        <div className="text-slate-500 dark:text-slate-400">Merchant / Recipient</div>
                        <div className="font-medium text-slate-900 dark:text-white">
                            {transaction.merchant || transaction.recipient}
                        </div>
                        {transaction.card && (
                            <div className="text-xs text-slate-400 mt-1">Card: {transaction.card}</div>
                        )}
                        {transaction.type && (
                            <div className="text-xs text-slate-400 mt-1">Type: {transaction.type}</div>
                        )}
                    </div>

                    <div className="sm:text-right">
                        <div className="text-slate-500 dark:text-slate-400 mb-1">Suggested Category</div>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium text-sm cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            <span>{transaction.suggestedCategory.icon}</span>
                            <span>{transaction.suggestedCategory.name}</span>
                            <ChevronDown className="w-3 h-3 text-slate-400" />
                        </div>
                    </div>
                </div>

                {/* Description Input */}
                <div>
                    <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Description (optional)"
                        className="w-full text-sm border-0 border-b border-slate-200 dark:border-slate-700 bg-transparent px-0 py-2 focus:ring-0 focus:border-indigo-500 transition-colors"
                    />
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                    <Button
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                        onClick={() => onAdd(transaction.id)}
                    >
                        <Check className="w-4 h-4 mr-2" /> Add
                    </Button>
                    <Button
                        variant="outline"
                        className="flex-1 text-slate-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 dark:hover:bg-red-900/10"
                        onClick={() => onIgnore(transaction.id)}
                    >
                        <X className="w-4 h-4 mr-2" /> Ignore
                    </Button>
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-indigo-600">
                        <Edit2 className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </Card>
    );
};
