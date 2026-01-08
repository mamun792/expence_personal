import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Bell, ArrowRight, AlertTriangle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const BillRemindersWidget = () => {
    const navigate = useNavigate();

    // Mock data
    const bills = [
        { id: 1, name: 'Grameenphone', amount: '৳ 520', due: 'Today', status: 'urgent', icon: '📱' },
        { id: 2, name: 'DESCO', amount: '৳ 1,250', due: '2 days', status: 'warning', icon: '💡' },
        { id: 3, name: 'Link3 Internet', amount: '৳ 800', due: '5 days', status: 'normal', icon: '🌐' },
    ];

    return (
        <Card className="flex flex-col h-full">
            <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <Bell className="w-4 h-4 text-indigo-500" />
                    Bill Reminders
                </div>
                <Button variant="ghost" size="sm" className="h-8 text-xs" onClick={() => navigate('/bills')}>
                    View All
                </Button>
            </div>
            <div className="p-4 space-y-3 flex-1">
                {bills.map(bill => (
                    <div key={bill.id} className="flex items-center justify-between group">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm">
                                {bill.icon}
                            </div>
                            <div>
                                <div className="text-sm font-medium text-slate-900 dark:text-white">{bill.name}</div>
                                <div className="text-xs text-slate-500">{bill.amount}</div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className={`text-xs font-bold ${bill.status === 'urgent' ? 'text-red-500' :
                                    bill.status === 'warning' ? 'text-amber-500' : 'text-slate-500'
                                }`}>
                                {bill.status === 'urgent' && <AlertTriangle className="w-3 h-3 inline mr-1" />}
                                {bill.status === 'warning' && <Clock className="w-3 h-3 inline mr-1" />}
                                {bill.due}
                            </div>
                            {bill.status === 'urgent' && (
                                <button className="text-[10px] text-indigo-600 font-medium hover:underline">
                                    Pay Now
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/50 text-center border-t border-slate-100 dark:border-slate-800">
                <button onClick={() => navigate('/bills')} className="text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 flex items-center justify-center w-full">
                    See all 5 upcoming bills <ArrowRight className="w-3 h-3 ml-1" />
                </button>
            </div>
        </Card>
    );
};
