import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { ProfileProvider } from './lib/context/ProfileContext'

import { DesktopAuthenticationPage } from './pages/desktop/AuthenticationPage'
import { DesktopRegisterPage } from './pages/desktop/RegisterPage'
import { DesktopContractDetailsPage } from './pages/desktop/ContractDetailsPage'
import { DesktopCreateContractPage } from './pages/desktop/CreateContractPage'
import { DesktopEmployerContractsPage } from './pages/desktop/EmployerContractsPage'
import { DesktopEmployerDashboardPage } from './pages/desktop/EmployerDashboardPage'
import { DesktopEmployerPaymentsPage } from './pages/desktop/EmployerPaymentsPage'
import {
  DesktopEscrowPaymentsPage,
  DesktopWorkerEscrowPaymentsPage,
} from './pages/desktop/EscrowPaymentsPage'
import {
  DesktopTransactionHistoryPage,
  DesktopWorkerTransactionHistoryPage,
} from './pages/desktop/TransactionHistoryPage'
import { DesktopWithdrawFundsPage } from './pages/desktop/WithdrawFundsPage'
import { DesktopWorkerContractsPage } from './pages/desktop/WorkerContractsPage'
import { DesktopWorkerDashboardPage } from './pages/desktop/WorkerDashboardPage'
import { DesktopEmployerWorkerDetailPage } from './pages/desktop/EmployerWorkerDetailPage'
import { DesktopEmployerWorkersPage } from './pages/desktop/EmployerWorkersPage'
import { MobileAuthenticationPage } from './pages/mobile/AuthenticationPage'
import { MobileRegisterPage } from './pages/mobile/RegisterPage'
import { MobileContractDetailsPage } from './pages/mobile/ContractDetailsPage'
import { PublicLandingPage } from './pages/PublicLandingPage'
import ProfilePage from './pages/ProfilePage'

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark') return true
    if (saved === 'light') return false
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light')
    const root = window.document.documentElement
    if (isDarkMode) root.classList.add('dark')
    else root.classList.remove('dark')
  }, [isDarkMode])

  const toggleDarkMode = () => setIsDarkMode((v) => !v)
  const themeProps = { isDarkMode, toggleDarkMode }

  return (
    <BrowserRouter>
      <ProfileProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-[#0B0E14] text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <Routes>
          <Route path="/" element={<PublicLandingPage {...themeProps} />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute requiredRole="worker">
                <ProfilePage {...themeProps} />
              </ProtectedRoute>
            }
          />

          <Route path="/desktop/auth" element={<DesktopAuthenticationPage {...themeProps} />} />
          <Route path="/desktop/register" element={<DesktopRegisterPage {...themeProps} />} />

          <Route
            path="/desktop/dashboard/employer"
            element={
              <ProtectedRoute requiredRole="employer">
                <DesktopEmployerDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/desktop/contracts/create"
            element={
              <ProtectedRoute requiredRole="employer">
                <DesktopCreateContractPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/desktop/contracts"
            element={
              <ProtectedRoute requiredRole="employer">
                <DesktopEmployerContractsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/desktop/history"
            element={
              <ProtectedRoute requiredRole="employer">
                <DesktopTransactionHistoryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/desktop/payments/escrow"
            element={
              <ProtectedRoute requiredRole="employer">
                <DesktopEscrowPaymentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/desktop/payments"
            element={
              <ProtectedRoute requiredRole="employer">
                <DesktopEmployerPaymentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/desktop/profile"
            element={
              <ProtectedRoute requiredRole="employer">
                <ProfilePage {...themeProps} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/desktop/workers"
            element={
              <ProtectedRoute requiredRole="employer">
                <DesktopEmployerWorkersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/desktop/workers/:id"
            element={
              <ProtectedRoute requiredRole="employer">
                <DesktopEmployerWorkerDetailPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/desktop/dashboard/worker"
            element={
              <ProtectedRoute requiredRole="worker">
                <DesktopWorkerDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/desktop/worker/history"
            element={
              <ProtectedRoute requiredRole="worker">
                <DesktopWorkerTransactionHistoryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/desktop/worker/payments/escrow"
            element={
              <ProtectedRoute requiredRole="worker">
                <DesktopWorkerEscrowPaymentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/desktop/worker/contracts"
            element={
              <ProtectedRoute requiredRole="worker">
                <DesktopWorkerContractsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/desktop/withdraw"
            element={
              <ProtectedRoute requiredRole="worker">
                <DesktopWithdrawFundsPage />
              </ProtectedRoute>
            }
          />

          <Route path="/desktop/contracts/:id" element={<DesktopContractDetailsPage />} />

          <Route path="/m/auth" element={<MobileAuthenticationPage {...themeProps} />} />
          <Route path="/m/register" element={<MobileRegisterPage {...themeProps} />} />
          <Route path="/m/contracts/:id" element={<MobileContractDetailsPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      </ProfileProvider>
    </BrowserRouter>
  )
}
