import { useState, FormEvent, useRef } from 'react';
import { Priority } from '../types';

interface Props {
  onAdd: (text: string, priority: Priority, dueDate?: string) => void;
}

const PRIORITIES: { value: Priority; label: string; activeClass: string }[] = [
  { value: 'high', label: '높음', activeClass: 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400' },
  { value: 'medium', label: '보통', activeClass: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400' },
  { value: 'low', label: '낮음', activeClass: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400' },
];

export function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority, dueDate || undefined);
    setText('');
    setDueDate('');
    setPriority('medium');
    inputRef.current?.focus();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-4 transition-shadow hover:shadow-lg"
    >
      <div className="flex gap-3 items-center">
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="새 할 일을 입력하세요..."
          className="flex-1 bg-transparent outline-none text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base"
          autoFocus
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl text-sm font-semibold transition-colors duration-150 flex-shrink-0"
        >
          추가
        </button>
      </div>

      <div className="flex items-center flex-wrap gap-x-4 gap-y-2 mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-slate-400 dark:text-slate-500 mr-0.5">우선순위</span>
          {PRIORITIES.map(p => (
            <button
              key={p.value}
              type="button"
              onClick={() => setPriority(p.value)}
              className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-all duration-150 ${
                priority === p.value
                  ? p.activeClass
                  : 'text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 ml-auto">
          <span className="text-xs text-slate-400 dark:text-slate-500">마감일</span>
          <input
            type="date"
            value={dueDate}
            min={today}
            onChange={e => setDueDate(e.target.value)}
            className="text-xs text-slate-600 dark:text-slate-300 bg-transparent border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1 outline-none focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
          />
          {dueDate && (
            <button
              type="button"
              onClick={() => setDueDate('')}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-base leading-none"
              aria-label="마감일 제거"
            >
              ×
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
