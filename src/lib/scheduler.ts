import { TimetableData, TimetableEntry } from "../types";

export function generateTimetable(data: TimetableData): TimetableEntry[] {
  const { teachers, subjects, classes, days, periods } = data;
  const entries: TimetableEntry[] = [];

  // Track teacher and class availability
  // teacherBusy[day][period] = Set of teacherIds
  const teacherBusy: Set<string>[][] = Array.from({ length: days.length }, () =>
    Array.from({ length: periods }, () => new Set())
  );

  // classBusy[day][period] = boolean (since one class can only have one subject at a time)
  const classBusy: boolean[][] = Array.from({ length: days.length }, () =>
    Array.from({ length: periods }, () => false)
  );

  // Track how many periods each subject has been assigned for each class
  // subjectCount[classId][subjectId] = number
  const subjectCount: Record<string, Record<string, number>> = {};
  classes.forEach((c) => {
    subjectCount[c.id] = {};
    subjects.forEach((s) => {
      subjectCount[c.id][s.id] = 0;
    });
  });

  // Simplified backtracking/greedy approach
  // We'll iterate through each class, then each day, then each period, and try to assign a subject

  // Correction: classBusy should be [classIndex][day][period]
  const classScheduleBusy: boolean[][][] = Array.from({ length: classes.length }, () =>
    Array.from({ length: days.length }, () =>
      Array.from({ length: periods }, () => false)
    )
  );

  for (let classIndex = 0; classIndex < classes.length; classIndex++) {
    const cls = classes[classIndex];

    // For each class, we want to fill its slots
    // To make it more "fair" and spread out, we could iterate by periods first, but let's stick to a simple strategy for now.

    for (let day = 0; day < days.length; day++) {
      for (let period = 0; period < periods; period++) {
        // Try to find a subject that still needs periods and has an available teacher
        // Shuffling or prioritizing subjects might be better
        const subjectsNeeded = subjects.filter(s => subjectCount[cls.id][s.id] < s.periodsPerWeek);

        // Sort subjects by remaining periods needed to prioritize those that are harder to fit
        subjectsNeeded.sort((a, b) => (b.periodsPerWeek - subjectCount[cls.id][b.id]) - (a.periodsPerWeek - subjectCount[cls.id][a.id]));

        for (const subject of subjectsNeeded) {
          // Find a teacher who can teach this subject and is free
          const availableTeacher = teachers.find(t =>
            t.subjectIds.includes(subject.id) &&
            !teacherBusy[day][period].has(t.id)
          );

          if (availableTeacher) {
            // Assign!
            entries.push({
              classId: cls.id,
              subjectId: subject.id,
              teacherId: availableTeacher.id,
              day,
              period
            });

            teacherBusy[day][period].add(availableTeacher.id);
            classScheduleBusy[classIndex][day][period] = true;
            subjectCount[cls.id][subject.id]++;
            break; // Move to next period
          }
        }
      }
    }
  }

  return entries;
}
