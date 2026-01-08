import { useState, useEffect } from 'react';
import { Button } from '@/components/common/Button';
import { Camera, Image, X, Check, Loader2, Receipt } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ReceiptScan = () => {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(true);
  const [scannedData, setScannedData] = useState<any>(null);

  // Simulate scanning
  useEffect(() => {
    const timer = setTimeout(() => {
      setScanning(false);
      setScannedData({
        merchant: 'Unimart',
        date: '12 Jan 2026',
        total: '৳ 2,450',
        items: [
          { name: 'Milk', price: '৳ 90' },
          { name: 'Bread', price: '৳ 60' },
          { name: 'Chicken', price: '৳ 450' },
          { name: 'Rice 5kg', price: '৳ 420' },
        ]
      });
    }, 3000); // 3 seconds scan simulation

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="max-w-md mx-auto h-screen flex flex-col bg-black text-white relative">
      <div className="absolute top-4 left-4 z-10">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="text-white hover:bg-white/20">
          <X className="w-6 h-6" />
        </Button>
      </div>

      {/* Camera Viewfinder (Simulated) */}
      <div className="flex-1 relative overflow-hidden bg-slate-900">
        {/* Camera Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Placeholder for camera feed */}
          <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-700">
            Camera Feed
          </div>
        </div>

        {scanning ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black/50 backdrop-blur-sm">
            <div className="relative w-20 h-20 mb-4">
              <div className="absolute inset-0 border-t-4 border-indigo-500 rounded-full animate-spin"></div>
              <Loader2 className="w-10 h-10 absolute top-5 left-5 text-indigo-500 animate-pulse" />
            </div>
            <p className="text-indigo-400 font-medium animate-pulse">Analyzing Receipt...</p>
          </div>
        ) : (
          // Scanned Result Overlay
          <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-t-3xl p-6 transition-transform duration-500 ease-out transform translate-y-0 z-20">
            <div className="w-12 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mb-6"></div>

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/40 rounded-full flex items-center justify-center text-indigo-600">
                  <Receipt className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{scannedData?.merchant}</h3>
                  <p className="text-slate-500 text-sm">{scannedData?.date}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-indigo-600">{scannedData?.total}</div>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 mb-6 space-y-2 max-h-40 overflow-y-auto">
              {scannedData?.items.map((item: any, i: number) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-300">{item.name}</span>
                  <span className="font-medium">{item.price}</span>
                </div>
              ))}
              <div className="text-xs text-slate-400 italic mt-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                + 5 more items detected
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-12 border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900 dark:bg-red-900/10 dark:text-red-400">
                Retry
              </Button>
              <Button className="h-12 bg-indigo-600 hover:bg-indigo-700 text-white">
                <Check className="w-5 h-5 mr-2" /> Add Expense
              </Button>
            </div>
          </div>
        )}

        {/* Scanning Frame Guides */}
        <div className="absolute top-1/4 left-8 right-8 bottom-1/3 border-2 border-white/50 rounded-xl pointer-events-none z-10">
          <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-white -mt-1 -ml-1"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-white -mt-1 -mr-1"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-white -mb-1 -ml-1"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-white -mb-1 -mr-1"></div>
        </div>
      </div>

      {/* Controls (Bottom Bar) */}
      <div className="p-6 pb-8 bg-black flex justify-between items-center text-white z-20">
        <Button variant="ghost" size="icon"><Image className="w-6 h-6" /></Button>
        <div className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
          <div className="w-14 h-14 bg-white rounded-full"></div>
        </div>
        <Button variant="ghost" size="icon"><Camera className="w-6 h-6" /></Button>
      </div>
    </div>
  );
};

export default ReceiptScan;
