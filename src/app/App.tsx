import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import DashboardPage from '../features/dashboard/components/DashboardPage'
import LoginPage from '../features/auth/components/LoginPage'
import RegisterPage from '../features/auth/components/RegisterPage'
import ProtectedRoute from '../features/auth/components/ProtectedRoute'
import { useAuth } from '../features/auth/hooks/useAuth'

function App() {
  useAuth()

  return (
    <BrowserRouter>
      <div className="min-h-screen text-slate-900 dark:text-slate-50">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } 
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
        <Toaster position="bottom-right" />
      </div>
    </BrowserRouter>
  )
}

export default App
