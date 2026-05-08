import { FeaturePanel, MiniMetric, SectionTitle } from '../components/ui'

function TeacherPage() {
  return (
    <>
      <SectionTitle
        title="Teacher Operations & Classroom Management"
        subtitle="Classroom-ready tools with attendance, grading, assignment, and parent communication workflows."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <FeaturePanel
          title="Digital Attendance"
          badge="Sync <= 5 Minutes"
          features={[
            'One-tap attendance marking',
            'Bulk marking by class',
            'Late code assignment',
            'Excused absence tagging',
          ]}
        />
        <FeaturePanel
          title="SBA / CA / PAJSK Grading"
          badge="HOD Approval Control"
          features={[
            'Rubric-based scoring',
            'Bulk CSV grade upload',
            'Approval workflow before publishing',
            'Student visibility only after HOD approval',
          ]}
        />
        <FeaturePanel
          title="Assignment Management"
          badge="Auto-Late Flags"
          features={[
            'Assignment creation templates',
            'File requirement constraints',
            'Submission analytics by class',
            'Timestamped submissions with late detection',
          ]}
        />
        <FeaturePanel
          title="Parent Communication"
          badge="Delivery <= 30 Seconds"
          features={[
            'Broadcast messaging',
            'Read receipts',
            'Attachment support',
            'Threaded parent replies',
          ]}
        />
      </div>

      <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <h3 className="text-lg font-semibold text-amber-900">At-Risk Student Detection</h3>
        <p className="mt-1 text-sm text-amber-800">
          AI-powered triggers generate teacher alerts, student risk badges, and intervention
          recommendations.
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <MiniMetric title="Attendance Rule" value="< 80%" />
          <MiniMetric title="Assignments Rule" value="Missed >= 3" />
          <MiniMetric title="Grade Rule" value="Deterioration threshold" />
        </div>
      </div>
    </>
  )
}

export default TeacherPage
