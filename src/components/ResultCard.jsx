import { RISK_STYLES } from '../utils/calculateRisk';
import WhatIfSimulator from './WhatIfSimulator';

export default function ResultCard({
  result,
  simulatorValues,
  onSimulatorChange,
  previousResult,
}) {
  const styles = RISK_STYLES[result.risk] ?? RISK_STYLES.Medium;

  return (
    <div className="mt-6 rounded-2xl border border-card-border bg-white p-6 shadow-card">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-500">Predicted Risk Level</p>
          <span
            className={`mt-2 inline-flex rounded-full border px-4 py-2 text-lg font-semibold ${styles.bg} ${styles.text} ${styles.border}`}
          >
            {result.risk}
          </span>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-sm text-gray-500">Confidence</p>
          <p className="text-2xl font-bold text-primary">{result.confidence}%</p>
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-600">
        Primary contributing factor:{' '}
        <span className="font-semibold text-gray-900">{result.primaryFactor.name}</span>{' '}
        ({result.primaryFactor.value}%)
      </p>

      <div className="mt-6">
        <p className="mb-3 text-sm font-semibold text-gray-900">Feature Importance</p>
        <div className="space-y-3">
          {result.featureImportance.map((item) => (
            <div key={item.name}>
              <div className="mb-1 flex items-center justify-between text-xs text-gray-600">
                <span>{item.name}</span>
                <span>{item.contribution}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-violet-tint">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${item.contribution}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <WhatIfSimulator
        values={simulatorValues}
        onChange={onSimulatorChange}
        previousResult={previousResult}
      />
    </div>
  );
}
