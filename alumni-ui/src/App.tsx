import { Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import Home from './pages/Home'
import Login from './pages/auth/Login'
import VerifyOtp from './pages/auth/VerifyOtp'
import JobsList from './pages/jobs/JobsList'
import { useAuth } from './hooks/useAuth'
import type { JSX } from 'react/jsx-runtime'
import JobDetails from './components/domain/JobDetails'
import Profile from './pages/alumini/Profile'
import Skills from './pages/alumini/Skills'


const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
const { user } = useAuth()
if (!user) return <Navigate to="/login" replace />
return children
}


export default function App() {
return (
<AppShell>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/jobs" element={<JobsList />} />
<Route path="/jobs/:id" element={<JobDetails />} />
<Route path="/login" element={<Login />} />
<Route path="/verify-otp" element={<VerifyOtp />} />
<Route path="/alumni/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
<Route path="/alumni/skills" element={<ProtectedRoute><Skills /></ProtectedRoute>} />
<Route path="/alumni/dashboard" element={<ProtectedRoute><div>Alumni Dashboard — work in progress</div></ProtectedRoute>} />
</Routes>
</AppShell>
)
}