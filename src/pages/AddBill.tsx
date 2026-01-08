import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Switch } from '@/components/common/Switch';
import { ArrowLeft, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AddBill = () => {
    const navigate = useNavigate();

    return (
        <div className="max-w-xl mx-auto space-y-6 pb-20">
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Add Bill Reminder</h1>
            </div>

            <Card className="p-6 space-y-6">
                {/* Bill Name */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Bill Name *
                    </label>
                    <input
                        type="text"
                        className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        placeholder="e.g. Grameenphone Mobile"
                    />
                </div>

                {/* Amount */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Amount
                    </label>
                    <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-400 font-bold">৳</span>
                        <input
                            type="number"
                            className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-8 pr-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            placeholder="500"
                        />
                    </div>
                    <label className="flex items-center gap-2 mt-2 cursor-pointer">
                        <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500 border-slate-300" />
                        <span className="text-sm text-slate-500">Amount varies monthly</span>
                    </label>
                </div>

                {/* Category */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Category
                    </label>
                    <select className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                        <option>📱 Bills & Utilities</option>
                        <option>🏠 Rent</option>
                        <option>🌐 Internet</option>
                    </select>
                </div>

                {/* Due Date */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Due Date *
                    </label>
                    <select className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                        {[...Array(31)].map((_, i) => (
                            <option key={i} value={i + 1}>{i + 1}th of every month</option>
                        ))}
                    </select>
                </div>

                {/* Reminders */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                        Remind me
                    </label>
                    <div className="space-y-2">
                        {['3 days before', '1 day before', 'On due date'].map(opt => (
                            <label key={opt} className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" defaultChecked className="rounded text-indigo-600 focus:ring-indigo-500 border-slate-300" />
                                <span className="text-sm text-slate-600 dark:text-slate-400">{opt}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Auto-Detect */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-2">
                        <label className="font-medium text-slate-900 dark:text-white">Auto-detect from SMS</label>
                        <Switch checked={true} onCheckedChange={() => { }} />
                    </div>
                    <p className="text-xs text-slate-500">
                        We'll try to automatically track this bill from your bank SMS
                    </p>
                </div>
            </Card>

            <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" size="lg">
                <Save className="w-5 h-5 mr-2" /> Save Bill Reminder
            </Button>
        </div>
    );
};

export default AddBill;
