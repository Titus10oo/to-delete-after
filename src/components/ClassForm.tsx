'use client';

import React, { useState } from 'react';
import { useTimetableStore } from '@/store/useTimetableStore';
import { Plus } from 'lucide-react';

export const ClassForm = () => {
  const { addClass } = useTimetableStore();
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    addClass({
      id: Math.random().toString(36).substr(2, 9),
      name,
    });

    setName('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800">Add Class</h3>
      <div>
        <label className="block text-sm font-medium text-gray-700">Class Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          placeholder="e.g. 10A"
          required
        />
      </div>
      <button
        type="submit"
        disabled={!name}
        className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-gray-400"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Class
      </button>
    </form>
  );
};
