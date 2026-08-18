import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function AttendanceMarksBarChart({ students = [] }) {
  const data = students.map((student) => ({
    name: student.name.split(' ')[0],
    attendance: student.attendance ?? 0,
    marks: student.marks ?? 0,
  }));

  if (!data.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-card-border bg-white p-6 shadow-card">
        <p className="text-sm text-gray-500">No student data available</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-card-border bg-white p-6 shadow-card">
      <h3 className="mb-4 text-base font-semibold text-gray-900">
        Attendance vs. Marks by Student
      </h3>
      <div className="h-72 w-full min-w-0 overflow-x-auto">
        <ResponsiveContainer width="100%" height="100%" minWidth={320}>
          <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EDE9FE" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={{ stroke: '#EDE9FE' }}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={{ stroke: '#EDE9FE' }}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '0.75rem',
                border: '1px solid #EDE9FE',
                fontSize: '0.875rem',
              }}
            />
            <Legend formatter={(value) => <span className="text-sm text-gray-600">{value}</span>} />
            <Bar
              dataKey="attendance"
              name="Attendance %"
              fill="#6D28D9"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="marks"
              name="Avg Marks %"
              fill="#C026D3"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
