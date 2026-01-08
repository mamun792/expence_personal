import { useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Switch } from '@/components/common/Switch';
import { ArrowLeft, Briefcase, Calendar, DollarSign, Bell, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SalaryDetectionSettings = () => {
    const navigate = useNavigate();
    const [enabled, setEnabled] = useState(true);

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-20">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Salary Detection</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Automatically detect and track your monthly income
                    </p>
                </div>
            </div>

            {/* Main Toggle */}
            <Card className="bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-900/20 dark:to-slate-900 border-indigo-100 dark:border-indigo-900/50">
                <div className="flex items-center justify-between p-4 sm:p-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/40 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                            <Briefcase className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white text-lg">Auto-Detect Salary</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Identify salary deposits from SMS or bank feeds
                            </p>
                        </div>
                    </div>
                    <Switch checked={enabled} onCheckedChange={setEnabled} />
                </div>
            </Card>

            {enabled && (
                <>
                    {/* Detected Pattern */}
                    <div className="space-y-3">
                        <h3 className="font-semibold text-slate-900 dark:text-white">Current Salary Pattern</h3>
                        <Card className="p-6 border-indigo-200 dark:border-indigo-800 ring-4 ring-indigo-50 dark:ring-indigo-900/10">
                            <div className="flex flex-col sm:flex-row justify-between gap-6">
                                <div className="space-y-4 flex-1">
                                    <div className="flex items-center gap-3">
                                        <DollarSign className="w-5 h-5 text-slate-400" />
                                        <div>
                                            <div className="text-xs text-slate-500 uppercase font-semibold">Amount Range</div>
                                            <div className="font-mono font-bold text-lg text-slate-900 dark:text-white">৳ 45,000 - ৳ 48,000</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Calendar className="w-5 h-5 text-slate-400" />
                                        <div>
                                            <div className="text-xs text-slate-500 uppercase font-semibold">Expected Date</div>
                                            <div className="font-medium text-slate-900 dark:text-white">1st - 5th of month</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Briefcase className="w-5 h-5 text-slate-400" />
                                        <div>
                                            <div className="text-xs text-slate-500 uppercase font-semibold">Source</div>
                                            <div className="font-medium text-slate-900 dark:text-white">XYZ Technologies Ltd</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-shrink-0 text-right">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold mb-4">
                                        <CheckCircle2 className="w-3 h-3" /> Active
                                    </span>
                                    <div className="text-xs text-slate-400 mt-2">Last detected:</div>
                                    <div className="font-medium text-slate-900 dark:text-white">1 Dec 2025</div>
                                </div>
                            </div>
                            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
                                <Button variant="outline" size="sm">Edit Pattern</Button>
                                <Button variant="ghost" size="sm" className="text-slate-500">Not my salary</Button>
                            </div>
                        </Card>
                    </div>

                    {/* Salary History */}
                    <div className="space-y-3">
                        <h3 className="font-semibold text-slate-900 dark:text-white">Salary History</h3>
                        <Card>
                            <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                {[
                                    { date: '1 Dec 2025', amount: '৳ 45,500', status: 'Detected' },
                                    { date: '2 Nov 2025', amount: '৳ 45,500', status: 'Detected' },
                                    { date: '1 Oct 2025', amount: '৳ 45,500', status: 'Manually Added' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-4">
                                        <div>
                                            <div className="font-medium text-slate-900 dark:text-white">{item.date}</div>
                                            <div className="text-xs text-slate-500">{item.status}</div>
                                        </div>
                                        <div className="font-bold text-emerald-600">{item.amount}</div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Notification Settings */}
                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Bell className="w-5 h-5 text-slate-400" />
                                <span className="font-medium text-slate-900 dark:text-white">Notify me when salary is detected</span>
                            </div>
                            <Switch checked={true} onCheckedChange={() => { }} />
                        </div>
                    </Card>
                </>
            )}
        </div>
    );
};

export default SalaryDetectionSettings;
