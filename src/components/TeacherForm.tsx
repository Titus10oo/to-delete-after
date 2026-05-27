'use client';

import React, { useState } from 'react';
import { useTimetableStore } from '@/store/useTimetableStore';
import { Plus } from 'lucide-react';

export const TeacherForm = () => {
  const { subjects, addTeacher } = useTimetableStore();
  const [name, setName] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || selectedSubjects.length === 0) return;

    addTeacher({
      id: Math.random().toString(36).substr(2, 9),
      name,
      subjectIds: selectedSubjects,
    });

    setName('');
    setSelectedSubjects([]);
  };

  const toggleSubject = (id: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800">Add Teacher</h3>
      <div>
        <label className="block text-sm font-medium text-gray-700">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          placeholder="e.g. Mr. Smith"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Subjects</label>
        <div className="flex flex-wrap gap-2">
          {subjects.map((subject) => (
            <button
              key={subject.id}
              type="button"
              onClick={() => toggleSubject(subject.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                selectedSubjects.includes(subject.id)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {subject.name}
            </button>
          ))}
          {subjects.length === 0 && (
            <p className="text-sm text-gray-500 italic">Please add subjects first</p>
          )}
        </div>
      </div>
      <button
        type="submit"
        disabled={!name || selectedSubjects.length === 0}
        className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Teacher
      </button>
    </form>
  );
};
