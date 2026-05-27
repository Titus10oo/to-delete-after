'use client';

import React from 'react';
import { useTimetableStore } from '@/store/useTimetableStore';
import { Trash2 } from 'lucide-react';

export const TeacherList = () => {
  const { teachers, subjects, removeTeacher } = useTimetableStore();

  const getSubjectNames = (ids: string[]) => {
    return subjects
      .filter((s) => ids.includes(s.id))
      .map((s) => s.name)
      .join(', ');
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Teachers ({teachers.length})</h3>
      {teachers.length === 0 ? (
        <p className="text-sm text-gray-500 italic">No teachers added yet.</p>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="p-4 bg-white rounded-lg shadow-sm border border-gray-200 flex justify-between items-start"
            >
              <div>
                <h4 className="font-medium text-gray-900">{teacher.name}</h4>
                <p className="text-xs text-gray-500 mt-1">{getSubjectNames(teacher.subjectIds)}</p>
              </div>
              <button
                onClick={() => removeTeacher(teacher.id)}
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
