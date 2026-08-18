import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Users } from 'lucide-react';
import { mockStudents } from '../data/mockStudents';
import { RISK_STYLES } from '../utils/calculateRisk';

const PAGE_SIZE = 8;

const columns = [
  { key: 'name', label: 'Name', type: 'text' },
  { key: 'attendance', label: 'Attendance %', type: 'number' },
  { key: 'marks', label: 'Avg Marks %', type: 'number' },
  { key: 'assignmentCompletion', label: 'Assignment Completion %', type: 'number' },
  { key: 'previousResult', label: 'Previous Result', type: 'text' },
  { key: 'risk', label: 'Risk', type: 'text' },
];

function compareValues(a, b, type) {
  if (type === 'number') {
    return (a ?? 0) - (b ?? 0);
  }
  return String(a ?? '').localeCompare(String(b ?? ''));
}

function RiskPill({ risk }) {
  const styles = RISK_STYLES[risk] ?? RISK_STYLES.Medium;
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles.bg} ${styles.text} ${styles.border}`}
    >
      {risk}
    </span>
  );
}

export default function Students() {
  const [sortKey, setSortKey] = useState('name');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);

  const sortedStudents = useMemo(() => {
    const column = columns.find((c) => c.key === sortKey);
    const type = column?.type ?? 'text';

    return [...mockStudents].sort((a, b) => {
      const result = compareValues(a[sortKey], b[sortKey], type);
      return sortDir === 'asc' ? result : -result;
    });
  }, [sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sortedStudents.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStudents = sortedStudents.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((dir) => (dir === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  };

  if (!mockStudents.length) {
    return (
      <div className="rounded-2xl border border-card-border bg-white p-6 shadow-card">
        <div className="flex h-48 flex-col items-center justify-center gap-2 text-gray-500">
          <Users className="h-8 w-8 text-gray-300" aria-hidden="true" />
          <p className="text-sm">No student data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-card-border bg-white p-6 shadow-card">
      <h2 className="mb-6 text-base font-semibold text-gray-900">Student Directory</h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-card-border text-xs uppercase tracking-wide text-gray-500">
              {columns.map(({ key, label }) => (
                <th key={key} className="pb-3 pr-4 font-semibold">
                  <button
                    type="button"
                    onClick={() => handleSort(key)}
                    className="inline-flex items-center gap-1 transition hover:text-primary focus-visible:rounded focus-visible:text-primary"
                  >
                    {label}
                    {sortKey === key &&
                      (sortDir === 'asc' ? (
                        <ChevronUp className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      ))}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageStudents.map((student) => (
              <tr
                key={student.name}
                className={`border-b border-card-border/60 transition last:border-0 ${
                  student.risk === 'High'
                    ? 'bg-red-50 hover:bg-red-50/80'
                    : 'hover:bg-violet-tint/40'
                }`}
              >
                <td className="py-3 pr-4 font-medium text-gray-900">{student.name}</td>
                <td className="py-3 pr-4 text-gray-700">{student.attendance ?? 0}%</td>
                <td className="py-3 pr-4 text-gray-700">{student.marks ?? 0}%</td>
                <td className="py-3 pr-4 text-gray-700">
                  {student.assignmentCompletion ?? 0}%
                </td>
                <td className="py-3 pr-4 text-gray-700">{student.previousResult}</td>
                <td className="py-3">
                  <RiskPill risk={student.risk} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-sm text-gray-500">
          Page {currentPage} of {totalPages}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="rounded-lg border border-card-border px-4 py-2 text-sm font-medium text-primary transition hover:bg-violet-tint focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="rounded-lg border border-card-border px-4 py-2 text-sm font-medium text-primary transition hover:bg-violet-tint focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
