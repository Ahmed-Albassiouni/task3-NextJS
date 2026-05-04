'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import connectToDatabase from '@/lib/mongoose';
import Task from '@/models/Task';

export async function createTask(formData: FormData) {
  await connectToDatabase();
  
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  
  if (!title) {
    return { error: 'Title is required' };
  }
  
  try {
    await Task.create({ title, description });
  } catch (error: any) {
    return { error: error.message || 'Failed to create task' };
  }
  
  revalidatePath('/');
  redirect('/');
}

export async function updateTask(id: string, formData: FormData) {
  await connectToDatabase();
  
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  
  if (!title) {
    return { error: 'Title is required' };
  }
  
  try {
    await Task.findByIdAndUpdate(id, { title, description }, { runValidators: true });
  } catch (error: any) {
    return { error: error.message || 'Failed to update task' };
  }
  
  revalidatePath('/');
  revalidatePath(`/tasks/${id}`);
  redirect('/');
}

export async function deleteTask(id: string) {
  await connectToDatabase();
  
  try {
    await Task.findByIdAndDelete(id);
    revalidatePath('/');
    return { success: true };
  } catch (error: any) {
    return { error: error.message || 'Failed to delete task' };
  }
}
