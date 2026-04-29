import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { AppLayout } from './components/layout/AppLayout'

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
      <div className="min-h-screen bg-slate-50 dark:bg-[#0B0E14] text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <Routes>
          <Route path="/" element={<PublicLandingPage {...themeProps} />} />
          <Route
            path="/profile"
            element={
              <AppLayout {...themeProps} device="desktop" role="worker">
                <ProfilePage {...themeProps} />
              </AppLayout>
            }
          />

          <Route path="/desktop/auth" element={<DesktopAuthenticationPage {...themeProps} />} />
          <Route path="/desktop/register" element={<DesktopRegisterPage {...themeProps} />} />

          <Route
            path="/desktop/dashboard/employer"
            element={
              <AppLayout {...themeProps} device="desktop" role="employer">
                <DesktopEmployerDashboardPage />
              </AppLayout>
            }
          />
          <Route
            path="/desktop/contracts/create"
            element={
              <AppLayout {...themeProps} device="desktop" role="employer">
                <DesktopCreateContractPage />
              </AppLayout>
            }
          />
          <Route
            path="/desktop/contracts"
            element={
              <AppLayout {...themeProps} device="desktop" role="employer">
                <DesktopEmployerContractsPage />
              </AppLayout>
            }
          />
          <Route
            path="/desktop/history"
            element={
              <AppLayout {...themeProps} device="desktop" role="employer">
                <DesktopTransactionHistoryPage />
              </AppLayout>
            }
          />
          <Route
            path="/desktop/payments/escrow"
            element={
              <AppLayout {...themeProps} device="desktop" role="employer">
                <DesktopEscrowPaymentsPage />
              </AppLayout>
            }
          />
          <Route
            path="/desktop/payments"
            element={
              <AppLayout {...themeProps} device="desktop" role="employer">
                <DesktopEmployerPaymentsPage />
              </AppLayout>
            }
          />
          <Route
            path="/desktop/profile"
            element={
              <AppLayout {...themeProps} device="desktop" role="employer">
                <ProfilePage {...themeProps} />
              </AppLayout>
            }
          />
          <Route
            path="/desktop/workers"
            element={
              <AppLayout {...themeProps} device="desktop" role="employer">
                <DesktopEmployerWorkersPage />
              </AppLayout>
            }
          />
          <Route
            path="/desktop/workers/:id"
            element={
              <AppLayout {...themeProps} device="desktop" role="employer">
                <DesktopEmployerWorkerDetailPage />
              </AppLayout>
            }
          />

          <Route
            path="/desktop/dashboard/worker"
            element={
              <AppLayout {...themeProps} device="desktop" role="worker">
                <DesktopWorkerDashboardPage />
              </AppLayout>
            }
          />
          <Route
            path="/desktop/worker/history"
            element={
              <AppLayout {...themeProps} device="desktop" role="worker">
                <DesktopWorkerTransactionHistoryPage />
              </AppLayout>
            }
          />
          <Route
            path="/desktop/worker/payments/escrow"
            element={
              <AppLayout {...themeProps} device="desktop" role="worker">
                <DesktopWorkerEscrowPaymentsPage />
              </AppLayout>
            }
          />
          <Route
            path="/desktop/withdraw"
            element={
              <AppLayout {...themeProps} device="desktop" role="worker">
                <DesktopWithdrawFundsPage />
              </AppLayout>
            }
          />

          <Route path="/desktop/contracts/:id" element={<DesktopContractDetailsPage {...themeProps} />} />

          <Route path="/m/auth" element={<MobileAuthenticationPage {...themeProps} />} />
          <Route path="/m/register" element={<MobileRegisterPage {...themeProps} />} />
          <Route path="/m/contracts/:id" element={<MobileContractDetailsPage {...themeProps} />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
