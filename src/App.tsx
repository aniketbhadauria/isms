import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { WallpaperProvider } from "@/context/WallpaperContext";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { StudentGlassLayout } from "@/layouts/StudentGlassLayout";

// Auth
import LoginPage from "@/pages/auth/LoginPage";

// Student
import StudentDashboard from "@/pages/student/StudentDashboard";
import StudentAssignments from "@/pages/student/StudentAssignments";
import StudentAttendance from "@/pages/student/StudentAttendance";
import StudentSPM from "@/pages/student/StudentSPM";
import StudentStudyRoom from "@/pages/student/StudentStudyRoom";

// Teacher
import TeacherDashboard from "@/pages/teacher/TeacherDashboard";
import TeacherAttendance from "@/pages/teacher/TeacherAttendance";
import TeacherAssignments from "@/pages/teacher/TeacherAssignments";
import TeacherGrading from "@/pages/teacher/TeacherGrading";
import TeacherAnalytics from "@/pages/teacher/TeacherAnalytics";

// Minister
import MinisterDashboard from "@/pages/minister/MinisterDashboard";

import MinisterCrisis from "@/pages/minister/MinisterCrisis";
import MinisterAI from "@/pages/minister/MinisterAI";
import MinisterFinancial from "@/pages/minister/MinisterFinancial";
import MinisterComms from "@/pages/minister/MinisterComms";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      {/* Student — GlassOS Layout */}
      <Route
        path="/student"
        element={
          <ProtectedRoute>
            <WallpaperProvider>
              <StudentGlassLayout />
            </WallpaperProvider>
          </ProtectedRoute>
        }
      >
        <Route index element={<StudentDashboard />} />
        <Route path="assignments" element={<StudentAssignments />} />
        <Route path="attendance" element={<StudentAttendance />} />
        <Route path="spm" element={<StudentSPM />} />
        <Route path="study-room" element={<StudentStudyRoom />} />
      </Route>

      {/* Teacher */}
      <Route path="/teacher" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<TeacherDashboard />} />
        <Route path="attendance" element={<TeacherAttendance />} />
        <Route path="assignments" element={<TeacherAssignments />} />
        <Route path="grading" element={<TeacherGrading />} />
        <Route path="analytics" element={<TeacherAnalytics />} />
      </Route>

      {/* Minister */}
      <Route path="/minister" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<MinisterDashboard />} />

        <Route path="crisis" element={<MinisterCrisis />} />
        <Route path="ai" element={<MinisterAI />} />
        <Route path="financial" element={<MinisterFinancial />} />
        <Route path="communications" element={<MinisterComms />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
