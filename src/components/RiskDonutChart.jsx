import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { RISK_STYLES } from '../utils/calculateRisk';

const RISK_ORDER = ['Low', 'Medium', 'High'];

export default function RiskDonutChart({ students = [] }) {
  if (!students.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-card-border bg-white p-6 shadow-card">
        <p className="text-sm text-gray-500">No student data available</p>
      </div>
    );
  }

  const counts = RISK_ORDER.reduce((acc, level) => {
    acc[level] = students.filter((s) => s.risk === level).length;
    return acc;
  }, {});

  const total = students.length;
  const data = RISK_ORDER.map((level) => ({
    name: level,
    value: counts[level],
    percentage: total ? Math.round((counts[level] / total) * 100) : 0,
    color: RISK_STYLES[level].hex,
  })).filter((item) => item.value > 0);

  if (!data.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-card-border bg-white p-6 shadow-card">
        <p className="text-sm text-gray-500">No student data available</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-card-border bg-white p-6 shadow-card">
      <h3 className="mb-4 text-base font-semibold text-gray-900">Risk Distribution</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={2}
            dataKey="value"
            nameKey="name"
            label={({ name, percent }) =>
              `${name} ${Math.round(percent * 100)}%`
            }
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} stroke="#fff" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => [`${value} students`, name]}
            contentStyle={{
              borderRadius: '0.75rem',
              border: '1px solid #EDE9FE',
              fontSize: '0.875rem',
            }}
          />
          <Legend
            verticalAlign="bottom"
            formatter={(value) => <span className="text-sm text-gray-600">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
