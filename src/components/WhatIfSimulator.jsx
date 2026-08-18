import { calculateRisk, RISK_STYLES } from '../utils/calculateRisk';

export default function WhatIfSimulator({ values, onChange, previousResult }) {
  if (!values) return null;

  const liveRisk = calculateRisk(
    values.attendance,
    values.marks,
    values.assignmentCompletion
  );
  const styles = RISK_STYLES[liveRisk] ?? RISK_STYLES.Medium;

  const sliders = [
    { key: 'attendance', label: 'Attendance %' },
    { key: 'marks', label: 'Average Marks %' },
    { key: 'assignmentCompletion', label: 'Assignment Completion %' },
  ];

  return (
    <div className="mt-6 border-t border-card-border pt-6">
      <h4 className="text-sm font-semibold text-gray-900">Live What-If Simulator</h4>
      <p className="mt-1 text-xs text-gray-500">
        Adjust sliders to see how risk changes in real time.
      </p>

      <div className="mt-4 flex items-center gap-3">
        <span className="text-sm text-gray-600">Live risk:</span>
        <span
          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles.bg} ${styles.text} ${styles.border}`}
        >
          {liveRisk}
        </span>
      </div>

      <div className="mt-5 space-y-5">
        {sliders.map(({ key, label }) => (
          <div key={key}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <label htmlFor={`sim-${key}`} className="font-medium text-gray-700">
                {label}
              </label>
              <span className="text-primary">{values[key]}%</span>
            </div>
            <input
              id={`sim-${key}`}
              type="range"
              min="0"
              max="100"
              value={values[key]}
              onChange={(e) =>
                onChange({ ...values, [key]: Number(e.target.value) })
              }
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-violet-tint accent-primary focus:outline-none focus:ring-2 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={values[key]}
            />
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-gray-400">
        Previous result ({previousResult}) is held constant in this simulation.
      </p>
    </div>
  );
}
