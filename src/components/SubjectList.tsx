'use client';

import React from 'react';
import { useTimetableStore } from '@/store/useTimetableStore';
import { Trash2 } from 'lucide-react';

export const SubjectList = () => {
  const { subjects, removeSubject } = useTimetableStore();

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Subjects ({subjects.length})</h3>
      {subjects.length === 0 ? (
        <p className="text-sm text-gray-500 italic">No subjects added yet.</p>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              className="p-4 bg-white rounded-lg shadow-sm border border-gray-200 flex justify-between items-start"
            >
              <div>
                <h4 className="font-medium text-gray-900">{subject.name}</h4>
                <p className="text-xs text-gray-500 mt-1">{subject.periodsPerWeek} periods/week</p>
              </div>
              <button
                onClick={() => removeSubject(subject.id)}
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
