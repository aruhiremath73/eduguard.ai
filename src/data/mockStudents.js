import { calculateRisk } from '../utils/calculateRisk';

const rawStudents = [
  {
    name: 'Emma Johnson',
    attendance: 92,
    marks: 88,
    assignmentCompletion: 95,
    previousResult: 'Pass',
  },
  {
    name: 'Liam Chen',
    attendance: 45,
    marks: 42,
    assignmentCompletion: 38,
    previousResult: 'Fail',
  },
  {
    name: 'Sophia Martinez',
    attendance: 78,
    marks: 72,
    assignmentCompletion: 80,
    previousResult: 'Pass',
  },
  {
    name: 'Noah Williams',
    attendance: 65,
    marks: 58,
    assignmentCompletion: 62,
    previousResult: 'Fail',
  },
  {
    name: 'Olivia Brown',
    attendance: 55,
    marks: 52,
    assignmentCompletion: 48,
    previousResult: 'Fail',
  },
  {
    name: 'Ethan Davis',
    attendance: 88,
    marks: 91,
    assignmentCompletion: 87,
    previousResult: 'Pass',
  },
  {
    name: 'Ava Wilson',
    attendance: 38,
    marks: 45,
    assignmentCompletion: 40,
    previousResult: 'Fail',
  },
  {
    name: 'Mason Taylor',
    attendance: 72,
    marks: 68,
    assignmentCompletion: 70,
    previousResult: 'Pass',
  },
  {
    name: 'Isabella Anderson',
    attendance: 95,
    marks: 93,
    assignmentCompletion: 98,
    previousResult: 'Pass',
  },
  {
    name: 'James Thomas',
    attendance: 50,
    marks: 55,
    assignmentCompletion: 52,
    previousResult: 'Fail',
  },
  {
    name: 'Mia Jackson',
    attendance: 82,
    marks: 79,
    assignmentCompletion: 85,
    previousResult: 'Pass',
  },
  {
    name: 'Lucas White',
    attendance: 28,
    marks: 35,
    assignmentCompletion: 30,
    previousResult: 'Fail',
  },
];

export const mockStudents = rawStudents.map((student) => ({
  ...student,
  risk: calculateRisk(
    student.attendance,
    student.marks,
    student.assignmentCompletion
  ),
}));
