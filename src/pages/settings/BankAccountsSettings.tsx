import { useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Switch } from '@/components/common/Switch';
import { ArrowLeft, Building2, RefreshCw, Trash2, Plus, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BankAccountsSettings = () => {
    const navigate = useNavigate();

    // Mock Connected Accounts
    const [accounts] = useState([
        {
            id: 1, type: 'bank', name: 'City Bank', account: 'XXXX XXXX 4532', balance: '৳ 45,230', lastSynced: '2 min ago', autoSync: true, icon: '🏦'
        },
        {
            id: 2, type: 'card', name: 'DBBL Credit Card', account: 'XXXX XXXX 7891', outstanding: '৳ 12,450', lastSynced: '1 hour ago', autoSync: true, icon: '💳'
        },
        {
            id: 3, type: 'wallet', name: 'bKash', account: '01712345678', balance: '৳ 2,840', lastSynced: 'Just now', autoSync: true, icon: '📱'
        }
    ]);

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-20">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Bank Accounts</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Manage connected accounts and sync settings
                    </p>
                </div>
            </div>

            {/* Connected Accounts List */}
            <div className="space-y-4">
                <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <Building2 className="w-4 h-4" /> Connected Accounts
                </h3>

                {accounts.map(account => (
                    <Card key={account.id}>
                        <div className="p-4 sm:p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-2xl">
                                        {account.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white">{account.name}</h4>
                                        <div className="text-sm text-slate-500 font-mono">{account.account}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-lg text-slate-900 dark:text-white">
                                        {account.balance || account.outstanding}
                                    </div>
                                    {account.outstanding && <div className="text-xs text-red-500">Outstanding</div>}
                                    <div className="text-xs text-slate-400 mt-1">Synced: {account.lastSynced}</div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Auto-sync</span>
                                    <Switch checked={account.autoSync} onCheckedChange={() => { }} />
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" className="h-8">
                                        <RefreshCw className="w-3 h-3 mr-2" /> Sync Now
                                    </Button>
                                    <Button variant="ghost" size="sm" className="h-8 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/10">
                                        <Trash2 className="w-3 h-3" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Add New Buttons */}
            <div className="space-y-3">
                <Button
                    className="w-full justify-start h-12 text-slate-600 dark:text-slate-300 border-dashed"
                    variant="outline"
                    onClick={() => navigate('/settings/banks/connect')}
                >
                    <Plus className="w-5 h-5 mr-3" /> Add Bank Account
                </Button>
                <Button
                    className="w-full justify-start h-12 text-slate-600 dark:text-slate-300 border-dashed"
                    variant="outline"
                    onClick={() => navigate('/settings/banks/connect')}
                >
                    <Plus className="w-5 h-5 mr-3" /> Add Credit Card
                </Button>
                <Button
                    className="w-full justify-start h-12 text-slate-600 dark:text-slate-300 border-dashed"
                    variant="outline"
                    onClick={() => navigate('/settings/banks/connect')}
                >
                    <Plus className="w-5 h-5 mr-3" /> Add Mobile Wallet
                </Button>
            </div>

            {/* Security Note */}
            <div className="bg-emerald-50 dark:bg-emerald-900/10 rounded-lg p-4 flex gap-3 text-emerald-800 dark:text-emerald-400 text-sm">
                <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                <p>
                    All connections use bank-grade encryption. We never store your login credentials.
                    Access is read-only.
                </p>
            </div>
        </div>
    );
};

export default BankAccountsSettings;
