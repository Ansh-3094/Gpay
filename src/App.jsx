import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import BottomNavigation from './components/BottomNavigation'
import Toast from './components/Toast'
import Home from './pages/Home'
import SendMoney from './pages/SendMoney'
import PaymentAmount from './pages/PaymentAmount'
import PaymentConfirm from './pages/PaymentConfirm'
import PaymentPin from './pages/PaymentPin'
import PaymentError from './pages/PaymentError'
import ScanQR from './pages/ScanQR'
import Money from './pages/Money'
import TransactionHistory from './pages/TransactionHistory'
import Profile from './pages/Profile'
import BankAccounts from './pages/BankAccounts'
import Recharge from './pages/Recharge'
import Bills from './pages/Bills'
import Rewards from './pages/Rewards'
import Offers from './pages/Offers'
import Settings from './pages/Settings'
import Help from './pages/Help'
import Notifications from './pages/Notifications'
import ContactPayment from './pages/ContactPayment'

function AppRoutes() {
  const location = useLocation()
  const hideNavigation = ['/scan', '/contact', '/payment/amount', '/payment/confirm', '/payment/pin', '/payment/error'].includes(location.pathname)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <div className="app-shell">
      <main className="app-main">
        <div
          className={`page-transition${location.pathname === '/contact' ? ' page-transition-contact' : ''}`}
          key={location.pathname}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/pay" element={<SendMoney />} />
            <Route path="/contact" element={<ContactPayment />} />
            <Route path="/payment/amount" element={<PaymentAmount />} />
            <Route path="/payment/confirm" element={<PaymentConfirm />} />
            <Route path="/payment/pin" element={<PaymentPin />} />
            <Route path="/payment/error" element={<PaymentError />} />
            <Route path="/scan" element={<ScanQR />} />
            <Route path="/money" element={<Money />} />
            <Route path="/history" element={<TransactionHistory />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/accounts" element={<BankAccounts />} />
            <Route path="/recharge" element={<Recharge />} />
            <Route path="/bills" element={<Bills />} />
            <Route path="/rewards" element={<Rewards />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/help" element={<Help />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
      {!hideNavigation && <BottomNavigation />}
      <Toast />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  )
}
