import { CheckSquare } from 'lucide-react';

type HeaderProps = {
  activeCount: number;
};

export default function Header({ activeCount }: HeaderProps) {
  return (
    <div className="mb-8 text-center">
      <div className="flex items-center justify-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <CheckSquare className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-white tracking-tight">My Todos</h1>
      </div>
      <p className="text-slate-400 text-sm">
        {activeCount === 0
          ? 'All tasks completed! 🎉'
          : `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`}
      </p>
    </div>
  );
}
