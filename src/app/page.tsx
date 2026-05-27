'use client';

import React, { useState, useEffect } from 'react';
import { useTimetableStore } from '@/store/useTimetableStore';
import { TeacherForm } from '@/components/TeacherForm';
import { TeacherList } from '@/components/TeacherList';
import { SubjectForm } from '@/components/SubjectForm';
import { SubjectList } from '@/components/SubjectList';
import { ClassForm } from '@/components/ClassForm';
import { ClassList } from '@/components/ClassList';
import { TimetableGrid } from '@/components/TimetableGrid';
import { Calendar, Users, BookOpen, School, Settings, Download, RefreshCw } from 'lucide-react';
import { generatePDF } from '@/lib/pdf-export';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'teachers' | 'subjects' | 'classes' | 'timetable'>('teachers');
  const {
    teachers,
    subjects,
    classes,
    timetable,
    generate,
    periods,
    setPeriods,
  } = useTimetableStore();

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (!isMounted) {
      setIsMounted(true);
    }
  }, [isMounted]);

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Calendar className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">HighSchool Scheduler</h1>
          </div>
          <div className="flex gap-4">
             <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-md">
                <Settings className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Periods:</span>
                <input
                  type="number"
                  value={periods}
                  onChange={(e) => setPeriods(parseInt(e.target.value) || 0)}
                  className="w-12 bg-transparent text-sm font-bold focus:outline-none"
                />
             </div>
             <button
                onClick={() => generate()}
                disabled={teachers.length === 0 || subjects.length === 0 || classes.length === 0}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
              >
                <RefreshCw className="w-4 h-4" />
                Generate Timetable
              </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('teachers')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'teachers' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Users className="w-4 h-4" />
            Teachers
          </button>
          <button
            onClick={() => setActiveTab('subjects')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'subjects' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Subjects
          </button>
          <button
            onClick={() => setActiveTab('classes')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'classes' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <School className="w-4 h-4" />
            Classes
          </button>
          <button
            onClick={() => setActiveTab('timetable')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'timetable' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Timetable View
          </button>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {activeTab === 'teachers' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <TeacherForm />
              </div>
              <div className="lg:col-span-2">
                <TeacherList />
              </div>
            </div>
          )}

          {activeTab === 'subjects' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <SubjectForm />
              </div>
              <div className="lg:col-span-2">
                <SubjectList />
              </div>
            </div>
          )}

          {activeTab === 'classes' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <ClassForm />
              </div>
              <div className="lg:col-span-2">
                <ClassList />
              </div>
            </div>
          )}

          {activeTab === 'timetable' && (
            <div className="space-y-12">
              {timetable.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900">No timetable generated</h3>
                  <p className="text-gray-500 max-w-xs mx-auto mt-2">
                    Add teachers, subjects, and classes, then click &quot;Generate Timetable&quot; to see the schedule.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-800">Class Timetables</h2>
                    <button
                      onClick={() => generatePDF('general', useTimetableStore.getState())}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                    >
                      <Download className="w-4 h-4" />
                      Download General PDF
                    </button>
                  </div>
                  <div className="space-y-8">
                    {classes.map((cls) => (
                      <div key={cls.id}>
                        <TimetableGrid type="class" id={cls.id} name={cls.name} />
                      </div>
                    ))}
                  </div>

                  <hr className="my-12 border-gray-200" />

                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-800">Teacher Timetables</h2>
                    <button
                      onClick={() => generatePDF('teachers', useTimetableStore.getState())}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                    >
                      <Download className="w-4 h-4" />
                      Download All Teachers PDF
                    </button>
                  </div>
                  <div className="space-y-8">
                    {teachers.map((teacher) => (
                      <div key={teacher.id}>
                        <TimetableGrid type="teacher" id={teacher.id} name={teacher.name} />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
