import { useState } from 'react';
import { Trash2, Pencil, Check, X, Tag } from 'lucide-react';
import { Todo } from '@/types';
import clsx from 'clsx';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

const priorityDot: Record<string, string> = {
  low: 'bg-emerald-400',
  medium: 'bg-amber-400',
  high: 'bg-red-400',
};

const priorityBorder: Record<string, string> = {
  low: 'border-l-emerald-400',
  medium: 'border-l-amber-400',
  high: 'border-l-red-400',
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState<boolean>(false);
  const [editText, setEditText] = useState<string>(todo.text);

  function handleSave(): void {
    if (editText.trim()) {
      onEdit(todo.id, editText);
    }
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setEditing(false);
    }
  }

  return (
    <li
      className={clsx(
        'group flex items-center gap-3 bg-[#1e1e2e] rounded-xl px-4 py-3 border border-white/5 border-l-4 transition-all hover:border-white/10',
        priorityBorder[todo.priority]
      )}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all',
          todo.completed
            ? 'bg-indigo-500 border-indigo-500'
            : 'border-slate-600 hover:border-indigo-400'
        )}
      >
        {todo.completed && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            autoFocus
            value={editText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-[#2a2a3e] text-white rounded-lg px-3 py-1 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          />
        ) : (
          <div>
            <p
              className={clsx(
                'text-sm truncate transition-all',
                todo.completed ? 'line-through text-slate-500' : 'text-white'
              )}
            >
              {todo.text}
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={clsx('w-1.5 h-1.5 rounded-full', priorityDot[todo.priority])} />
              <span className="text-xs text-slate-600 flex items-center gap-1">
                <Tag className="w-2.5 h-2.5" />
                {todo.category}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {editing ? (
          <>
            <button
              onClick={handleSave}
              className="w-7 h-7 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 flex items-center justify-center transition-colors"
            >
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            </button>
            <button
              onClick={() => { setEditText(todo.text); setEditing(false); }}
              className="w-7 h-7 rounded-lg bg-red-500/20 hover:bg-red-500/30 flex items-center justify-center transition-colors"
            >
              <X className="w-3.5 h-3.5 text-red-400" />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              <Pencil className="w-3.5 h-3.5 text-slate-400" />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="w-7 h-7 rounded-lg bg-red-500/10 hover:bg-red-500/20 flex items-center justify-center transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5 text-red-400" />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
