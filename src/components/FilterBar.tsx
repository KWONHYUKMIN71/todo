import { Filter, SortBy } from '../types';

interface Props {
  filter: Filter;
  sortBy: SortBy;
  onFilterChange: (f: Filter) => void;
  onSortChange: (s: SortBy) => void;
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '진행중' },
  { value: 'completed', label: '완료' },
];

const SORTS: { value: SortBy; label: string }[] = [
  { value: 'createdAt', label: '최신순' },
  { value: 'priority', label: '우선순위' },
  { value: 'dueDate', label: '마감일순' },
];

export function FilterBar({ filter, sortBy, onFilterChange, onSortChange }: Props) {
  return (
    <div className="flex items-center justify-between mt-5">
      <div className="flex gap-0.5 bg-white dark:bg-slate-800 rounded-xl p-1 shadow-sm">
        {FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
              filter === f.value
                ? 'bg-indigo-500 text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <select
        value={sortBy}
        onChange={e => onSortChange(e.target.value as SortBy)}
        className="text-sm text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 outline-none cursor-pointer shadow-sm"
      >
        {SORTS.map(s => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>
    </div>
  );
}
