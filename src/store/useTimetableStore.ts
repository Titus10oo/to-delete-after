import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Teacher, Subject, Class, TimetableEntry, TimetableData } from '../types';
import { generateTimetable } from '../lib/scheduler';

interface TimetableState {
  teachers: Teacher[];
  subjects: Subject[];
  classes: Class[];
  days: string[];
  periods: number;
  timetable: TimetableEntry[];

  addTeacher: (teacher: Teacher) => void;
  removeTeacher: (id: string) => void;
  updateTeacher: (teacher: Teacher) => void;

  addSubject: (subject: Subject) => void;
  removeSubject: (id: string) => void;
  updateSubject: (subject: Subject) => void;

  addClass: (cls: Class) => void;
  removeClass: (id: string) => void;
  updateClass: (cls: Class) => void;

  setDays: (days: string[]) => void;
  setPeriods: (periods: number) => void;

  generate: () => void;
}

export const useTimetableStore = create<TimetableState>()(
  persist(
    (set, get) => ({
      teachers: [],
      subjects: [],
      classes: [],
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      periods: 6,
      timetable: [],

      addTeacher: (teacher) => set((state) => ({ teachers: [...state.teachers, teacher] })),
      removeTeacher: (id) => set((state) => ({ teachers: state.teachers.filter((t) => t.id !== id) })),
      updateTeacher: (teacher) => set((state) => ({
        teachers: state.teachers.map((t) => (t.id === teacher.id ? teacher : t)),
      })),

      addSubject: (subject) => set((state) => ({ subjects: [...state.subjects, subject] })),
      removeSubject: (id) => set((state) => ({ subjects: state.subjects.filter((s) => s.id !== id) })),
      updateSubject: (subject) => set((state) => ({
        subjects: state.subjects.map((s) => (s.id === subject.id ? subject : s)),
      })),

      addClass: (cls) => set((state) => ({ classes: [...state.classes, cls] })),
      removeClass: (id) => set((state) => ({ classes: state.classes.filter((c) => c.id !== id) })),
      updateClass: (cls) => set((state) => ({
        classes: state.classes.map((c) => (c.id === cls.id ? cls : c)),
      })),

      setDays: (days) => set({ days }),
      setPeriods: (periods) => set({ periods }),

      generate: () => {
        const { teachers, subjects, classes, days, periods } = get();
        const data: TimetableData = { teachers, subjects, classes, days, periods };
        const timetable = generateTimetable(data);
        set({ timetable });
      },
    }),
    {
      name: 'timetable-storage',
    }
  )
);
