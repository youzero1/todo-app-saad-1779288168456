import { useState } from 'react';
import { Plus, Tag, Flag } from 'lucide-react';
import { Priority } from '@/types';
import clsx from 'clsx';

type AddTodoFormProps = {
  onAdd: (text: string, priority: Priority, category: string) => void;
};

const priorityOptions: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'text-emerald-400' },
  { value: 'medium', label: 'Medium', color: 'text-amber-400' },
  { value: 'high', label: 'High', color: 'text-red-400' },
];

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState<string>('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<string>('');
  const [expanded, setExpanded] = useState<boolean>(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority, category);
    setText('');
    setCategory('');
    setPriority('medium');
    setExpanded(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 bg-[#1e1e2e] rounded-2xl p-4 shadow-xl border border-white/5"
    >
      <div className="flex gap-3 items-center">
        <input
          type="text"
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
          onFocus={() => setExpanded(true)}
          placeholder="Add a new task..."
          className="flex-1 bg-[#2a2a3e] text-white placeholder-slate-500 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition text-sm"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="w-11 h-11 rounded-xl bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors shadow-lg shadow-indigo-500/20"
        >
          <Plus className="w-5 h-5 text-white" />
        </button>
      </div>

      {expanded && (
        <div className="mt-3 flex flex-wrap gap-3 pt-3 border-t border-white/5">
          <div className="flex items-center gap-2">
            <Flag className="w-4 h-4 text-slate-400" />
            <span className="text-xs text-slate-400">Priority:</span>
            <div className="flex gap-1">
              {priorityOptions.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPriority(opt.value)}
                  className={clsx(
                    'px-3 py-1 rounded-lg text-xs font-medium transition-all',
                    priority === opt.value
                      ? 'bg-indigo-500 text-white'
                      : 'bg-[#2a2a3e] text-slate-400 hover:text-white'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 flex-1 min-w-[160px]">
            <Tag className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={category}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCategory(e.target.value)}
              placeholder="Category (e.g. Work)"
              className="flex-1 bg-[#2a2a3e] text-white placeholder-slate-500 rounded-lg px-3 py-1 text-xs outline-none focus:ring-1 focus:ring-indigo-500 transition"
            />
          </div>
        </div>
      )}
    </form>
  );
}
