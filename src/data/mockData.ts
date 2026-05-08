// ═══════════════════════════════════════════════════════════
// ISMS 2.0 — Malaysian Education Mock Data
// ═══════════════════════════════════════════════════════════

export type UserRole = "student" | "teacher" | "minister";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  school?: string;
  state?: string;
}

export const mockUsers: Record<UserRole, User> = {
  student: {
    id: "STU-2024-001",
    name: "Ahmad Danial bin Ismail",
    email: "ahmad.danial@student.kpm.gov.my",
    role: "student",
    school: "SMK Seri Puteri, Kuala Lumpur",
    state: "WP Kuala Lumpur",
  },
  teacher: {
    id: "TCH-2024-001",
    name: "Puan Siti Nurhaliza binti Abdullah",
    email: "siti.nurhaliza@teacher.kpm.gov.my",
    role: "teacher",
    school: "SMK Seri Puteri, Kuala Lumpur",
    state: "WP Kuala Lumpur",
  },
  minister: {
    id: "MIN-2024-001",
    name: "YB Dato' Sri Mohd Radzi",
    email: "minister@kpm.gov.my",
    role: "minister",
    state: "Putrajaya",
  },
};

// ── Student Data ──
export const studentDashboard = {
  attendance: { percentage: 94.5, present: 170, absent: 10, total: 180 },
  gpa: { current: 3.72, previous: 3.65, target: 3.80 },
  pajsk: { score: 78, grade: "B+", activities: 5 },
  subjects: [
    { name: "Bahasa Melayu", grade: "A-", progress: 82, trend: "up" as const },
    { name: "English", grade: "B+", progress: 76, trend: "up" as const },
    { name: "Mathematics", grade: "A", progress: 91, trend: "stable" as const },
    { name: "Science", grade: "B+", progress: 78, trend: "up" as const },
    { name: "Sejarah", grade: "B", progress: 70, trend: "down" as const },
    { name: "Pendidikan Islam", grade: "A-", progress: 85, trend: "stable" as const },
  ],
  schedule: [
    { time: "07:30", subject: "Bahasa Melayu", room: "3A", teacher: "Pn. Siti" },
    { time: "08:30", subject: "Mathematics", room: "3A", teacher: "En. Razak" },
    { time: "09:30", subject: "Rehat", room: "-", teacher: "-" },
    { time: "10:00", subject: "Science", room: "Lab 2", teacher: "Dr. Lim" },
    { time: "11:00", subject: "English", room: "3A", teacher: "Ms. Sarah" },
    { time: "12:00", subject: "Sejarah", room: "3A", teacher: "En. Abu" },
  ],
  notifications: [
    { id: 1, title: "Assignment Due Tomorrow", desc: "Mathematics Chapter 5 Exercise", type: "warning" as const, time: "2h ago" },
    { id: 2, title: "New Grade Posted", desc: "Science Quiz 3 - Score: 85%", type: "success" as const, time: "5h ago" },
    { id: 3, title: "School Event", desc: "Hari Sukan scheduled for next Friday", type: "info" as const, time: "1d ago" },
  ],
};

export const studentAssignments = [
  { id: 1, subject: "Mathematics", title: "Chapter 5: Quadratic Equations", dueDate: "2024-11-15", status: "pending" as const, progress: 60, submissionDate: null, feedback: null },
  { id: 2, subject: "Bahasa Melayu", title: "Karangan: Kepentingan Pendidikan", dueDate: "2024-11-12", status: "submitted" as const, progress: 100, submissionDate: "2024-11-10", feedback: "Excellent structure and vocabulary! 📝" },
  { id: 3, subject: "Science", title: "Lab Report: Photosynthesis", dueDate: "2024-11-18", status: "pending" as const, progress: 30, submissionDate: null, feedback: null },
  { id: 4, subject: "English", title: "Essay: My Ambition", dueDate: "2024-11-20", status: "not_started" as const, progress: 0, submissionDate: null, feedback: null },
  { id: 5, subject: "Sejarah", title: "Bab 4: Kemerdekaan Tanah Melayu", dueDate: "2024-11-05", status: "graded" as const, progress: 100, grade: "A-", submissionDate: "2024-11-04", feedback: "Great historical analysis. Keep it up! 🎓" },
];

export const attendanceData = [
  { month: "Jan", present: 20, absent: 2, late: 1 },
  { month: "Feb", present: 18, absent: 1, late: 2 },
  { month: "Mar", present: 21, absent: 0, late: 1 },
  { month: "Apr", present: 19, absent: 2, late: 0 },
  { month: "May", present: 20, absent: 1, late: 1 },
  { month: "Jun", present: 10, absent: 0, late: 0 },
  { month: "Jul", present: 22, absent: 1, late: 0 },
  { month: "Aug", present: 20, absent: 1, late: 2 },
  { month: "Sep", present: 21, absent: 1, late: 0 },
  { month: "Oct", present: 19, absent: 2, late: 1 },
];

export const spmReadiness = {
  overall: 72,
  subjects: [
    { name: "BM", score: 82, predicted: "A-", weakness: "Tatabahasa" },
    { name: "BI", score: 76, predicted: "B+", weakness: "Writing" },
    { name: "Math", score: 91, predicted: "A+", weakness: "None" },
    { name: "Sci", score: 78, predicted: "B+", weakness: "Physics" },
    { name: "Sej", score: 65, predicted: "B", weakness: "Bab 3-5" },
    { name: "PI", score: 85, predicted: "A", weakness: "Akhlak" },
  ],
  aiRecommendations: [
    { priority: "high" as const, subject: "Sejarah", recommendation: "Focus on Chapter 3-5 revision. Practice past year questions from 2019-2023." },
    { priority: "medium" as const, subject: "English", recommendation: "Improve essay writing skills. Read English articles daily for 30 minutes." },
    { priority: "low" as const, subject: "Science", recommendation: "Review Physics concepts in Chapter 4. Complete practice worksheets." },
  ],
};

// ── Teacher Data ──
export const teacherDashboard = {
  todayClasses: [
    { time: "08:00 AM", endTime: "08:50 AM", class: "5 AL-FARABI", subject: "Mathematics", room: "Classroom 2A" },
    { time: "09:00 AM", endTime: "09:50 AM", class: "4 AL-BIRUNI", subject: "Mathematics", room: "Classroom 2A" },
    { time: "11:00 AM", endTime: "11:50 AM", class: "5 AL-KHAWARIZMI", subject: "Mathematics", room: "Classroom 2A" },
    { time: "02:30 PM", endTime: "03:20 PM", class: "3 AL-FARABI", subject: "Mathematics", room: "Classroom 2A" },
  ],
  stats: {
    totalClasses: 4,
    attendanceToday: 92,
    pendingTasks: 7,
    unreadMessages: 5,
  },
  attendanceBreakdown: {
    present: { count: 368, percentage: 92 },
    absent: { count: 24, percentage: 6 },
    late: { count: 8, percentage: 2 },
  },
  classPerformance: [
    { class: "3 AL-FARABI", score: 72 },
    { class: "4 AL-BIRUNI", score: 78 },
    { class: "5 AL-FARABI", score: 85 },
    { class: "5 AL-FARABI", score: 81 },
    { class: "5 AL-KHAW.", score: 76 },
  ],
  averageScore: 78.5,
  scoreTrend: 5.6,
  pendingTasks: [
    { id: 1, title: "Marking – Quiz Chapter 3", due: "Due: 23 May 2024", progress: "15/30", status: "marking" as const },
    { id: 2, title: "Check Homework – Algebra", due: "Due: 22 May 2024", progress: "12/30", status: "marking" as const },
    { id: 3, title: "Lesson Plan – Week 21", due: "Due: 24 May 2024", progress: null, status: "in_progress" as const },
  ],
  recentSubmissions: [
    { id: 1, title: "Algebra Practice Set 2", class: "5 AL-FARABI", score: "26/30", status: "Submitted" },
    { id: 2, title: "Linear Equations Worksheet", class: "4 AL-BIRUNI", score: "25/28", status: "Submitted" },
    { id: 3, title: "Chapter 2 – Exercise", class: "3 AL-FARABI", score: "18/20", status: "Submitted" },
  ],
  announcements: [
    { id: 1, text: "School will be closed on 22 May 2024 for Wesak Day.", date: "20 May 2024" },
    { id: 2, text: "Please submit RPH for Week 22 before 24 May 2024.", date: "19 May 2024" },
    { id: 3, text: "ICT Workshop for Teachers on 25 May 2024.", date: "18 May 2024" },
  ],
  studentAlerts: [
    { id: 1, student: "Ahmad Daniel Bin Razman", class: "5 AL-FARABI", type: "Attendance" as const, description: "Absent for 3 consecutive days", date: "21 May 2024" },
    { id: 2, student: "Nur Izzah Binti Karim", class: "4 AL-BIRUNI", type: "Academic" as const, description: "Quiz score below 50%", date: "20 May 2024" },
    { id: 3, student: "Muhammad Hakim Bin Adnan", class: "3 AL-FARABI", type: "Discipline" as const, description: "Late for class frequently", date: "20 May 2024" },
  ],
};

export const teacherStudents = [
  { id: 1, name: "Ahmad Danial bin Ismail", class: "4 Bestari", attendance: 94, gpa: 3.72, status: "present" as const },
  { id: 2, name: "Nur Aisyah binti Mohd", class: "4 Bestari", attendance: 78, gpa: 3.1, status: "absent" as const },
  { id: 3, name: "Lee Wei Ming", class: "4 Bestari", attendance: 92, gpa: 3.85, status: "present" as const },
  { id: 4, name: "Priya a/p Krishnan", class: "4 Bestari", attendance: 97, gpa: 3.91, status: "present" as const },
  { id: 5, name: "Muhammad Haziq bin Razak", class: "4 Bestari", attendance: 85, gpa: 2.45, status: "late" as const },
  { id: 6, name: "Tan Mei Ling", class: "4 Bestari", attendance: 96, gpa: 3.68, status: "present" as const },
  { id: 7, name: "Nurul Huda binti Ali", class: "4 Bestari", attendance: 91, gpa: 3.55, status: "present" as const },
  { id: 8, name: "Raj a/l Subramaniam", class: "4 Bestari", attendance: 88, gpa: 3.2, status: "present" as const },
];

// ── Minister Data ──
export const ministerKPIs = {
  totalSchools: 10_325,
  totalStudents: 5_210_000,
  totalTeachers: 508_789,
  attendanceNational: 93.1,
  spmPassRate: 78.6,
  budgetUtilization: 72,
  criticalAlerts: 24,
  schoolPerformance: 78.6,
};

export const statePerformance = [
  { state: "WP Putrajaya", schools: 85, students: 42000, attendance: 96.3, spm: 95.1, performance: 95.1, risk: "low" as const },
  { state: "Perlis", schools: 120, students: 60000, attendance: 95.6, spm: 93.5, performance: 93.5, risk: "low" as const },
  { state: "Selangor", schools: 1050, students: 525000, attendance: 94.8, spm: 91.8, performance: 91.8, risk: "low" as const },
  { state: "N. Sembilan", schools: 420, students: 210000, attendance: 94.1, spm: 90.1, performance: 90.1, risk: "low" as const },
  { state: "Melaka", schools: 380, students: 190000, attendance: 93.2, spm: 91.3, performance: 91.3, risk: "low" as const },
  { state: "P. Pinang", schools: 520, students: 260000, attendance: 93.2, spm: 92.1, performance: 92.1, risk: "low" as const },
  { state: "Johor", schools: 1240, students: 620000, attendance: 92.1, spm: 88.5, performance: 88.5, risk: "low" as const },
  { state: "Perak", schools: 890, students: 445000, attendance: 89.3, spm: 88.9, performance: 88.9, risk: "medium" as const },
  { state: "Sarawak", schools: 1380, students: 690000, attendance: 89.3, spm: 83.8, performance: 83.8, risk: "medium" as const },
  { state: "Kedah", schools: 780, students: 390000, attendance: 88.7, spm: 86.8, performance: 86.8, risk: "medium" as const },
  { state: "Terengganu", schools: 480, students: 240000, attendance: 88.7, spm: 86.1, performance: 86.1, risk: "medium" as const },
  { state: "Sabah", schools: 1450, students: 725000, attendance: 87.9, spm: 82.5, performance: 82.5, risk: "high" as const },
  { state: "Kelantan", schools: 690, students: 345000, attendance: 87.2, spm: 84.2, performance: 84.2, risk: "high" as const },
  { state: "Pahang", schools: 620, students: 310000, attendance: 87.2, spm: 87.5, performance: 87.5, risk: "high" as const },
  { state: "WP KL", schools: 320, students: 160000, attendance: 95.1, spm: 93.5, performance: 93.5, risk: "low" as const },
];

export const crisisData = [
  { type: "Bullying Cases", count: 12, trend: "down" as const, severity: "high" as const, change: -12 },
  { type: "Discipline Cases", count: 8, trend: "stable" as const, severity: "medium" as const, change: 0 },
  { type: "Flood Affected Schools", count: 3, trend: "up" as const, severity: "critical" as const, change: 8 },
  { type: "Infectious Disease", count: 1, trend: "stable" as const, severity: "critical" as const, change: 0 },
  { type: "Infrastructure Issues", count: 16, trend: "down" as const, severity: "medium" as const, change: -5 },
];

export const nationalKPITrend = [
  { month: "Jun", attendance: 91.2, spm: 76.5, literacy: 85.2, numeracy: 82.1 },
  { month: "Jul", attendance: 91.8, spm: 77.0, literacy: 85.8, numeracy: 82.5 },
  { month: "Aug", attendance: 92.0, spm: 77.2, literacy: 86.0, numeracy: 83.0 },
  { month: "Sep", attendance: 91.5, spm: 76.8, literacy: 85.5, numeracy: 82.8 },
  { month: "Oct", attendance: 92.5, spm: 77.5, literacy: 86.5, numeracy: 83.5 },
  { month: "Nov", attendance: 92.8, spm: 77.8, literacy: 87.0, numeracy: 84.0 },
  { month: "Dec", attendance: 91.0, spm: 76.0, literacy: 84.5, numeracy: 81.5 },
  { month: "Jan", attendance: 93.0, spm: 78.0, literacy: 87.5, numeracy: 84.5 },
  { month: "Feb", attendance: 93.5, spm: 78.3, literacy: 88.0, numeracy: 85.0 },
  { month: "Mar", attendance: 93.8, spm: 78.5, literacy: 88.2, numeracy: 85.2 },
  { month: "Apr", attendance: 93.1, spm: 78.6, literacy: 88.5, numeracy: 85.5 },
  { month: "May", attendance: 93.1, spm: 78.6, literacy: 88.8, numeracy: 85.8 },
];

export const financialData = {
  allocated: 6.20,
  utilized: 4.46,
  balance: 1.74,
  utilizationPct: 72,
};

export const projectsInitiatives = [
  { name: "Smart Classroom Rollout", progress: 78, status: "on_track" as const },
  { name: "Digital Device Distribution", progress: 65, status: "on_track" as const },
  { name: "School Infrastructure Upgrade", progress: 52, status: "delayed" as const },
  { name: "AI Education Pilot Project", progress: 60, status: "on_track" as const },
];

export const studentAnalyticsSnapshot = {
  atRisk: 31560,
  atRiskChange: 5.2,
  dropoutRisk: 8245,
  dropoutChange: 3.1,
  highAchievers: 152987,
  highAchieversChange: 4.3,
};

export const sentimentData = {
  totalFeedback: 24532,
  positive: 78,
  negative: 12,
  neutral: 10,
};

export const commCentreData = {
  circularsSent: 128,
  acknowledgementRate: 96.4,
  unreadBySchools: 245,
  broadcastMessages: 3,
};

export const budgetData = [
  { category: "Teacher Salaries", allocated: 28500, spent: 26200, percentage: 91.9 },
  { category: "Infrastructure", allocated: 8500, spent: 6800, percentage: 80.0 },
  { category: "Technology", allocated: 4200, spent: 3100, percentage: 73.8 },
  { category: "Curriculum Dev", allocated: 2800, spent: 2400, percentage: 85.7 },
  { category: "Student Welfare", allocated: 3500, spent: 3200, percentage: 91.4 },
  { category: "Administration", allocated: 2500, spent: 2100, percentage: 84.0 },
];

export const aiInsights = [
  {
    id: 1,
    title: "SPM Performance Prediction",
    description: "Based on current trends, national SPM pass rate is projected to reach 90.1% — a 0.9% improvement from last year.",
    type: "prediction" as const,
    confidence: 87,
    impact: "positive" as const,
  },
  {
    id: 2,
    title: "At-Risk Districts Identified",
    description: "3 districts in Sabah and 2 in Sarawak show declining attendance patterns. Immediate intervention recommended.",
    type: "alert" as const,
    confidence: 92,
    impact: "negative" as const,
  },
  {
    id: 3,
    title: "Teacher Shortage Forecast",
    description: "Mathematics and Science teachers shortage expected in rural areas by Q2 2025. 450 positions need filling.",
    type: "forecast" as const,
    confidence: 78,
    impact: "negative" as const,
  },
  {
    id: 4,
    title: "Attendance Anomaly Detected",
    description: "Unusual drop in attendance across 15 schools in Kelantan during monsoon season. Pattern matches 2023 flood impact.",
    type: "anomaly" as const,
    confidence: 94,
    impact: "warning" as const,
  },
];

export const performanceTrend = [
  { year: "2019", spm: 85.2, attendance: 90.1, teachers: 398000 },
  { year: "2020", spm: 83.8, attendance: 78.5, teachers: 405000 },
  { year: "2021", spm: 86.1, attendance: 82.3, teachers: 410000 },
  { year: "2022", spm: 87.9, attendance: 88.7, teachers: 415000 },
  { year: "2023", spm: 89.2, attendance: 91.5, teachers: 418000 },
  { year: "2024", spm: 89.8, attendance: 92.8, teachers: 421530 },
];

export const gradeDistribution = [
  { grade: "A+", count: 45, percentage: 12.8 },
  { grade: "A", count: 68, percentage: 19.4 },
  { grade: "A-", count: 52, percentage: 14.9 },
  { grade: "B+", count: 71, percentage: 20.3 },
  { grade: "B", count: 48, percentage: 13.7 },
  { grade: "C+", count: 32, percentage: 9.1 },
  { grade: "C", count: 18, percentage: 5.1 },
  { grade: "D", count: 12, percentage: 3.4 },
  { grade: "F", count: 4, percentage: 1.1 },
];
