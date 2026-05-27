'use client';

import React, { useState } from 'react';
import { useTimetableStore } from '@/store/useTimetableStore';
import { Plus } from 'lucide-react';

export const SubjectForm = () => {
  const { addSubject } = useTimetableStore();
  const [name, setName] = useState('');
  const [periods, setPeriods] = useState(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || periods <= 0) return;

    addSubject({
      id: Math.random().toString(36).substr(2, 9),
      name,
      periodsPerWeek: periods,
    });

    setName('');
    setPeriods(5);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800">Add Subject</h3>
      <div>
        <label className="block text-sm font-medium text-gray-700">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          placeholder="e.g. Mathematics"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Periods Per Week</label>
        <input
          type="number"
          min="1"
          max="10"
          value={periods}
          onChange={(e) => setPeriods(parseInt(e.target.value))}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          required
        />
      </div>
      <button
        type="submit"
        disabled={!name}
        className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Subject
      </button>
    </form>
  );
};
