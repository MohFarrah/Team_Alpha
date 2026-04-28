import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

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
import { PublicLandingPage } from './pages/PublicLandingPage'
import { MobileContractDetailsPage } from './pages/mobile/ContractDetailsPage'
import { MobileCreateContractPage } from './pages/mobile/CreateContractPage'
import { MobileEmployerDashboardPage } from './pages/mobile/EmployerDashboardPage'
import { MobileEscrowPaymentsPage } from './pages/mobile/EscrowPaymentsPage'
import { MobileTransactionHistoryPage } from './pages/mobile/TransactionHistoryPage'
import { MobileWithdrawFundsPage } from './pages/mobile/WithdrawFundsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLandingPage />} />

        <Route path="/desktop/landing" element={<Navigate to="/" replace />} />
        <Route path="/desktop/auth" element={<DesktopAuthenticationPage />} />
        <Route path="/desktop/register" element={<DesktopRegisterPage />} />
        <Route path="/desktop/history" element={<DesktopTransactionHistoryPage />} />
        <Route path="/desktop/worker/history" element={<DesktopWorkerTransactionHistoryPage />} />
        <Route path="/desktop/withdraw" element={<DesktopWithdrawFundsPage />} />
        <Route path="/desktop/payments/escrow" element={<DesktopEscrowPaymentsPage />} />
        <Route
          path="/desktop/worker/payments/escrow"
          element={<DesktopWorkerEscrowPaymentsPage />}
        />
        <Route path="/desktop/contracts/details" element={<DesktopContractDetailsPage />} />
        <Route path="/desktop/contracts/create" element={<DesktopCreateContractPage />} />
        <Route
          path="/desktop/dashboard/employer"
          element={<DesktopEmployerDashboardPage />}
        />
        <Route path="/desktop/dashboard/worker" element={<DesktopWorkerDashboardPage />} />

        <Route path="/m/landing" element={<Navigate to="/" replace />} />
        <Route path="/m/auth" element={<MobileAuthenticationPage />} />
        <Route path="/m/register" element={<MobileRegisterPage />} />
        <Route path="/m/history" element={<MobileTransactionHistoryPage />} />
        <Route path="/m/withdraw" element={<MobileWithdrawFundsPage />} />
        <Route path="/m/payments/escrow" element={<MobileEscrowPaymentsPage />} />
        <Route path="/m/contracts/details" element={<MobileContractDetailsPage />} />
        <Route path="/m/contracts/create" element={<MobileCreateContractPage />} />
        <Route path="/m/dashboard/employer" element={<MobileEmployerDashboardPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
