'use client';

import React from 'react';
import { useTimetableStore } from '@/store/useTimetableStore';
interface Props {
  type: 'class' | 'teacher';
  id: string;
  name: string;
}

export const TimetableGrid = ({ type, id, name }: Props) => {
  const { timetable, days, periods, subjects, teachers, classes } = useTimetableStore();

  const getEntry = (day: number, period: number) => {
    return timetable.find(
      (e) =>
        e.day === day &&
        e.period === period &&
        (type === 'class' ? e.classId === id : e.teacherId === id)
    );
  };

  const getSubjectName = (subjectId: string) => {
    return subjects.find((s) => s.id === subjectId)?.name || 'Unknown';
  };

  const getOtherName = (entryId: string) => {
    if (type === 'class') {
      return teachers.find((t) => t.id === entryId)?.name || 'Unknown';
    } else {
      return classes.find((c) => c.id === entryId)?.name || 'Unknown';
    }
  };

  return (
    <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-800">
          Timetable for {type === 'class' ? 'Class' : 'Teacher'}: {name}
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-3 border-b border-r border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Period
              </th>
              {days.map((day) => (
                <th
                  key={day}
                  className="p-3 border-b border-r border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: periods }).map((_, periodIndex) => (
              <tr key={periodIndex} className={periodIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="p-3 border-b border-r border-gray-200 text-sm font-medium text-gray-900">
                  {periodIndex + 1}
                </td>
                {days.map((_, dayIndex) => {
                  const entry = getEntry(dayIndex, periodIndex);
                  return (
                    <td
                      key={dayIndex}
                      className="p-3 border-b border-r border-gray-200 min-w-[120px]"
                    >
                      {entry ? (
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-blue-700">
                            {getSubjectName(entry.subjectId)}
                          </p>
                          <p className="text-xs text-gray-500">
                            {getOtherName(type === 'class' ? entry.teacherId : entry.classId)}
                          </p>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-300">-</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
