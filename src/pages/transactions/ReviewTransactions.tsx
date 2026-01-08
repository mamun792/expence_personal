import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { ReviewItem } from '@/components/transactions/ReviewItem';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/common/Card';

const ReviewTransactions = () => {
    const navigate = useNavigate();

    // Mock Data
    const [transactions, setTransactions] = useState([
        {
            id: '1',
            bank: 'City Bank',
            time: 'Today 11:45 AM',
            amount: 850,
            merchant: 'Coffee World',
            card: 'XXXX 4532',
            suggestedCategory: { id: 'food', name: 'Food & Dining', icon: '☕' },
            description: 'Coffee with team'
        },
        {
            id: '2',
            bank: 'bKash',
            time: 'Today 10:20 AM',
            amount: 550,
            recipient: '01712345678',
            type: 'Send Money',
            suggestedCategory: { id: 'transfer', name: 'Personal Transfer', icon: '🤝' },
        },
        {
            id: '3',
            bank: 'DBBL',
            time: 'Yesterday 8:30 PM',
            amount: 2500,
            merchant: 'Shwapno',
            card: 'XXXX 7891',
            suggestedCategory: { id: 'grocery', name: 'Groceries', icon: '🛒' },
        }
    ]);

    const handleAdd = (id: string) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
        // In real app, this would call API to approve
    };

    const handleIgnore = (id: string) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
        // In real app, this would call API to reject
    };

    const handleAddAll = () => {
        setTransactions([]);
    };

    const handleIgnoreAll = () => {
        setTransactions([]);
    };

    return (
        <div className="max-w-xl mx-auto space-y-6 pb-20">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div className="flex-1">
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        Review Transactions
                        {transactions.length > 0 && (
                            <span className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 text-sm px-2 py-0.5 rounded-full">
                                {transactions.length}
                            </span>
                        )}
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Transactions detected from SMS
                    </p>
                </div>
            </div>

            {transactions.length > 0 ? (
                <>
                    <div className="space-y-4">
                        {transactions.map(transaction => (
                            <ReviewItem
                                key={transaction.id}
                                transaction={transaction}
                                onAdd={handleAdd}
                                onIgnore={handleIgnore}
                            />
                        ))}
                    </div>

                    <Card className="sticky bottom-4 shadow-xl border-t-4 border-t-indigo-500 z-10">
                        <div className="p-4 flex gap-3">
                            <Button
                                className="flex-1 bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                                onClick={handleAddAll}
                            >
                                <CheckCircle2 className="w-4 h-4 mr-2" /> Add All
                            </Button>
                            <Button
                                variant="outline"
                                className="flex-1"
                                onClick={handleIgnoreAll}
                            >
                                <XCircle className="w-4 h-4 mr-2" /> Ignore All
                            </Button>
                        </div>
                    </Card>
                </>
            ) : (
                <Card className="p-12 text-center space-y-4">
                    <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">All caught up!</h3>
                    <p className="text-slate-500 dark:text-slate-400">
                        No pending transactions to review.
                    </p>
                    <Button variant="outline" onClick={() => navigate('/')}>
                        Go to Dashboard
                    </Button>
                </Card>
            )}
        </div>
    );
};

export default ReviewTransactions;
