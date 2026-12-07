// Demonstration-only content. Replace with the latest verified GGSIPU data before publishing.
export const samplePrograms = [
  {
    id: 'btech',
    name: 'B.Tech (sample)',
    branches: [
      { id: 'cse', name: 'Computer Science (sample)' },
      { id: 'it', name: 'Information Technology (sample)' },
    ],
  },
  {
    id: 'mca',
    name: 'MCA (sample)',
    branches: [{ id: 'general', name: 'General (sample)' }],
  },
  {
    id: 'bba',
    name: 'BBA (sample)',
    branches: [{ id: 'management', name: 'Management (sample)' }],
  },
]

function createSampleSubject(code, name, topicName) {
  return {
    code,
    name,
    units: [
      {
        title: `${topicName} basics (sample)`,
        topics: [
          `Sample ${topicName.toLowerCase()} topic 1`,
          `Sample ${topicName.toLowerCase()} topic 2`,
        ],
      },
      {
        title: `Core ${topicName.toLowerCase()} concepts (sample)`,
        topics: [
          `Sample ${topicName.toLowerCase()} topic 3`,
          `Sample ${topicName.toLowerCase()} topic 4`,
        ],
      },
    ],
    resources: {
      notes: ['Sample notes outline', 'Placeholder topic summaries'],
      pyqs: ['Sample practice question set', 'Placeholder question prompts'],
      books: ['Sample book-list entry', 'Titles and editions are not verified'],
      practicals: ['Sample lab exercise', 'Procedure and expected output are placeholders'],
    },
  }
}

export const sampleSyllabi = [
  {
    programId: 'btech',
    branchId: 'cse',
    semester: '1',
    subjects: [
      createSampleSubject('SAMPLE-CSE-101', 'Sample Programming Foundations', 'Programming'),
      createSampleSubject('SAMPLE-CSE-102', 'Sample Computing Concepts', 'Computing'),
    ],
  },
  {
    programId: 'btech',
    branchId: 'cse',
    semester: '2',
    subjects: [
      createSampleSubject('SAMPLE-CSE-201', 'Sample Data Concepts', 'Data'),
    ],
  },
  {
    programId: 'btech',
    branchId: 'it',
    semester: '1',
    subjects: [
      createSampleSubject('SAMPLE-IT-101', 'Sample Information Systems', 'Information systems'),
    ],
  },
  {
    programId: 'mca',
    branchId: 'general',
    semester: '1',
    subjects: [
      createSampleSubject('SAMPLE-MCA-101', 'Sample Software Concepts', 'Software'),
    ],
  },
  {
    programId: 'bba',
    branchId: 'management',
    semester: '1',
    subjects: [
      createSampleSubject('SAMPLE-BBA-101', 'Sample Business Foundations', 'Business'),
    ],
  },
]
