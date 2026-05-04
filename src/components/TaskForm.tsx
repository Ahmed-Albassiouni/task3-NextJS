'use client';

import { useRef } from 'react';
import { createTask, updateTask } from '@/actions/task.actions';
import SubmitButton from './SubmitButton';
import toast from 'react-hot-toast';

type TaskFormProps = {
  task?: {
    _id: string;
    title: string;
    description?: string;
  };
};

export default function TaskForm({ task }: TaskFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const action = async (formData: FormData) => {
    let result;
    if (task) {
      result = await updateTask(task._id, formData);
    } else {
      result = await createTask(formData);
    }

    if (result?.error) {
      toast.error(result.error);
    } else {
      toast.success(task ? 'Task updated successfully' : 'Task created successfully');
    }
  };

  return (
    <form ref={formRef} action={action} className="space-y-5 bg-neutral-900 border border-neutral-800 p-6 rounded-2xl shadow-xl">
      <div className="space-y-2">
        <label htmlFor="title" className="block text-sm font-medium text-neutral-300">
          Title <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          defaultValue={task?.title}
          required
          placeholder="e.g. Complete the Next.js project"
          className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-neutral-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="description" className="block text-sm font-medium text-neutral-300">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          defaultValue={task?.description}
          rows={5}
          placeholder="Detailed description of your task..."
          className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-neutral-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
        />
      </div>

      <div className="pt-2 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="px-6 py-2.5 text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 rounded-xl transition-colors font-medium"
        >
          Cancel
        </button>
        <SubmitButton text={task ? 'Update Task' : 'Create Task'} />
      </div>
    </form>
  );
}
