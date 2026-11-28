import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { AuthProvider } from './lib/auth'
import { LearningProvider } from './lib/learning'
import { Layout } from './components/Layout'
import { Guard } from './components/Guard'
import Landing from './pages/Landing'
const Courses = lazy(() => import('./pages/Courses'))
const CourseDetail = lazy(() => import('./pages/CourseDetail'))
const Auth = lazy(() => import('./pages/Auth'))
const Learn = lazy(() => import('./pages/Learn'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Profile = lazy(() => import('./pages/Profile'))
const CertificateList = lazy(() => Certs2('list'))
const CertificateView = lazy(() => Certs2('view'))
const Certs2 = (k: 'list' | 'view') => import('./pages/Certificates').then((m) => ({ default: k === 'list' ? m.CertificateList : m.CertificateView }))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL === "/" ? undefined : import.meta.env.BASE_URL.slice(0, -1)}>
        <AuthProvider>
          <LearningProvider>
            <Suspense fallback={<div className="grid min-h-screen place-items-center"><div className="h-10 w-10 animate-spin rounded-full border-4 border-violet/20 border-t-violet" role="status" aria-label="Loading" /></div>}>
            <Routes>
              <Route path="/signin" element={<Auth mode="signin" />} />
              <Route path="/signup" element={<Auth mode="signup" />} />
              <Route element={<Layout />}>
                <Route index element={<Landing />} />
                <Route path="courses" element={<Courses />} />
                <Route path="courses/:slug" element={<CourseDetail />} />
                <Route path="learn/:slug/:item" element={<Guard><Learn /></Guard>} />
                <Route path="dashboard" element={<Guard><Dashboard /></Guard>} />
                <Route path="certificates" element={<Guard><CertificateList /></Guard>} />
                <Route path="certificates/:slug" element={<Guard><CertificateView /></Guard>} />
                <Route path="profile" element={<Guard><Profile /></Guard>} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
            </Suspense>
          </LearningProvider>
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
