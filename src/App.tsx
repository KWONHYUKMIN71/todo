import { useState, useMemo, useEffect } from 'react';
import { useTodos } from './hooks/useTodos';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { FilterBar } from './components/FilterBar';
import { Filter, SortBy } from './types';

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 } as const;

function App() {
  const { todos, addTodo, updateTodo, deleteTodo, toggleTodo, clearCompleted } = useTodos();
  const [filter, setFilter] = useState<Filter>('all');
  const [sortBy, setSortBy] = useState<SortBy>('createdAt');
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('darkMode');
    if (stored !== null) return stored === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  const filtered = useMemo(() => {
    let result = todos.filter(t => {
      if (filter === 'active') return !t.completed;
      if (filter === 'completed') return t.completed;
      return true;
    });

    return [...result].sort((a, b) => {
      if (sortBy === 'priority') return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      if (sortBy === 'dueDate') {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [todos, filter, sortBy]);

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  const emptyMessage =
    filter === 'completed' ? '완료된 항목이 없습니다' :
    filter === 'active' ? '모든 할 일을 완료했어요! 🎉' :
    '할 일을 추가해보세요';

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-10 px-4 transition-colors duration-300">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <header className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
              TODO
            </h1>
            <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
              {todos.length === 0 ? '할 일이 없습니다' : `${activeCount}개 남음`}
            </p>
          </div>
          <button
            onClick={() => setDarkMode(d => !d)}
            aria-label="다크모드 전환"
            className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 shadow-md hover:shadow-lg flex items-center justify-center text-lg transition-shadow duration-200"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </header>

        {/* Input */}
        <TodoInput onAdd={addTodo} />

        {/* Filter & Sort */}
        <FilterBar
          filter={filter}
          sortBy={sortBy}
          onFilterChange={setFilter}
          onSortChange={setSortBy}
        />

        {/* List */}
        <div className="mt-4 space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-slate-400 dark:text-slate-500">
              <div className="text-5xl mb-3">
                {filter === 'active' && todos.length > 0 ? '🎉' : '📋'}
              </div>
              <p className="text-base">{emptyMessage}</p>
            </div>
          ) : (
            filtered.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </div>

        {/* Footer */}
        {todos.length > 0 && (
          <div className="flex items-center justify-between mt-6 text-sm text-slate-400 dark:text-slate-500">
            <span>{activeCount}개 남음</span>
            {completedCount > 0 && (
              <button
                onClick={clearCompleted}
                className="hover:text-red-400 dark:hover:text-red-400 transition-colors"
              >
                완료 항목 삭제 ({completedCount})
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
