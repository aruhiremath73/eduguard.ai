import { useMemo, useState } from 'react';
import { Search, Users } from 'lucide-react';
import { RISK_STYLES } from '../utils/calculateRisk';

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

export default function StudentTable({ students = [] }) {
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch = student.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchesRisk = riskFilter === 'All' || student.risk === riskFilter;
      return matchesSearch && matchesRisk;
    });
  }, [students, search, riskFilter]);

  if (!students.length) {
    return (
      <div className="rounded-2xl border border-card-border bg-white p-6 shadow-card">
        <div className="flex h-40 flex-col items-center justify-center gap-2 text-gray-500">
          <Users className="h-8 w-8 text-gray-300" aria-hidden="true" />
          <p className="text-sm">No student data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-card-border bg-white p-6 shadow-card">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-base font-semibold text-gray-900">Student Overview</h3>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name..."
              className="w-full rounded-lg border border-card-border py-2 pl-9 pr-3 text-sm transition hover:border-primary/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary sm:w-56"
              aria-label="Search students by name"
            />
          </div>
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="rounded-lg border border-card-border px-3 py-2 text-sm transition hover:border-primary/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Filter by risk level"
          >
            <option value="All">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="flex h-40 flex-col items-center justify-center gap-2 text-gray-500">
          <Search className="h-8 w-8 text-gray-300" aria-hidden="true" />
          <p className="text-sm">No students match your search</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-card-border text-xs uppercase tracking-wide text-gray-500">
                <th className="pb-3 pr-4 font-semibold">Name</th>
                <th className="pb-3 pr-4 font-semibold">Attendance %</th>
                <th className="pb-3 pr-4 font-semibold">Avg Marks %</th>
                <th className="pb-3 pr-4 font-semibold">Assignment Completion %</th>
                <th className="pb-3 font-semibold">Risk</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr
                  key={student.name}
                  className="border-b border-card-border/60 transition hover:bg-violet-tint/40 last:border-0"
                >
                  <td className="py-3 pr-4 font-medium text-gray-900">{student.name}</td>
                  <td className="py-3 pr-4 text-gray-700">{student.attendance ?? 0}%</td>
                  <td className="py-3 pr-4 text-gray-700">{student.marks ?? 0}%</td>
                  <td className="py-3 pr-4 text-gray-700">
                    {student.assignmentCompletion ?? 0}%
                  </td>
                  <td className="py-3">
                    <RiskPill risk={student.risk} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
