import { useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { ArrowLeft, Plus, Filter, AlertCircle, Clock, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BillReminders = () => {
    const navigate = useNavigate();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [_filterValue, _setFilterValue] = useState('all');

    const bills = {
        overdue: [
            { id: 1, name: 'WASA', amount: '৳ 450', due: '3 days ago', type: 'Water Bill', icon: '💧' }
        ],
        dueThisWeek: [
            { id: 2, name: 'Grameenphone', amount: '৳ 520', due: 'Today', type: 'Mobile', icon: '📱' },
            { id: 3, name: 'DESCO', amount: '৳ 1,250', due: '2 days', type: 'Electricity', icon: '💡' }
        ],
        upcoming: [
            { id: 4, name: 'Link3', amount: '৳ 800', due: '15 Jan', type: 'Internet', icon: '🌐' },
            { id: 5, name: 'Netflix', amount: '৳ 899', due: '15 Jan', type: 'Streaming', icon: '📺' }
        ],
        paid: [
            { id: 6, name: 'House Rent', amount: '৳ 15,000', paidOn: '1 Jan', icon: '🏠' }
        ]
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-20">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Bills & Reminders</h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Manage your upcoming payments
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="icon">
                        <Filter className="w-5 h-5" />
                    </Button>
                    <Button onClick={() => navigate('/bills/add')}>
                        <Plus className="w-5 h-5 sm:mr-2" />
                        <span className="hidden sm:inline">Add Bill</span>
                    </Button>
                </div>
            </div>

            {/* Overdue Section */}
            {bills.overdue.length > 0 && (
                <div className="space-y-3">
                    <div className="text-sm font-semibold text-red-600 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" /> Overdue ({bills.overdue.length})
                    </div>
                    {bills.overdue.map(bill => (
                        <Card key={bill.id} className="border-l-4 border-l-red-500">
                            <div className="p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 flex items-center justify-center">
                                        {bill.icon}
                                    </div>
                                    <div>
                                        <div className="font-bold text-slate-900 dark:text-white">{bill.name}</div>
                                        <div className="text-sm text-red-600 font-medium">Due: {bill.due}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-slate-900 dark:text-white mb-1">{bill.amount}</div>
                                    <Button size="sm" className="h-7 text-xs bg-red-600 hover:bg-red-700 text-white">
                                        Pay Now
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* Due This Week */}
            <div className="space-y-3">
                <div className="text-sm font-semibold text-amber-600 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Due This Week ({bills.dueThisWeek.length})
                </div>
                {bills.dueThisWeek.map(bill => (
                    <Card key={bill.id} className="border-l-4 border-l-amber-500">
                        <div className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 flex items-center justify-center">
                                    {bill.icon}
                                </div>
                                <div>
                                    <div className="font-bold text-slate-900 dark:text-white">{bill.name}</div>
                                    <div className="text-sm text-amber-600 font-medium">Due: {bill.due}</div>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="font-bold text-slate-900 dark:text-white mb-1">{bill.amount}</div>
                                <div className="flex gap-2 justify-end">
                                    <Button variant="outline" size="sm" className="h-7 text-xs">Snooze</Button>
                                    <Button size="sm" className="h-7 text-xs">Pay</Button>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Upcoming */}
            <div className="space-y-3">
                <div className="text-sm font-semibold text-slate-500 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Upcoming ({bills.upcoming.length})
                </div>
                {bills.upcoming.map(bill => (
                    <Card key={bill.id}>
                        <div className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center">
                                    {bill.icon}
                                </div>
                                <div>
                                    <div className="font-medium text-slate-900 dark:text-white">{bill.name}</div>
                                    <div className="text-sm text-slate-500">Due: {bill.due}</div>
                                </div>
                            </div>
                            <div className="font-semibold text-slate-700 dark:text-slate-300">{bill.amount}</div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Paid */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <Button variant="ghost" className="w-full text-slate-500">
                    Show {bills.paid.length} Paid Bills
                </Button>
            </div>
        </div>
    );
};

export default BillReminders;
