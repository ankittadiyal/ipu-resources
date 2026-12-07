// Fictional demonstration records only. This is not official GGSIPU result data.
export const demoStudent = {
  name: 'Demo Student',
  enrollmentNumber: 'DEMO-ENROLLMENT-0001',
  program: 'B.Tech (Demo)',
  college: 'Demo College (Not Real)',
  admissionYear: '2022 (Demo)',
  totalSemesters: 8,
}

export const demoSemesters = [
  {
    id: '1',
    name: 'Semester 1',
    sgpa: 8.25,
    subjects: [
      { code: 'DEMO-CSE-101', name: 'Sample Programming Foundations', internalMarks: 27, externalMarks: 63, totalMarks: 90, grade: 'A+', status: 'Pass' },
      { code: 'DEMO-CSE-102', name: 'Sample Computing Concepts', internalMarks: 25, externalMarks: 60, totalMarks: 85, grade: 'A', status: 'Pass' },
      { code: 'DEMO-CSE-103', name: 'Sample Mathematics Basics', internalMarks: 24, externalMarks: 56, totalMarks: 80, grade: 'A', status: 'Pass' },
      { code: 'DEMO-CSE-104', name: 'Sample Communication Skills', internalMarks: 22, externalMarks: 52, totalMarks: 74, grade: 'B+', status: 'Pass' },
    ],
  },
  {
    id: '2',
    name: 'Semester 2',
    sgpa: 8.5,
    subjects: [
      { code: 'DEMO-CSE-201', name: 'Sample Data Concepts', internalMarks: 28, externalMarks: 64, totalMarks: 92, grade: 'A+', status: 'Pass' },
      { code: 'DEMO-CSE-202', name: 'Sample Systems Introduction', internalMarks: 26, externalMarks: 63, totalMarks: 89, grade: 'A', status: 'Pass' },
      { code: 'DEMO-CSE-203', name: 'Sample Discrete Mathematics', internalMarks: 25, externalMarks: 57, totalMarks: 82, grade: 'A', status: 'Pass' },
      { code: 'DEMO-CSE-204', name: 'Sample Technical Writing', internalMarks: 24, externalMarks: 54, totalMarks: 78, grade: 'B+', status: 'Pass' },
    ],
  },
  {
    id: '3',
    name: 'Semester 3',
    sgpa: 7.75,
    subjects: [
      { code: 'DEMO-CSE-301', name: 'Sample Data Structures', internalMarks: 26, externalMarks: 62, totalMarks: 88, grade: 'A', status: 'Pass' },
      { code: 'DEMO-CSE-302', name: 'Sample Database Concepts', internalMarks: 24, externalMarks: 56, totalMarks: 80, grade: 'A', status: 'Pass' },
      { code: 'DEMO-CSE-303', name: 'Sample Digital Systems', internalMarks: 23, externalMarks: 53, totalMarks: 76, grade: 'B+', status: 'Pass' },
      { code: 'DEMO-CSE-304', name: 'Sample Professional Skills', internalMarks: 22, externalMarks: 50, totalMarks: 72, grade: 'B+', status: 'Pass' },
    ],
  },
  {
    id: '4',
    name: 'Semester 4',
    sgpa: 8.25,
    subjects: [
      { code: 'DEMO-CSE-401', name: 'Sample Algorithm Design', internalMarks: 29, externalMarks: 66, totalMarks: 95, grade: 'A+', status: 'Pass' },
      { code: 'DEMO-CSE-402', name: 'Sample Operating Systems', internalMarks: 25, externalMarks: 60, totalMarks: 85, grade: 'A', status: 'Pass' },
      { code: 'DEMO-CSE-403', name: 'Sample Network Concepts', internalMarks: 24, externalMarks: 55, totalMarks: 79, grade: 'B+', status: 'Pass' },
      { code: 'DEMO-CSE-404', name: 'Sample Applied Mathematics', internalMarks: 21, externalMarks: 49, totalMarks: 70, grade: 'B+', status: 'Pass' },
    ],
  },
]

export const demoSemesterOptions = Array.from(
  { length: demoStudent.totalSemesters },
  (_, index) => {
    const id = String(index + 1)
    const hasDemoResults = demoSemesters.some((semester) => semester.id === id)
    return {
      id,
      name: `Semester ${id}`,
      hasDemoResults,
    }
  },
)
