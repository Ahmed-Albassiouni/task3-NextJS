import TaskForm from '@/components/TaskForm';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewTaskPage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/" className="p-2 hover:bg-neutral-800 rounded-xl transition-colors text-neutral-400 hover:text-white">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-3xl font-bold text-white">Create New Task</h1>
      </div>
      <TaskForm />
    </div>
  );
}
