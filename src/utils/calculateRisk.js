/**
 * Pure risk calculation — swap this one-line call for a real API later.
 * average < 50 → High, 50–74 → Medium, ≥ 75 → Low
 */
export function calculateRisk(attendance, marks, assignmentCompletion) {
  const avg =
    (Number(attendance) + Number(marks) + Number(assignmentCompletion)) / 3;

  if (avg < 50) return 'High';
  if (avg < 75) return 'Medium';
  return 'Low';
}

export function getConfidence(attendance, marks, assignmentCompletion, previousResult) {
  const a = Number(attendance);
  const m = Number(marks);
  const c = Number(assignmentCompletion);
  const avg = (a + m + c) / 3;
  const modifier = previousResult === 'Pass' ? 8 : -8;
  const spread = Math.abs(a - m) + Math.abs(m - c) + Math.abs(a - c);
  return Math.round(Math.min(98, Math.max(62, avg * 0.55 + modifier + (100 - spread) * 0.15)));
}

export function getPrimaryFactor(attendance, marks, assignmentCompletion) {
  const factors = [
    { name: 'Attendance', value: Number(attendance) },
    { name: 'Average Marks', value: Number(marks) },
    { name: 'Assignment Completion', value: Number(assignmentCompletion) },
  ];

  return factors.reduce(
    (lowest, factor) => (factor.value < lowest.value ? factor : lowest),
    factors[0]
  );
}

export function getFeatureImportance(
  attendance,
  marks,
  assignmentCompletion,
  previousResult
) {
  const items = [
    {
      name: 'Attendance',
      contribution: Math.max(0, 100 - Number(attendance)) * 0.35,
    },
    {
      name: 'Marks',
      contribution: Math.max(0, 100 - Number(marks)) * 0.35,
    },
    {
      name: 'Assignments',
      contribution: Math.max(0, 100 - Number(assignmentCompletion)) * 0.35,
    },
    {
      name: 'Previous Result',
      contribution: previousResult === 'Fail' ? 45 : 12,
    },
  ];

  const total = items.reduce((sum, item) => sum + item.contribution, 0) || 1;

  return items
    .map((item) => ({
      ...item,
      contribution: Math.round((item.contribution / total) * 100),
    }))
    .sort((a, b) => b.contribution - a.contribution);
}

export const RISK_STYLES = {
  Low: {
    bg: 'bg-green-100',
    text: 'text-risk-low',
    border: 'border-green-200',
    hex: '#16A34A',
  },
  Medium: {
    bg: 'bg-amber-100',
    text: 'text-risk-medium',
    border: 'border-amber-200',
    hex: '#D97706',
  },
  High: {
    bg: 'bg-red-100',
    text: 'text-risk-high',
    border: 'border-red-200',
    hex: '#DC2626',
  },
};

