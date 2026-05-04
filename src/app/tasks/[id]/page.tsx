import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, Calendar, Edit, Clock } from 'lucide-react';
import connectToDatabase from '@/lib/mongoose';
import Task from '@/models/Task';
import DeleteButton from '@/components/DeleteButton';

export default async function TaskDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  await connectToDatabase();
  const { id } = await params;
  
  const task = await Task.findById(id).lean();
  
  if (!task) {
    notFound();
  }

  // Convert MongoDB Document to plain object for client components (if needed) and serialization
  const serializedTask = {
    _id: task._id.toString(),
    title: task.title,
    description: task.description,
    createdAt: (task as any).createdAt?.toISOString(),
    updatedAt: (task as any).updatedAt?.toISOString(),
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="p-2 hover:bg-neutral-800 rounded-xl transition-colors text-neutral-400 hover:text-white">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-semibold text-neutral-400">Task Details</h1>
        </div>
        <div className="flex gap-2">
          <Link 
            href={`/tasks/${serializedTask._id}/edit`}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl transition-colors font-medium"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Link>
          <DeleteButton id={serializedTask._id} />
        </div>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-8 shadow-xl">
        <h2 className="text-3xl font-bold text-white mb-6 leading-tight">
          {serializedTask.title}
        </h2>
        
        <div className="flex flex-wrap items-center gap-6 mb-8 text-sm font-medium text-neutral-400 bg-neutral-950/50 p-4 rounded-2xl border border-neutral-800/50">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-400" />
            <span>Created: {new Date(serializedTask.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-purple-400" />
            <span>Last Updated: {new Date(serializedTask.updatedAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="prose prose-invert max-w-none">
          <h3 className="text-lg font-semibold text-neutral-300 mb-3 border-b border-neutral-800 pb-2">Description</h3>
          <p className="text-neutral-300 leading-relaxed whitespace-pre-wrap">
            {serializedTask.description || <span className="italic text-neutral-600">No description provided for this task.</span>}
          </p>
        </div>
      </div>
    </div>
  );
}
