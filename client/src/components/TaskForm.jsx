import React from 'react';
import { useForm } from 'react-hook-form';
import API from '../services/api';

export default function TaskForm({ onSaved }) {
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = async (data) => {
    try {
      await API.post('/tasks', data);
      reset();
      if (onSaved) onSaved();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving task');
    }
  };
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="mb-3">Add Task</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
        <input {...register('title', { required: true })} placeholder="Title" className="w-full p-2 border" />
        <textarea {...register('description')} placeholder="Description" className="w-full p-2 border" />
        <select {...register('priority')} className="w-full p-2 border">
          <option value="medium">Medium</option><option value="low">Low</option><option value="high">High</option>
        </select>
        <button className="w-full p-2 bg-slate-800 text-white">Save</button>
      </form>
    </div>
  );
}
