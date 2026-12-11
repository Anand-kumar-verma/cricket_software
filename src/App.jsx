import { Routes, Route, Outlet, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Home from './pages/Home'
import MatchPage from './pages/MatchPage'
import CasinoList from './pages/CasinoList'
import AccountStatement from './pages/AccountStatement'
import CurrentBet from './pages/CurrentBet'
import CasinoResults from './pages/CasinoResults'
import ButtonValues from './pages/ButtonValues'
import Login from './pages/Login'
import DocPage from './pages/DocPage'

function Layout() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return (
    <div className="app">
      <Header />
      <div className="main-wrap">
        <Sidebar />
        <main className="center"><Outlet /></main>
      </div>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/terms" element={<DocPage doc="terms" />} />
        <Route path="/responsible-gaming" element={<DocPage doc="responsible" />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/sport/:sport" element={<Home />} />
          <Route path="/match/:id" element={<MatchPage />} />
          <Route path="/casino/:cat" element={<CasinoList />} />
          <Route path="/account-statement" element={<AccountStatement />} />
          <Route path="/current-bet" element={<CurrentBet />} />
          <Route path="/casino-results" element={<CasinoResults />} />
          <Route path="/button-values" element={<ButtonValues />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}
