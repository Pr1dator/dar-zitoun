import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { useLang } from '@/lib/i18n'

// Route level code splitting: the first paint only ships the shell.
const Home = lazy(() => import('@/pages/Home').then((module) => ({ default: module.Home })))
const Services = lazy(() => import('@/pages/Services').then((module) => ({ default: module.Services })))
const About = lazy(() => import('@/pages/About').then((module) => ({ default: module.About })))
const Gallery = lazy(() => import('@/pages/Gallery').then((module) => ({ default: module.Gallery })))
const Contact = lazy(() => import('@/pages/Contact').then((module) => ({ default: module.Contact })))
const NotFound = lazy(() => import('@/pages/NotFound').then((module) => ({ default: module.NotFound })))

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function PageFallback() {
  const { dict } = useLang()

  return (
    <div role="status" aria-live="polite" className="shell flex min-h-[50vh] items-center justify-center">
      <span className="text-sm text-muted">{dict.ui.loading}</span>
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="about" element={<About />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}
