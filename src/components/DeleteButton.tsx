'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { deleteTask } from '@/actions/task.actions';
import toast from 'react-hot-toast';

export default function DeleteButton({ id, onSuccess }: { id: string; onSuccess?: () => void }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    
    setIsDeleting(true);
    const result = await deleteTask(id);
    
    if (result?.error) {
      toast.error(result.error);
      setIsDeleting(false);
    } else {
      toast.success('Task deleted successfully');
      if (onSuccess) onSuccess();
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="px-3 py-1.5 text-sm bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors flex items-center gap-1.5 disabled:opacity-50"
    >
      <Trash2 className="w-4 h-4" />
      {isDeleting ? 'Deleting...' : 'Delete'}
    </button>
  );
}
