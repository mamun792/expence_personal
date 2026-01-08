import { useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { ArrowLeft, Search, ChevronRight, Lock, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ConnectBank = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBank, setSelectedBank] = useState<string | null>(null);

    const popularBanks = [
        { id: 'city', name: 'City Bank', icon: '🏦', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
        { id: 'brac', name: 'BRAC Bank', icon: '🟦', bg: 'bg-blue-50 dark:bg-blue-900/20' },
        { id: 'ebl', name: 'Eastern Bank', icon: '🟨', bg: 'bg-amber-50 dark:bg-amber-900/20' },
        { id: 'dbbl', name: 'Dutch Bangla', icon: '🚀', bg: 'bg-green-50 dark:bg-green-900/20' },
        { id: 'bkash', name: 'bKash', icon: '📱', bg: 'bg-pink-50 dark:bg-pink-900/20' },
    ];

    return (
        <div className="max-w-md mx-auto space-y-6 pb-20">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">Connect Account</h1>
            </div>

            {!selectedBank ? (
                <>
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search your bank or card..."
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            autoFocus
                        />
                    </div>

                    {/* Popular Banks */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Popular Banks</h3>
                        <div className="grid grid-cols-1 gap-2">
                            {popularBanks.map(bank => (
                                <button
                                    key={bank.id}
                                    onClick={() => setSelectedBank(bank.id)}
                                    className="flex items-center items-stretch p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all text-left group"
                                >
                                    <div className={`w-12 h-12 rounded-lg ${bank.bg} flex items-center justify-center text-2xl mr-4 group-hover:scale-105 transition-transform`}>
                                        {bank.icon}
                                    </div>
                                    <div className="flex-1 flex items-center justify-between">
                                        <span className="font-semibold text-slate-900 dark:text-white">{bank.name}</span>
                                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500" />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </>
            ) : (
                <Card className="p-6 space-y-6 animate-fade-in">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                            {popularBanks.find(b => b.id === selectedBank)?.icon || '🏦'}
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                            Login to {popularBanks.find(b => b.id === selectedBank)?.name}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">Enter your credentials to sync transactions</p>
                    </div>

                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); navigate('/settings/banks'); }}>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">User ID / Email</label>
                            <input type="text" className="w-full rounded-lg border-slate-300 dark:border-slate-700 px-4 py-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
                            <input type="password" className="w-full rounded-lg border-slate-300 dark:border-slate-700 px-4 py-2" />
                        </div>
                        <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-12">
                            <Lock className="w-4 h-4 mr-2" /> Secure Connect
                        </Button>
                    </form>

                    <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                        <ShieldCheck className="w-3 h-3" />
                        <span>Bank-grade security. Read-only access.</span>
                    </div>

                    <button onClick={() => setSelectedBank(null)} className="w-full text-center text-sm text-slate-500 hover:text-indigo-600">
                        Choose a different bank
                    </button>
                </Card>
            )}
        </div>
    );
};

export default ConnectBank;
