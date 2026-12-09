import type { Certification, School } from './types'

export const educationPage = {
  title: 'Education',
  courseworkTitle: 'Key Coursework',
  courseworkIcon: '📚',
  certificationsTitle: 'Certifications',
  certificationsIcon: '🏅',
}

export const schools: School[] = [
  {
    id: 'carleton',
    name: 'Carleton University',
    logo: '/media/carleton-logo.png',
    degree: 'Bachelor of Computer Science Honours',
    stream: 'AI and Machine Learning stream',
    dates: 'August 2025 to April 2029 (expected)',
    location: 'Ottawa, Ontario',
    transcript: true,
    stats: [
      { label: 'CGPA', value: '11.5 / 12.0' },
      { label: 'Scholarship', value: "2025 President's Scholarship" },
    ],
    coursework: [
      {
        category: 'Computer Science',
        courses: [
          'COMP 1405 Introduction to Computer Science I',
          'COMP 1406 Introduction to Computer Science II',
          'COMP 2401 Introduction to Systems Programming (in progress)',
        ],
      },
      {
        category: 'Math',
        courses: ['COMP 1805 Discrete Structures I', 'COMP 2804 Discrete Structures II (in progress)', 'MATH 1104 Linear Algebra'],
      },
    ],
  },
]

export const certifications: Certification[] = [
  { name: "CS50's Introduction to AI with Python", issuer: 'Harvard', status: 'In progress' },
  { name: 'AI Fluency', issuer: 'Anthropic' },
]
