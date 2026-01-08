import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { MessageSquare, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SMSNotificationCard = () => {
    const navigate = useNavigate();
    // Mock data - in real app would come from store
    const pendingCount = 3;

    if (pendingCount <= 0) return null;

    return (
        <Card className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white border-0 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <MessageSquare className="w-24 h-24 transform rotate-12" />
            </div>

            <div className="p-4 sm:p-5 relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="bg-white/20 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                            {pendingCount} NEW
                        </span>
                        <h3 className="font-bold text-lg">New from SMS</h3>
                    </div>
                    <p className="text-indigo-100 text-sm">
                        {pendingCount} transactions detected from your bank SMS
                    </p>
                </div>

                <Button
                    onClick={() => navigate('/transactions/review')}
                    className="bg-white text-indigo-600 hover:bg-indigo-50 border-0 w-full sm:w-auto"
                >
                    Review Now <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
            </div>
        </Card>
    );
};
