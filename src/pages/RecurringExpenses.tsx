import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { ArrowLeft, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RecurringExpenses = () => {
    const navigate = useNavigate();

    const detectedPatterns = [
        {
            id: 1,
            name: 'Netflix',
            icon: '📺',
            amount: '৳ 899',
            frequency: 'Every 15th',
            lastPayments: [
                { date: '15 Dec 2025', amount: '৳ 899' },
                { date: '15 Nov 2025', amount: '৳ 899' },
                { date: '15 Oct 2025', amount: '৳ 899' },
            ],
            nextPayment: '15 Jan 2026',
        },
        {
            id: 2,
            name: 'Grameenphone Bill',
            icon: '📱',
            amount: '৳ 450-550',
            frequency: 'Every month',
            lastPayments: [
                { date: '5 Dec', amount: '৳ 520' },
                { date: '7 Nov', amount: '৳ 485' },
                { date: '4 Oct', amount: '৳ 540' },
            ],
            avgAmount: '৳ 515',
            nextPayment: '~5 Jan 2026',
        },
        {
            id: 3,
            name: 'House Rent',
            icon: '🏠',
            amount: '৳ 15,000',
            frequency: '1st of month',
            lastPayments: [
                { date: '1 Dec', amount: '৳ 15,000' },
                { date: '1 Nov', amount: '৳ 15,000' },
                { date: '1 Oct', amount: '৳ 15,000' },
            ],
            nextPayment: '1 Jan 2026',
        }
    ];

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-20">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Recurring Expenses</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Review and approve detected recurring payments
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-2 text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-lg">
                <RefreshCw className="w-5 h-5" />
                <span className="font-medium">Found {detectedPatterns.length} recurring patterns from your history</span>
            </div>

            {/* List */}
            <div className="space-y-4">
                {detectedPatterns.map((pattern) => (
                    <Card key={pattern.id} className="overflow-hidden">
                        <div className="p-4 sm:p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-2xl">
                                        {pattern.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-900 dark:text-white">{pattern.name}</h3>
                                        <div className="text-sm text-slate-500 font-medium">
                                            {pattern.amount} • {pattern.frequency}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Next Payment</div>
                                    <div className="font-semibold text-slate-900 dark:text-white">{pattern.nextPayment}</div>
                                </div>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 mb-4">
                                <div className="text-xs text-slate-500 mb-2">Last 3 payments:</div>
                                <div className="space-y-1">
                                    {pattern.lastPayments.map((payment, i) => (
                                        <div key={i} className="flex justify-between text-sm">
                                            <span className="text-slate-600 dark:text-slate-400">• {payment.date}</span>
                                            <span className="font-medium text-slate-900 dark:text-white">{payment.amount}</span>
                                        </div>
                                    ))}
                                </div>
                                {pattern.avgAmount && (
                                    <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-500 flex justify-between">
                                        <span>Average Amount:</span>
                                        <span className="font-bold">{pattern.avgAmount}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-3">
                                <Button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white">
                                    <CheckCircle2 className="w-4 h-4 mr-2" /> Add as Recurring
                                </Button>
                                <Button variant="outline" className="flex-1 text-slate-500 hover:text-slate-700">
                                    <XCircle className="w-4 h-4 mr-2" /> Not Recurring
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default RecurringExpenses;
