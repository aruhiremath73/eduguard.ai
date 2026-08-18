import { GraduationCap, ClipboardList, BarChart3, ShieldAlert } from 'lucide-react';

const factors = [
  {
    icon: ClipboardList,
    title: 'Attendance Rate',
    description: 'Regular presence in class is a strong indicator of engagement and continuity.',
  },
  {
    icon: BarChart3,
    title: 'Average Marks',
    description: 'Academic performance trends help identify students who may need intervention.',
  },
  {
    icon: GraduationCap,
    title: 'Assignment Completion',
    description: 'Consistent submission patterns reflect motivation and time management.',
  },
  {
    icon: ShieldAlert,
    title: 'Previous Semester Result',
    description: 'Historical outcomes provide context for current risk assessment.',
  },
];

export default function About() {
  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border border-card-border bg-white shadow-card">
        <div className="gradient-accent px-6 py-8 text-white">
          <h2 className="text-2xl font-semibold">About EduGuard AI</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90">
            EduGuard AI is an AI-powered student dropout risk predictor designed for school
            districts and educators. It analyzes key academic indicators to surface students
            who may benefit from early intervention — helping counselors act before problems
            escalate.
          </p>
        </div>

        <div className="p-6">
          <h3 className="text-base font-semibold text-gray-900">Input Factors</h3>
          <p className="mt-1 text-sm text-gray-600">
            Predictions are based on four measurable academic signals:
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {factors.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-card-border p-4 transition hover:border-primary/20 hover:bg-violet-tint/30"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-tint">
                    <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
                    <p className="mt-1 text-sm text-gray-600">{description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm leading-relaxed text-amber-900">
              <span className="font-semibold">Disclaimer:</span> All predictions displayed in
              this application are illustrative and based on mock data. They are not a substitute
              for professional academic counseling, human judgment, or district-approved
              intervention protocols. Always consult qualified staff before making decisions that
              affect a student&apos;s academic path.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
