import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import connectToDatabase from '@/lib/mongoose';
import Task from '@/models/Task';
import TaskForm from '@/components/TaskForm';

export default async function EditTaskPage({ params }: { params: Promise<{ id: string }> }) {
  await connectToDatabase();
  const { id } = await params;
  
  const task = await Task.findById(id).lean();
  
  if (!task) {
    notFound();
  }

  const serializedTask = {
    _id: task._id.toString(),
    title: task.title,
    description: task.description,
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href={`/tasks/${serializedTask._id}`} className="p-2 hover:bg-neutral-800 rounded-xl transition-colors text-neutral-400 hover:text-white">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-3xl font-bold text-white">Edit Task</h1>
      </div>
      <TaskForm task={serializedTask} />
    </div>
  );
}
