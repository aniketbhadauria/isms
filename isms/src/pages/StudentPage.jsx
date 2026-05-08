import { CardGrid, FeaturePanel, SectionTitle } from '../components/ui'

const studentCards = [
  { title: 'Daily Schedule', value: '6 classes', sub: 'Starts 7:30 AM' },
  { title: 'Attendance', value: '92%', sub: 'Monthly trend +2%' },
  { title: 'GPA / Average', value: '3.76', sub: 'Target: 3.80' },
  { title: 'Announcements', value: '4 new', sub: '2 urgent notices' },
]

function StudentPage() {
  return (
    <>
      <SectionTitle
        title="Student Learning & Assessment"
        subtitle="Primary (Years 1-6), Lower Secondary (Forms 1-3), Upper Secondary (Forms 4-5)"
      />
      <CardGrid items={studentCards} />
      <div className="grid gap-4 lg:grid-cols-2">
        <FeaturePanel
          title="Assignments"
          badge="Workflow Enabled"
          features={[
            'Due-date tracking dashboard',
            'File upload with submission history',
            'Teacher feedback timeline',
            'Auto-flagged late submissions',
          ]}
        />
        <FeaturePanel
          title="Attendance"
          badge="Real-Time Sync"
          features={[
            'Daily attendance calendar',
            'Monthly attendance summary',
            'Absence dispute requests',
            'Acceptance: daily sync completed before 8PM',
          ]}
        />
        <FeaturePanel
          title="SPM Tracker"
          badge="Forms 4-5 Access"
          features={[
            'Subject performance trends',
            'Target vs actual comparison',
            'Topic mastery heatmap',
            'Access restricted to Form 4-5 users',
          ]}
        />
        <FeaturePanel
          title="Academic Streams"
          badge="Malaysia K-12 Structure"
          features={[
            'Science pathway monitoring',
            'Arts pathway progression',
            'TVET competency indicators',
            'SBA / CA / PAJSK readiness insights',
          ]}
        />
      </div>
    </>
  )
}

export default StudentPage
