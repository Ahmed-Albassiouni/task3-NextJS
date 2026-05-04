'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Plus, Calendar, Clock } from 'lucide-react';
import { ITask } from '@/models/Task';
import DeleteButton from './DeleteButton';

export default function TaskList() {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const fetchTasks = async (searchQuery = '') => {
    try {
      setLoading(true);
      const url = searchQuery ? `/api/tasks?search=${encodeURIComponent(searchQuery)}` : '/api/tasks';
      const res = await fetch(url);
      const json = await res.json();
      
      if (json.success) {
        setTasks(json.data);
      } else {
        setError(json.error);
      }
    } catch (err: any) {
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks(search);
    }, 300); // debounce
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-neutral-900/50 p-4 rounded-2xl border border-neutral-800 backdrop-blur-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-2 pl-10 pr-4 text-neutral-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
        </div>
        <Link 
          href="/tasks/new" 
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(37,99,235,0.2)] hover:shadow-[0_0_25px_rgba(37,99,235,0.4)]"
        >
          <Plus className="w-5 h-5" />
          <span>New Task</span>
        </Link>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-40 bg-neutral-900/50 rounded-2xl border border-neutral-800 animate-pulse" />
          ))}
        </div>
      ) : tasks.length === 0 ? (
        <div className="text-center py-20 bg-neutral-900/30 rounded-2xl border border-neutral-800/50 border-dashed">
          <p className="text-neutral-400 text-lg">No tasks found.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map((task) => (
            <div key={task._id as string} className="group bg-neutral-900 rounded-2xl border border-neutral-800 p-5 hover:border-neutral-700 transition-all hover:shadow-xl hover:shadow-black/20 flex flex-col">
              <Link href={`/tasks/${task._id}`} className="flex-1 block">
                <h3 className="text-xl font-semibold text-neutral-100 mb-2 group-hover:text-blue-400 transition-colors line-clamp-1">{task.title}</h3>
                <p className="text-neutral-400 text-sm mb-4 line-clamp-2 min-h-[40px]">
                  {task.description || <span className="italic text-neutral-600">No description</span>}
                </p>
                <div className="flex items-center gap-2 text-xs text-neutral-500 mt-auto">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{new Date(task.createdAt).toLocaleDateString()}</span>
                </div>
              </Link>
              <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-neutral-800/50">
                <Link 
                  href={`/tasks/${task._id}/edit`}
                  className="px-3 py-1.5 text-sm bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg transition-colors"
                >
                  Edit
                </Link>
                <DeleteButton 
                  id={task._id as string} 
                  onSuccess={() => setTasks(prev => prev.filter(t => t._id !== task._id))} 
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
