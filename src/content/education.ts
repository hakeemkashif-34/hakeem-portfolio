import type { Certification, School } from './types'

export const educationPage = {
  title: 'Education',
  courseworkTitle: 'Key Coursework',
  honoursTitle: 'Honours and Awards',
  activitiesTitle: 'Activities and Involvement',
  certificationsTitle: 'Courses and Certifications',
}

export const schools: School[] = [
  {
    id: 'carleton',
    name: 'Carleton University',
    degree: 'Bachelor of Computer Science Honours',
    stream: 'AI and Machine Learning stream',
    dates: 'August 2025 to April 2029 (expected)',
    location: 'Ottawa, Ontario',
    transcript: true,
    stats: [
      { label: 'CGPA', value: '11.5 / 12.0' },
      { label: 'Scholarship', value: "2025 President's Scholarship" },
    ],
    coursework: [{ category: 'Placeholder category', courses: ['Placeholder: Course name (COMP XXXX)', 'Placeholder: Course name (MATH XXXX)'] }],
    honours: ["2025 President's Scholarship"],
    activities: [],
  },
]

export const certifications: Certification[] = [
  { name: "CS50's Introduction to AI with Python", issuer: 'Harvard', status: 'In progress' },
  { name: 'AI Fluency', issuer: 'Anthropic' },
]
