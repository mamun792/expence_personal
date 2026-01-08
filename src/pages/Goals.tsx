import { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, Target, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { ProgressBar } from '@/components/common/ProgressBar';
import { EmptyState } from '@/components/common/EmptyState';
import { Input } from '@/components/forms/Input';
import { useGoalStore } from '@/store/goalStore';
import { formatCurrency } from '@/utils/formatters';
import type { Goal } from '@/types';
import { cn } from '@/utils/cn';

// Goal icons
const GOAL_ICONS = [
  { id: 'vacation', icon: '✈️', name: 'Vacation' },
  { id: 'car', icon: '🚗', name: 'Car' },
  { id: 'home', icon: '🏠', name: 'Home' },
  { id: 'education', icon: '🎓', name: 'Education' },
  { id: 'emergency', icon: '🆘', name: 'Emergency' },
  { id: 'retirement', icon: '🏖️', name: 'Retirement' },
  { id: 'wedding', icon: '💒', name: 'Wedding' },
  { id: 'gadget', icon: '📱', name: 'Gadget' },
  { id: 'health', icon: '🏥', name: 'Health' },
  { id: 'other', icon: '🎯', name: 'Other' },
];

// Goal colors
const GOAL_COLORS = [
  '#3B82F6', // Blue
  '#10B981', // Green
  '#F59E0B', // Yellow
  '#EF4444', // Red
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#14B8A6', // Teal
  '#F97316', // Orange
];

// Modal component for add/edit goal
function GoalModal({
  isOpen,
  onClose,
  goal,
  onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  goal?: Goal;
  onSave: (data: Omit<Goal, 'id'>) => void;
}) {
  const [name, setName] = useState(goal?.name || '');
  const [icon, setIcon] = useState(goal?.icon || '🎯');
  const [targetAmount, setTargetAmount] = useState(goal?.targetAmount.toString() || '');
  const [currentAmount, setCurrentAmount] = useState(goal?.currentAmount.toString() || '0');
  const [deadline, setDeadline] = useState(goal?.deadline || '');
  const [color, setColor] = useState(goal?.color || GOAL_COLORS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Please enter a goal name';
    if (!targetAmount || parseFloat(targetAmount) <= 0) {
      newErrors.targetAmount = 'Please enter a valid target amount';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave({
      name: name.trim(),
      icon,
      targetAmount: parseFloat(targetAmount),
      currentAmount: parseFloat(currentAmount) || 0,
      deadline: deadline || undefined,
      color,
    });
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <Card className="relative z-10 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto animate-scale-in">
        <CardHeader>
          <CardTitle>{goal ? 'Edit Goal' : 'Add Goal'}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Goal Name"
              placeholder="e.g., New Car, Vacation..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={errors.name}
            />

            {/* Icon Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Icon
              </label>
              <div className="grid grid-cols-5 gap-2">
                {GOAL_ICONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIcon(item.icon)}
                    className={cn(
                      'p-3 rounded-lg border-2 text-2xl transition-colors',
                      icon === item.icon
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    )}
                    title={item.name}
                  >
                    {item.icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Color
              </label>
              <div className="flex gap-2 flex-wrap">
                {GOAL_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={cn(
                      'w-8 h-8 rounded-full transition-transform',
                      color === c && 'ring-2 ring-offset-2 ring-gray-400 scale-110'
                    )}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            <Input
              label="Target Amount"
              type="number"
              placeholder="0.00"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              error={errors.targetAmount}
              min="0"
              step="0.01"
            />

            <Input
              label="Current Amount (Optional)"
              type="number"
              placeholder="0.00"
              value={currentAmount}
              onChange={(e) => setCurrentAmount(e.target.value)}
              min="0"
              step="0.01"
            />

            <Input
              label="Deadline (Optional)"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                {goal ? 'Update' : 'Create'} Goal
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

// Add contribution modal
function ContributeModal({
  isOpen,
  onClose,
  goal,
  onContribute,
}: {
  isOpen: boolean;
  onClose: () => void;
  goal: Goal;
  onContribute: (amount: number) => void;
}) {
  const [amount, setAmount] = useState('');
  const remaining = goal.targetAmount - goal.currentAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = parseFloat(amount);
    if (value > 0) {
      onContribute(value);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <Card className="relative z-10 w-full max-w-sm mx-4 animate-scale-in">
        <CardHeader>
          <CardTitle>Add to {goal.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-gray-500">
              Remaining: <span className="font-semibold text-gray-900">{formatCurrency(remaining)}</span>
            </p>
            <Input
              label="Amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
              step="0.01"
              max={remaining}
            />
            <div className="flex gap-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setAmount((remaining * 0.25).toFixed(2))}>
                25%
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={() => setAmount((remaining * 0.5).toFixed(2))}>
                50%
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={() => setAmount((remaining * 0.75).toFixed(2))}>
                75%
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={() => setAmount(remaining.toFixed(2))}>
                100%
              </Button>
            </div>
            <div className="flex gap-3 pt-2">
              <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" className="flex-1" disabled={!amount || parseFloat(amount) <= 0}>
                Add
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function GoalsPage() {
  const { goals, addGoal, updateGoal, deleteGoal, contributeToGoal } = useGoalStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | undefined>();
  const [contributingGoal, setContributingGoal] = useState<Goal | null>(null);

  // Calculate summary
  const summary = useMemo(() => {
    const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
    const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
    const completedGoals = goals.filter((g) => g.currentAmount >= g.targetAmount);
    return { totalTarget, totalSaved, completedGoals: completedGoals.length };
  }, [goals]);

  // Handle add/edit
  const handleOpenModal = (goal?: Goal) => {
    setEditingGoal(goal);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingGoal(undefined);
    setIsModalOpen(false);
  };

  const handleSaveGoal = (data: Omit<Goal, 'id'>) => {
    if (editingGoal) {
      updateGoal(editingGoal.id, data);
    } else {
      addGoal(data);
    }
  };

  // Handle delete
  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this goal?')) {
      deleteGoal(id);
    }
  };

  // Handle contribute
  const handleContribute = (amount: number) => {
    if (contributingGoal) {
      contributeToGoal(contributingGoal.id, amount);
    }
  };

  // Calculate days remaining
  const getDaysRemaining = (deadline?: string) => {
    if (!deadline) return null;
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Savings Goals</h1>
          <p className="text-gray-500 mt-1">Track your progress towards your dreams</p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-4 h-4 mr-2" />
          Add Goal
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Target */}
        <Card className="bg-linear-to-br from-primary-500 to-primary-600 text-white">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-primary-100 text-sm">
              <Target className="w-4 h-4" />
              <span>Total Target</span>
            </div>
            <p className="text-3xl font-bold mt-1">{formatCurrency(summary.totalTarget)}</p>
            <p className="text-primary-200 text-sm mt-2">
              across {goals.length} goal{goals.length !== 1 ? 's' : ''}
            </p>
          </CardContent>
        </Card>

        {/* Total Saved */}
        <Card className="bg-linear-to-br from-success-500 to-success-600 text-white">
          <CardContent className="pt-4">
            <p className="text-success-100 text-sm">Total Saved</p>
            <p className="text-3xl font-bold mt-1">{formatCurrency(summary.totalSaved)}</p>
            <p className="text-success-200 text-sm mt-2">
              {summary.totalTarget > 0
                ? `${((summary.totalSaved / summary.totalTarget) * 100).toFixed(0)}% of total`
                : 'No targets set'}
            </p>
          </CardContent>
        </Card>

        {/* Completed Goals */}
        <Card className="bg-linear-to-br from-warning-500 to-warning-600 text-white">
          <CardContent className="pt-4">
            <p className="text-warning-100 text-sm">Completed</p>
            <p className="text-3xl font-bold mt-1">{summary.completedGoals}</p>
            <p className="text-warning-200 text-sm mt-2">
              {goals.length > 0
                ? `of ${goals.length} goal${goals.length !== 1 ? 's' : ''}`
                : 'No goals yet'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Goals List */}
      {goals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {goals.map((goal) => {
            const progress = goal.targetAmount > 0
              ? (goal.currentAmount / goal.targetAmount) * 100
              : 0;
            const isCompleted = progress >= 100;
            const daysRemaining = getDaysRemaining(goal.deadline);

            return (
              <Card key={goal.id} className="overflow-hidden">
                {/* Color Bar */}
                <div
                  className="h-2"
                  style={{ backgroundColor: goal.color || '#3B82F6' }}
                />
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                        style={{ backgroundColor: `${goal.color || '#3B82F6'}20` }}
                      >
                        {goal.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{goal.name}</h3>
                        {goal.deadline && (
                          <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                            <Calendar className="w-3 h-3" />
                            <span>
                              {daysRemaining !== null && daysRemaining >= 0
                                ? `${daysRemaining} days left`
                                : daysRemaining !== null && daysRemaining < 0
                                ? 'Overdue'
                                : goal.deadline}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <Badge variant={isCompleted ? 'success' : 'default'}>
                      {isCompleted ? 'Completed' : `${progress.toFixed(0)}%`}
                    </Badge>
                  </div>

                  {/* Progress */}
                  <ProgressBar
                    value={Math.min(progress, 100)}
                    max={100}
                    color={`bg-[${goal.color || '#3B82F6'}]`}
                    className="mb-3"
                    style={{ '--progress-color': goal.color || '#3B82F6' } as React.CSSProperties}
                  />

                  {/* Amounts */}
                  <div className="flex justify-between text-sm mb-4">
                    <span className="text-gray-500">
                      Saved: <span className="font-medium text-gray-900">{formatCurrency(goal.currentAmount)}</span>
                    </span>
                    <span className="text-gray-500">
                      Target: <span className="font-medium text-gray-900">{formatCurrency(goal.targetAmount)}</span>
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    {!isCompleted && (
                      <Button
                        variant="primary"
                        size="sm"
                        className="flex-1"
                        onClick={() => setContributingGoal(goal)}
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Add Funds
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleOpenModal(goal)}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleDelete(goal.id)}
                    >
                      <Trash2 className="w-4 h-4 text-danger-600" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon="🎯"
          title="No savings goals yet"
          description="Start saving towards something you've always wanted"
          action={{
            label: 'Add Goal',
            onClick: () => handleOpenModal(),
          }}
        />
      )}

      {/* Modals */}
      <GoalModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        goal={editingGoal}
        onSave={handleSaveGoal}
      />

      {contributingGoal && (
        <ContributeModal
          isOpen={!!contributingGoal}
          onClose={() => setContributingGoal(null)}
          goal={contributingGoal}
          onContribute={handleContribute}
        />
      )}
    </div>
  );
}
