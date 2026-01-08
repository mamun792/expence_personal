import { useState } from 'react';
import { Card } from '@/components/common/Card';
import { Switch } from '@/components/common/Switch';
import { Button } from '@/components/common/Button';
import { ArrowLeft, Smartphone, Shield, Building2, CreditCard, Settings, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SMSAutoCaptureSettings = () => {
    const navigate = useNavigate();
    const [enabled, setEnabled] = useState(false);
    const [autoAdd, setAutoAdd] = useState<'instant' | 'review' | 'notify'>('review');

    const supportedBanks = [
        'Dutch-Bangla Bank (DBBL)',
        'Brac Bank',
        'City Bank',
        'Eastern Bank (EBL)',
        'Islami Bank Bangladesh',
        'Prime Bank',
        'Standard Chartered',
        'HSBC Bangladesh',
        'Mutual Trust Bank (MTB)',
        'United Commercial Bank',
    ];

    const mobileFinances = [
        'bKash',
        'Nagad',
        'Rocket',
        'Upay',
    ];

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-20">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">SMS Auto-Capture</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Automatically track expenses from bank SMS
                    </p>
                </div>
            </div>

            {/* Main Toggle Card */}
            <Card className="bg-gradient-to-br from-indigo-50 to-white dark:from-slate-800 dark:to-slate-900 border-indigo-100 dark:border-slate-700">
                <div className="flex flex-col sm:flex-row gap-6 p-1">
                    <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                            <Smartphone className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="flex-1 space-y-2">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                            Automatic Expense Tracking
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                            Let the app read SMS from your bank to automatically add expenses.
                            Your data stays on your device and is never sent to any server for processing.
                        </p>
                        <div className="flex items-center justify-between pt-4">
                            <span className="font-medium text-slate-900 dark:text-white">Enable SMS Auto-Capture</span>
                            <Switch checked={enabled} onCheckedChange={setEnabled} />
                        </div>
                    </div>
                </div>
            </Card>

            {/* Supported Banks */}
            <div className="space-y-3">
                <h3 className="text-md font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <Building2 className="w-4 h-4" /> Supported Banks
                </h3>
                <Card className="divide-y divide-slate-100 dark:divide-slate-800">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 p-4">
                        {supportedBanks.map((bank) => (
                            <div key={bank} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                {bank}
                            </div>
                        ))}
                        <div className="flex items-center gap-2 text-sm text-slate-400 italic">
                            <div className="w-4 h-4 border-2 border-slate-300 rounded-sm" />
                            Other (Manual Setup)
                        </div>
                    </div>
                </Card>
            </div>

            {/* Mobile Financial Services */}
            <div className="space-y-3">
                <h3 className="text-md font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <CreditCard className="w-4 h-4" /> Mobile Financial Services
                </h3>
                <Card>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4">
                        {mobileFinances.map((mfs) => (
                            <div key={mfs} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                {mfs}
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Settings */}
            <div className="space-y-3">
                <h3 className="text-md font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <Settings className="w-4 h-4" /> Auto-Add Settings
                </h3>
                <Card>
                    <div className="p-4 space-y-3">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="radio"
                                name="autoAdd"
                                className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-600"
                                checked={autoAdd === 'instant'}
                                onChange={() => setAutoAdd('instant')}
                            />
                            <div>
                                <div className="font-medium text-slate-900 dark:text-white">Instantly (No confirmation)</div>
                                <div className="text-xs text-slate-500">Expenses are added immediately</div>
                            </div>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="radio"
                                name="autoAdd"
                                className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-600"
                                checked={autoAdd === 'review'}
                                onChange={() => setAutoAdd('review')}
                            />
                            <div>
                                <div className="font-medium text-slate-900 dark:text-white">Review first (Recommended)</div>
                                <div className="text-xs text-slate-500">You approve each transaction before adding</div>
                            </div>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="radio"
                                name="autoAdd"
                                className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-600"
                                checked={autoAdd === 'notify'}
                                onChange={() => setAutoAdd('notify')}
                            />
                            <div>
                                <div className="font-medium text-slate-900 dark:text-white">Just notify me</div>
                                <div className="text-xs text-slate-500">Receive a notification when expense is detected</div>
                            </div>
                        </label>
                    </div>
                </Card>
            </div>

            {/* SMS History */}
            <Card>
                <div className="p-4 sm:p-6 flex items-center justify-between">
                    <div>
                        <div className="text-sm font-medium text-slate-500 dark:text-slate-400">SMS History</div>
                        <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">145</div>
                        <div className="text-xs text-slate-500">transactions detected</div>
                    </div>
                    <div className="text-right space-y-1">
                        <div className="text-sm text-emerald-600 font-medium">142 added</div>
                        <div className="text-sm text-amber-600 font-medium">3 pending</div>
                        <Button variant="outline" size="sm" className="mt-2 h-8" onClick={() => navigate('/transactions/review')}>
                            View Pending
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Privacy Note */}
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 flex gap-3 text-slate-500 text-sm">
                <Shield className="w-5 h-5 flex-shrink-0 text-slate-400" />
                <p>
                    All SMS processing happens locally on your device. We do not read personal SMS or OTPs.
                    No data is sent to our servers.
                </p>
            </div>
        </div>
    );
};

export default SMSAutoCaptureSettings;
