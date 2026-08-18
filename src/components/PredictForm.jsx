import { useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import {
  calculateRisk,
  getConfidence,
  getPrimaryFactor,
  getFeatureImportance,
} from '../utils/calculateRisk';
import ResultCard from './ResultCard';

const initialForm = {
  name: '',
  attendance: '',
  marks: '',
  assignmentCompletion: '',
  previousResult: '',
};

export default function PredictForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [simulatorValues, setSimulatorValues] = useState(null);

  const nameRef = useRef(null);
  const attendanceRef = useRef(null);
  const marksRef = useRef(null);
  const assignmentRef = useRef(null);
  const previousResultRef = useRef(null);

  const fieldRefs = {
    name: nameRef,
    attendance: attendanceRef,
    marks: marksRef,
    assignmentCompletion: assignmentRef,
    previousResult: previousResultRef,
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
    setResult(null);
    setSimulatorValues(null);
  };

  const validate = () => {
    const nextErrors = {};
    const percentageFields = ['attendance', 'marks', 'assignmentCompletion'];

    if (!form.name.trim()) {
      nextErrors.name = 'Student name is required.';
    }

    percentageFields.forEach((field) => {
      const value = form[field];
      if (value === '' || value === null || value === undefined) {
        nextErrors[field] = 'This field is required.';
        return;
      }
      const num = Number(value);
      if (Number.isNaN(num) || num < 0 || num > 100) {
        nextErrors[field] = 'Enter a value between 0 and 100.';
      }
    });

    if (!form.previousResult) {
      nextErrors.previousResult = 'Previous semester result is required.';
    }

    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid && fieldRefs[firstInvalid]?.current) {
      fieldRefs[firstInvalid].current.focus();
    }

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setResult(null);

    setTimeout(() => {
      const attendance = Number(form.attendance);
      const marks = Number(form.marks);
      const assignmentCompletion = Number(form.assignmentCompletion);
      const risk = calculateRisk(attendance, marks, assignmentCompletion);

      setResult({
        risk,
        confidence: getConfidence(
          attendance,
          marks,
          assignmentCompletion,
          form.previousResult
        ),
        primaryFactor: getPrimaryFactor(attendance, marks, assignmentCompletion),
        featureImportance: getFeatureImportance(
          attendance,
          marks,
          assignmentCompletion,
          form.previousResult
        ),
        attendance,
        marks,
        assignmentCompletion,
        previousResult: form.previousResult,
      });

      setSimulatorValues({ attendance, marks, assignmentCompletion });
      setLoading(false);
    }, 900);
  };

  const inputClass = (field) =>
    `w-full rounded-lg border px-3 py-2 text-sm transition hover:border-primary/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary disabled:cursor-not-allowed disabled:bg-gray-50 disabled:opacity-60 ${
      errors[field] ? 'border-red-400' : 'border-card-border'
    }`;

  return (
    <div className="mx-auto w-full max-w-xl">
      <form
        onSubmit={handleSubmit}
        className="overflow-hidden rounded-2xl border border-card-border bg-white shadow-card"
        noValidate
      >
        <div className="h-1 gradient-accent" aria-hidden="true" />
        <div className="space-y-5 p-6">
          <h2 className="text-base font-semibold text-gray-900">Student Risk Prediction</h2>

          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">
              Student Name <span className="text-risk-high">*</span>
            </label>
            <input
              ref={nameRef}
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              className={inputClass('name')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-1 text-xs text-risk-high">
                {errors.name}
              </p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {[
              { id: 'attendance', label: 'Attendance %' },
              { id: 'marks', label: 'Average Marks %' },
              { id: 'assignmentCompletion', label: 'Assignment Completion %' },
            ].map(({ id, label }) => (
              <div key={id}>
                <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-gray-700">
                  {label} <span className="text-risk-high">*</span>
                </label>
                <input
                  ref={fieldRefs[id]}
                  id={id}
                  type="number"
                  min="0"
                  max="100"
                  value={form[id]}
                  onChange={(e) => updateField(id, e.target.value)}
                  className={inputClass(id)}
                  aria-invalid={Boolean(errors[id])}
                  aria-describedby={errors[id] ? `${id}-error` : undefined}
                />
                {errors[id] && (
                  <p id={`${id}-error`} className="mt-1 text-xs text-risk-high">
                    {errors[id]}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div>
            <label
              htmlFor="previousResult"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Previous Semester Result <span className="text-risk-high">*</span>
            </label>
            <select
              ref={previousResultRef}
              id="previousResult"
              value={form.previousResult}
              onChange={(e) => updateField('previousResult', e.target.value)}
              className={inputClass('previousResult')}
              aria-invalid={Boolean(errors.previousResult)}
              aria-describedby={errors.previousResult ? 'previousResult-error' : undefined}
            >
              <option value="">Select result</option>
              <option value="Pass">Pass</option>
              <option value="Fail">Fail</option>
            </select>
            {errors.previousResult && (
              <p id="previousResult-error" className="mt-1 text-xs text-risk-high">
                {errors.previousResult}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="gradient-accent flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:shadow-md focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Predicting...
              </>
            ) : (
              'Predict Risk'
            )}
          </button>
        </div>
      </form>

      {result && (
        <ResultCard
          result={result}
          simulatorValues={simulatorValues}
          onSimulatorChange={setSimulatorValues}
          previousResult={form.previousResult}
        />
      )}
    </div>
  );
}
