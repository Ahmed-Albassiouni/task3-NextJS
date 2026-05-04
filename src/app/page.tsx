import TaskList from '@/components/TaskList';
import { CheckCircle2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500/20 p-2.5 rounded-xl border border-blue-500/30">
            <CheckCircle2 className="text-blue-400 w-7 h-7" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white">Task Master</h1>
        </div>
        <p className="text-neutral-400 text-lg">Manage your daily tasks efficiently.</p>
      </header>
      
      <main>
        <TaskList />
      </main>
    </div>
  );
}
