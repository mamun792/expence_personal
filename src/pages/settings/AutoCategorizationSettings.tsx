import { useState } from 'react';
import { Card } from '@/components/common/Card';
import { Switch } from '@/components/common/Switch';
import { Button } from '@/components/common/Button';
import { ArrowLeft, Bot, PenSquare, Trash2, ArrowRight, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AutoCategorizationSettings = () => {
    const navigate = useNavigate();
    const [enabled, setEnabled] = useState(true);

    // Mock Data
    const accuracy = 87;
    const learnedMerchants = [
        { name: 'Coffee World', category: 'Food & Dining', icon: '☕' },
        { name: 'Shwapno', category: 'Groceries', icon: '🛒' },
        { name: 'Pathao', category: 'Transport', icon: '🚗' },
        { name: 'KFC', category: 'Food & Dining', icon: '🍔' },
        { name: 'Netflix', category: 'Entertainment', icon: '🎬' },
        { name: 'Grameenphone', category: 'Bills & Utilities', icon: '📱' },
    ];

    const rules = [
        { keywords: ['coffee', 'cafe', 'restaurant'], category: 'Food & Dining' },
        { keywords: ['uber', 'pathao', 'obhai'], category: 'Transport' },
    ];

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-20">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Auto-Categorization</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Smart category detection settings
                    </p>
                </div>
            </div>

            {/* Enable Toggle Card */}
            <Card className="bg-gradient-to-br from-violet-50 to-white dark:from-slate-800 dark:to-slate-900 border-violet-100 dark:border-slate-700">
                <div className="flex flex-col sm:flex-row gap-6 p-1">
                    <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center text-violet-600 dark:text-violet-400">
                            <Bot className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="flex-1 space-y-2">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                            Smart Category Detection
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                            Automatically categorize transactions based on merchant names and your past corrections.
                        </p>
                        <div className="flex items-center justify-between pt-4">
                            <span className="font-medium text-slate-900 dark:text-white">Enable Auto-Categorization</span>
                            <Switch checked={enabled} onCheckedChange={setEnabled} />
                        </div>
                    </div>
                </div>
            </Card>

            {/* Accuracy Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card className="p-4 flex flex-col items-center justify-center text-center">
                    <div className="text-3xl font-bold text-indigo-600">{accuracy}%</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1">Accuracy</div>
                </Card>
                <Card className="p-4 flex flex-col items-center justify-center text-center">
                    <div className="text-3xl font-bold text-slate-900 dark:text-white">142</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1">Categorized</div>
                </Card>
                <Card className="p-4 flex flex-col items-center justify-center text-center">
                    <div className="text-3xl font-bold text-amber-500">18</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1">Corrections</div>
                </Card>
            </div>

            {/* Learned Merchants */}
            <div className="space-y-3">
                <h3 className="text-md font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <Bot className="w-4 h-4" /> Learned Merchants
                </h3>
                <Card>
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                        {learnedMerchants.map((merchant, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="font-medium text-slate-900 dark:text-white">{merchant.name}</div>
                                    <ArrowRight className="w-4 h-4 text-slate-300" />
                                    <div className="text-sm text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                                        <span>{merchant.icon}</span> {merchant.category}
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div className="p-3 text-center">
                            <Button variant="ghost" size="sm" className="text-indigo-600">
                                View All Merchants
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Category Rules */}
            <div className="space-y-3">
                <h3 className="text-md font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <PenSquare className="w-4 h-4" /> Category Rules
                </h3>
                {rules.map((rule, idx) => (
                    <Card key={idx} className="p-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="text-xs text-slate-500 mb-1">If merchant contains:</div>
                                <div className="font-mono text-sm text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded inline-block mb-3">
                                    {rule.keywords.map(k => `"${k}"`).join(', ')}
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="text-slate-500">Assign to:</span>
                                    <span className="font-semibold text-slate-900 dark:text-white">{rule.category}</span>
                                </div>
                            </div>
                            <div className="flex gap-1">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-indigo-600">
                                    <PenSquare className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-red-600">
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
                <Button variant="outline" className="w-full border-dashed">
                    + Add New Rule
                </Button>
            </div>

            {/* Reset Section */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between">
                    <div className="text-sm">
                        <div className="font-medium text-slate-900 dark:text-white">Reset Learning</div>
                        <div className="text-slate-500">Clear all learned merchant patterns</div>
                    </div>
                    <Button variant="ghost" className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 hover:text-red-700">
                        <RotateCcw className="w-4 h-4 mr-2" /> Reset All
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default AutoCategorizationSettings;
