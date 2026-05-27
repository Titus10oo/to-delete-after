import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Teacher, Subject, Class, TimetableEntry } from '../types';

interface State {
  teachers: Teacher[];
  subjects: Subject[];
  classes: Class[];
  days: string[];
  periods: number;
  timetable: TimetableEntry[];
}

export const generatePDF = (type: 'general' | 'teachers', state: State) => {
  const doc = new jsPDF('l', 'mm', 'a4'); // Landscape A4
  const { teachers, subjects, classes, days, periods, timetable } = state;

  const getSubjectName = (id: string) => subjects.find(s => s.id === id)?.name || '';
  const getTeacherName = (id: string) => teachers.find(t => t.id === id)?.name || '';
  const getClassName = (id: string) => classes.find(c => c.id === id)?.name || '';

  if (type === 'general') {
    classes.forEach((cls, index) => {
      if (index > 0) doc.addPage();

      doc.setFontSize(18);
      doc.text(`Timetable for Class: ${cls.name}`, 14, 15);

      const head = [['Period', ...days]];
      const body = Array.from({ length: periods }).map((_, pIdx) => {
        const row = [`Period ${pIdx + 1}`];
        days.forEach((_, dIdx) => {
          const entry = timetable.find(e => e.classId === cls.id && e.day === dIdx && e.period === pIdx);
          if (entry) {
            row.push(`${getSubjectName(entry.subjectId)}\n(${getTeacherName(entry.teacherId)})`);
          } else {
            row.push('-');
          }
        });
        return row;
      });

      autoTable(doc, {
        head,
        body,
        startY: 25,
        theme: 'grid',
        styles: { fontSize: 8, cellPadding: 2, halign: 'center' },
        headStyles: { fillColor: [66, 133, 244] },
      });
    });
  } else {
    teachers.forEach((teacher, index) => {
      if (index > 0) doc.addPage();

      doc.setFontSize(18);
      doc.text(`Timetable for Teacher: ${teacher.name}`, 14, 15);

      const head = [['Period', ...days]];
      const body = Array.from({ length: periods }).map((_, pIdx) => {
        const row = [`Period ${pIdx + 1}`];
        days.forEach((_, dIdx) => {
          const entry = timetable.find(e => e.teacherId === teacher.id && e.day === dIdx && e.period === pIdx);
          if (entry) {
            row.push(`${getSubjectName(entry.subjectId)}\n(Class: ${getClassName(entry.classId)})`);
          } else {
            row.push('-');
          }
        });
        return row;
      });

      autoTable(doc, {
        head,
        body,
        startY: 25,
        theme: 'grid',
        styles: { fontSize: 8, cellPadding: 2, halign: 'center' },
        headStyles: { fillColor: [52, 168, 83] },
      });
    });
  }

  doc.save(`timetable-${type}-${new Date().toISOString().split('T')[0]}.pdf`);
};
