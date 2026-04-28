import { useState, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

// استيراد المكونات الأساسية
import { AppLayout } from './components/layout/AppLayout'

// استيراد الصفحات
import { DesktopAuthenticationPage } from './pages/desktop/AuthenticationPage'
import { DesktopRegisterPage } from './pages/desktop/RegisterPage'
import { DesktopContractDetailsPage } from './pages/desktop/ContractDetailsPage'
import { DesktopCreateContractPage } from './pages/desktop/CreateContractPage'
import { DesktopEmployerDashboardPage } from './pages/desktop/EmployerDashboardPage'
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
import { MobileAuthenticationPage } from './pages/mobile/AuthenticationPage'
import { MobileRegisterPage } from './pages/mobile/RegisterPage'
import { MobileContractDetailsPage } from './pages/mobile/ContractDetailsPage' // تأكدي من استيرادها
import { PublicLandingPage } from './pages/PublicLandingPage'
import ProfilePage from './pages/ProfilePage'

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) return savedTheme === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = window.document.documentElement
    if (isDarkMode) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDarkMode])

  const toggleDarkMode = () => setIsDarkMode(prev => !prev)
  const themeProps = { isDarkMode, toggleDarkMode };

  return (
    <BrowserRouter>
      {/* تأكدي أن الـ div الرئيسي يغطي كامل الشاشة */}
      <div className="min-h-screen bg-slate-50 dark:bg-[#0B0E14] text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <Routes>
          <Route path="/" element={<PublicLandingPage {...themeProps} />} />
          <Route path="/profile" element={<ProfilePage {...themeProps} />} />
          
          {/* Auth */}
          <Route path="/desktop/auth" element={<DesktopAuthenticationPage {...themeProps} />} />
          <Route path="/desktop/register" element={<DesktopRegisterPage {...themeProps} />} />
          
          {/* Employer Routes */}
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
                {/* تمرير themeProps هنا للمكون الداخلي أيضاً */}
                <DesktopCreateContractPage {...themeProps} />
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
                <DesktopEscrowPaymentsPage isDarkMode={isDarkMode} />
              </AppLayout>
            } 
          />

          {/* Worker Routes */}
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
                <DesktopWorkerEscrowPaymentsPage isDarkMode={isDarkMode} />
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

          {/* Contract Details - ممرر لها themeProps مباشرة لأنها تستخدم PlaceholderScreen داخلياً */}
          <Route 
            path="/desktop/contracts/:id" 
            element={<DesktopContractDetailsPage {...themeProps} />} 
          />

          {/* Mobile Routes */}
          <Route path="/m/auth" element={<MobileAuthenticationPage {...themeProps} />} />
          <Route path="/m/register" element={<MobileRegisterPage {...themeProps} />} />
          <Route path="/m/contracts/:id" element={<MobileContractDetailsPage {...themeProps} />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}