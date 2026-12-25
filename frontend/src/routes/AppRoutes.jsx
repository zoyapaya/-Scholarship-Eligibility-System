import { Routes, Route } from 'react-router-dom'
import ErrorBoundary from '../components/common/ErrorBoundary.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'

import HomePage from '../pages/public/HomePage.jsx'
import LoginPage from '../pages/auth/LoginPage.jsx'
import RegisterPage from '../pages/auth/RegisterPage.jsx'
import ChangePasswordPage from '../pages/auth/ChangePasswordPage.jsx'

import ScholarshipListPage from '../pages/public/ScholarshipListPage.jsx'
import ScholarshipDetailsPage from '../pages/public/ScholarshipDetailsPage.jsx'

import StudentDashboard from '../pages/student/StudentDashboard.jsx'
import ApplyPage from '../pages/student/ApplyPage.jsx'
import MyApplicationsPage from '../pages/student/MyApplicationsPage.jsx'
import ProfilePage from '../pages/student/ProfilePage.jsx'

import OfficerDashboard from '../pages/officer/OfficerDashboard.jsx'
import VerificationQueuePage from '../pages/officer/VerificationQueuePage.jsx'
import ApplicationReviewPage from '../pages/officer/ApplicationReviewPage.jsx'

import CommitteeDashboard from '../pages/committee/CommitteeDashboard.jsx'
import CommitteeReviewPage from '../pages/committee/CommitteeReviewPage.jsx'

import AdminDashboard from '../pages/admin/AdminDashboard.jsx'
import ScholarshipManagePage from '../pages/admin/ScholarshipManagePage.jsx'

export default function AppRoutes() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/scholarships" element={<ScholarshipListPage />} />
        <Route path="/scholarships/:id" element={<ScholarshipDetailsPage />} />

        {/* Any logged-in user can change password */}
        <Route element={<ProtectedRoute />}>
          <Route path="/settings/password" element={<ChangePasswordPage />} />
        </Route>

        {/* STUDENT */}
        <Route element={<ProtectedRoute roles={['STUDENT']} />}>
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/apply/:scholarshipId" element={<ApplyPage />} />
          <Route path="/student/applications" element={<MyApplicationsPage />} />
          <Route path="/student/profile" element={<ProfilePage />} />
        </Route>

        {/* OFFICER / ADMIN */}
        <Route element={<ProtectedRoute roles={['OFFICER', 'ADMIN']} />}>
          <Route path="/officer" element={<OfficerDashboard />} />
          <Route path="/officer/verifications" element={<VerificationQueuePage />} />
          <Route path="/officer/applications" element={<ApplicationReviewPage />} />
        </Route>

        {/* COMMITTEE / ADMIN */}
        <Route element={<ProtectedRoute roles={['COMMITTEE', 'ADMIN']} />}>
          <Route path="/committee" element={<CommitteeDashboard />} />
          <Route path="/committee/review" element={<CommitteeReviewPage />} />
        </Route>

        {/* ADMIN only */}
        <Route element={<ProtectedRoute roles={['ADMIN']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/scholarships" element={<ScholarshipManagePage />} />
        </Route>

        <Route
          path="*"
          element={
            <div className="page">
              <div className="empty-state">
                <h1>404 — Not found</h1>
                <p>The page you tried to open doesn't exist.</p>
                <a className="button button-primary" href="/">
                  Go home
                </a>
              </div>
            </div>
          }
        />
      </Routes>
    </ErrorBoundary>
  )
}