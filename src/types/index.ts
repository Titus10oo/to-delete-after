export interface Teacher {
  id: string;
  name: string;
  subjectIds: string[];
}

export interface Subject {
  id: string;
  name: string;
  periodsPerWeek: number;
}

export interface Class {
  id: string;
  name: string;
}

export interface TimetableEntry {
  classId: string;
  subjectId: string;
  teacherId: string;
  day: number; // 0-indexed (e.g., 0 for Monday)
  period: number; // 0-indexed
}

export interface TimetableData {
  teachers: Teacher[];
  subjects: Subject[];
  classes: Class[];
  days: string[];
  periods: number;
}
