import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute   from './components/ProtectedRoute'
import AdminLayout      from './components/AdminLayout'

import LoginPage        from './pages/LoginPage'
import UserDashboard    from './pages/UserDashboard'
import AdminDashboard   from './pages/AdminDashboard'
import AdminMedia       from './pages/AdminMedia'
import { AdminUsers, AdminDepartments, AdminReports, AdminSettings } from './pages/AdminPages'

export default function App() {
  return (
    <AuthProvider>
      <Routes>

        {/* Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Department User */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        } />

        {/* Admin — all under /admin with shared sidebar layout */}
        <Route path="/admin" element={
          <ProtectedRoute adminOnly>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index              element={<AdminDashboard />} />
          <Route path="media"       element={<AdminMedia />} />
          <Route path="users"       element={<AdminUsers />} />
          <Route path="departments" element={<AdminDepartments />} />
          <Route path="reports"     element={<AdminReports />} />
          <Route path="settings"    element={<AdminSettings />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </AuthProvider>
  )
}
