import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Smartphone,
  MessageSquare,
  Building2,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Check,
  Sparkles,
  Shield,
  Zap,
  Bell,
  CreditCard,
} from 'lucide-react';

// Bangladesh Banks for SMS Auto-Capture
const BD_BANKS = [
  { id: 'dbbl', name: 'Dutch-Bangla Bank', shortName: 'DBBL', color: 'bg-green-500' },
  { id: 'city', name: 'City Bank', shortName: 'City', color: 'bg-blue-500' },
  { id: 'brac', name: 'BRAC Bank', shortName: 'BRAC', color: 'bg-red-500' },
  { id: 'ebl', name: 'Eastern Bank', shortName: 'EBL', color: 'bg-purple-500' },
  { id: 'scb', name: 'Standard Chartered', shortName: 'SCB', color: 'bg-blue-600' },
  { id: 'hsbc', name: 'HSBC Bangladesh', shortName: 'HSBC', color: 'bg-red-600' },
];

const MFS_PROVIDERS = [
  { id: 'bkash', name: 'bKash', color: 'bg-pink-500' },
  { id: 'nagad', name: 'Nagad', shortName: 'Nagad', color: 'bg-orange-500' },
  { id: 'rocket', name: 'Rocket (DBBL)', shortName: 'Rocket', color: 'bg-purple-600' },
  { id: 'upay', name: 'Upay', color: 'bg-green-600' },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleting, setIsCompleting] = useState(false);
  const [smsPermissionGranted, setSmsPermissionGranted] = useState(false);
  const [selectedBanks, setSelectedBanks] = useState<string[]>([]);
  const [selectedMFS, setSelectedMFS] = useState<string[]>([]);

  const totalSteps = 4;
  const isLastStep = currentStep === totalSteps - 1;

  const handleNext = () => {
    if (isLastStep) {
      completeOnboarding();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    completeOnboarding();
  };

  const handleGrantSMSPermission = () => {
    // Simulate SMS permission request
    setSmsPermissionGranted(true);
    // In real app, would request actual SMS permission
  };

  const toggleBank = (bankId: string) => {
    setSelectedBanks(prev => 
      prev.includes(bankId) 
        ? prev.filter(id => id !== bankId)
        : [...prev, bankId]
    );
  };

  const toggleMFS = (mfsId: string) => {
    setSelectedMFS(prev => 
      prev.includes(mfsId) 
        ? prev.filter(id => id !== mfsId)
        : [...prev, mfsId]
    );
  };

  const selectAllBanks = () => {
    setSelectedBanks(BD_BANKS.map(b => b.id));
    setSelectedMFS(MFS_PROVIDERS.map(m => m.id));
  };

  const completeOnboarding = async () => {
    setIsCompleting(true);

    // Save onboarding preferences
    localStorage.setItem('onboarding_complete', 'true');
    localStorage.setItem('sms_permission', smsPermissionGranted.toString());
    localStorage.setItem('selected_banks', JSON.stringify(selectedBanks));
    localStorage.setItem('selected_mfs', JSON.stringify(selectedMFS));
    localStorage.setItem('sms_auto_capture', (smsPermissionGranted && (selectedBanks.length > 0 || selectedMFS.length > 0)).toString());

    // Animate completion
    await new Promise((resolve) => setTimeout(resolve, 1000));

    navigate('/');
  };

  // Step 1: Welcome
  const renderWelcomeStep = () => (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-8">
      {/* Phone Illustration */}
      <div className="relative mb-8">
        <div className="w-32 h-48 bg-linear-to-br from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl">
          <Smartphone className="w-16 h-16 text-white" />
        </div>
        {/* Floating icons */}
        <div className="absolute -top-4 -right-4 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
          <CreditCard className="w-6 h-6 text-white" />
        </div>
        <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '0.5s' }}>
          <Bell className="w-6 h-6 text-white" />
        </div>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-4">
        Automatic Expense Tracking
      </h1>

      <p className="text-gray-500 dark:text-gray-400 text-center max-w-sm mb-8">
        Let your phone do the work! We'll automatically capture transactions from your bank SMS messages.
      </p>

      {/* Features */}
      <div className="w-full max-w-sm space-y-4">
        <div className="flex items-center gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
            <Zap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-white">Auto-Capture SMS</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Reads bank transaction SMS</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
          <div className="w-10 h-10 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-white">Smart Categorization</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Auto-assigns categories</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
          <div className="w-10 h-10 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center">
            <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-white">100% Private</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Data stays on your device</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Step 2: SMS Permission
  const renderSMSPermissionStep = () => (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-8">
      <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900/30 rounded-3xl flex items-center justify-center mb-8">
        <MessageSquare className="w-12 h-12 text-blue-600 dark:text-blue-400" />
      </div>

      <h1 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-4">
        Enable SMS Reading
      </h1>

      <p className="text-gray-500 dark:text-gray-400 text-center max-w-sm mb-8">
        Grant permission to read SMS messages so we can automatically capture your bank transactions.
      </p>

      {/* Permission Card */}
      <div className="w-full max-w-sm">
        {!smsPermissionGranted ? (
          <button
            onClick={handleGrantSMSPermission}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium flex items-center justify-center gap-3 transition-all shadow-lg"
          >
            <MessageSquare className="w-5 h-5" />
            Grant SMS Permission
          </button>
        ) : (
          <div className="w-full py-4 bg-green-500 text-white rounded-xl font-medium flex items-center justify-center gap-3">
            <CheckCircle2 className="w-5 h-5" />
            Permission Granted!
          </div>
        )}

        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
          <h3 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-500" />
            Privacy Promise
          </h3>
          <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              Only reads bank transaction SMS
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              Never uploads your messages
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              All processing on your device
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              You can disable anytime
            </li>
          </ul>
        </div>

        {/* Supported Banks Preview */}
        <div className="mt-6">
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-3">
            Supports all major Bangladesh banks & MFS
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {['DBBL', 'City', 'BRAC', 'bKash', 'Nagad', 'Rocket'].map(bank => (
              <span key={bank} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium">
                {bank}
              </span>
            ))}
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium">
              +10 more
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  // Step 3: Bank Selection
  const renderBankSelectionStep = () => (
    <div className="flex-1 flex flex-col px-6 pb-8 overflow-auto">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Building2 className="w-8 h-8 text-green-600 dark:text-green-400" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Select Your Banks
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Choose the banks & MFS you use for automatic tracking
        </p>
      </div>

      {/* Select All */}
      <button
        onClick={selectAllBanks}
        className="w-full py-3 mb-4 border-2 border-dashed border-blue-300 dark:border-blue-600 text-blue-600 dark:text-blue-400 rounded-xl font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
      >
        Select All Banks & MFS
      </button>

      {/* Banks */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
          <Building2 className="w-4 h-4" />
          Banks
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {BD_BANKS.map(bank => (
            <button
              key={bank.id}
              onClick={() => toggleBank(bank.id)}
              className={`p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                selectedBanks.includes(bank.id)
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <div className={`w-10 h-10 ${bank.color} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
                {bank.shortName?.substring(0, 2) || bank.name.substring(0, 2)}
              </div>
              <div className="text-left flex-1 min-w-0">
                <p className="font-medium text-gray-900 dark:text-white text-sm truncate">{bank.shortName || bank.name}</p>
              </div>
              {selectedBanks.includes(bank.id) && (
                <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* MFS Providers */}
      <div>
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
          <Smartphone className="w-4 h-4" />
          Mobile Financial Services
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {MFS_PROVIDERS.map(mfs => (
            <button
              key={mfs.id}
              onClick={() => toggleMFS(mfs.id)}
              className={`p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                selectedMFS.includes(mfs.id)
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <div className={`w-10 h-10 ${mfs.color} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
                {mfs.name.substring(0, 2)}
              </div>
              <div className="text-left flex-1 min-w-0">
                <p className="font-medium text-gray-900 dark:text-white text-sm">{mfs.name}</p>
              </div>
              {selectedMFS.includes(mfs.id) && (
                <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Selection Summary */}
      {(selectedBanks.length > 0 || selectedMFS.length > 0) && (
        <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
          <p className="text-green-700 dark:text-green-300 text-sm font-medium">
            ✓ {selectedBanks.length + selectedMFS.length} sources selected for auto-tracking
          </p>
        </div>
      )}
    </div>
  );

  // Step 4: Completion
  const renderCompletionStep = () => (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-8">
      {/* Celebration Animation */}
      <div className="relative mb-8">
        <div className="w-32 h-32 bg-linear-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
          <CheckCircle2 className="w-16 h-16 text-white" />
        </div>
        {/* Sparkles */}
        <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400 animate-spin" style={{ animationDuration: '3s' }} />
        <Sparkles className="absolute -bottom-2 -left-2 w-6 h-6 text-yellow-400 animate-spin" style={{ animationDuration: '2s' }} />
      </div>

      <h1 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-4">
        You're All Set! 🎉
      </h1>

      <p className="text-gray-500 dark:text-gray-400 text-center max-w-sm mb-8">
        Your expense tracker is ready. We'll automatically capture transactions from your selected banks.
      </p>

      {/* Setup Summary */}
      <div className="w-full max-w-sm space-y-3">
        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
          <div className="flex items-center gap-3">
            <MessageSquare className="w-5 h-5 text-blue-500" />
            <span className="text-gray-700 dark:text-gray-300">SMS Auto-Capture</span>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${smsPermissionGranted ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' : 'bg-gray-100 dark:bg-gray-700 text-gray-500'}`}>
            {smsPermissionGranted ? 'Enabled' : 'Disabled'}
          </span>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
          <div className="flex items-center gap-3">
            <Building2 className="w-5 h-5 text-green-500" />
            <span className="text-gray-700 dark:text-gray-300">Banks Connected</span>
          </div>
          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium">
            {selectedBanks.length} banks
          </span>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
          <div className="flex items-center gap-3">
            <Smartphone className="w-5 h-5 text-purple-500" />
            <span className="text-gray-700 dark:text-gray-300">MFS Connected</span>
          </div>
          <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-xs font-medium">
            {selectedMFS.length} providers
          </span>
        </div>
      </div>

      {/* Pro Tip */}
      <div className="mt-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl max-w-sm">
        <p className="text-yellow-800 dark:text-yellow-200 text-sm">
          💡 <strong>Pro Tip:</strong> You can always change these settings later in Settings → Automation
        </p>
      </div>
    </div>
  );

  // Render current step
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return renderWelcomeStep();
      case 1:
        return renderSMSPermissionStep();
      case 2:
        return renderBankSelectionStep();
      case 3:
        return renderCompletionStep();
      default:
        return renderWelcomeStep();
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-4">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Step {currentStep + 1} of {totalSteps}
        </div>
        <button
          onClick={handleSkip}
          className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-sm font-medium"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      {renderStep()}

      {/* Footer */}
      <div className="p-6 pb-8">
        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mb-8">
          {Array.from({ length: totalSteps }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentStep(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === currentStep
                  ? 'w-8 bg-blue-600 dark:bg-blue-500'
                  : index < currentStep
                  ? 'w-2.5 bg-blue-300 dark:bg-blue-700'
                  : 'w-2.5 bg-gray-300 dark:bg-gray-600'
              }`}
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-3">
          {currentStep > 0 && (
            <button
              onClick={handlePrevious}
              className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-xl font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center gap-2"
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>
          )}

          <button
            onClick={handleNext}
            disabled={isCompleting}
            className={`flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
              isCompleting
                ? 'bg-green-500 text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isCompleting ? (
              <>
                <Check className="w-5 h-5" />
                Let's Go!
              </>
            ) : isLastStep ? (
              <>
                Start Tracking
                <Sparkles className="w-5 h-5" />
              </>
            ) : (
              <>
                Continue
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
