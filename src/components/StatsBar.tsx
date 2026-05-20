import { Trash2 } from 'lucide-react';

type StatsBarProps = {
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

export default function StatsBar({ activeCount, completedCount, onClearCompleted }: StatsBarProps) {
  const total = activeCount + completedCount;
  const progress = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-500">
          {completedCount} of {total} completed ({progress}%)
        </span>
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-400 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear completed
          </button>
        )}
      </div>
      <div className="h-1.5 bg-[#1e1e2e] rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-500 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
