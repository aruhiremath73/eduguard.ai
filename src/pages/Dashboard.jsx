import { useMemo } from 'react';
import { Users, AlertTriangle, CalendarCheck } from 'lucide-react';
import { mockStudents } from '../data/mockStudents';
import StatCard from '../components/StatCard';
import RiskDonutChart from '../components/RiskDonutChart';
import AttendanceMarksBarChart from '../components/AttendanceMarksBarChart';
import StudentTable from '../components/StudentTable';

export default function Dashboard() {
  const stats = useMemo(() => {
    const total = mockStudents.length;
    const highRisk = mockStudents.filter((s) => s.risk === 'High').length;
    const avgAttendance =
      total === 0
        ? 0
        : mockStudents.reduce((sum, s) => sum + (s.attendance ?? 0), 0) / total;

    return {
      total,
      highRisk,
      avgAttendance: avgAttendance.toFixed(1),
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard icon={Users} label="Total Students" value={stats.total} />
        <StatCard
          icon={AlertTriangle}
          label="High Risk Students"
          value={stats.highRisk}
          accentClass="text-risk-high"
        />
        <StatCard
          icon={CalendarCheck}
          label="Avg. Attendance"
          value={`${stats.avgAttendance}%`}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RiskDonutChart students={mockStudents} />
        <AttendanceMarksBarChart students={mockStudents} />
      </div>

      <StudentTable students={mockStudents} />
    </div>
  );
}
