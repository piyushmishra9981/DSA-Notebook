import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ProgressProvider } from './context/ProgressContext.jsx'
import AppShell from './components/layout/AppShell.jsx'
import ErrorBoundary from './components/ui/ErrorBoundary.jsx'

// Route-level code splitting for fast initial load
const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'))
const RoadmapPage = lazy(() => import('./pages/RoadmapPage.jsx'))
const QuestionsPage = lazy(() => import('./pages/QuestionsPage.jsx'))
const PracticePage = lazy(() => import('./pages/PracticePage.jsx'))
const RevisionPage = lazy(() => import('./pages/RevisionPage.jsx'))
const McqTestsPage = lazy(() => import('./pages/McqTestsPage.jsx'))
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage.jsx'))
const SettingsPage = lazy(() => import('./pages/SettingsPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))

function RouteLoader() {
  return (
    <div
      className="min-h-[50dvh] flex flex-col items-center justify-center gap-3 text-slate-400"
      role="status"
      aria-live="polite"
    >
      <div className="size-8 rounded-full border-2 border-slate-700 border-t-blue-400 animate-spin" />
      <p className="text-xs font-medium tracking-wide">Loading workspace...</p>
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <ProgressProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppShell />}>
              <Route
                index
                element={
                  <Suspense fallback={<RouteLoader />}>
                    <DashboardPage />
                  </Suspense>
                }
              />
              <Route
                path="/roadmap"
                element={
                  <Suspense fallback={<RouteLoader />}>
                    <RoadmapPage />
                  </Suspense>
                }
              />
              <Route
                path="/questions"
                element={
                  <Suspense fallback={<RouteLoader />}>
                    <QuestionsPage />
                  </Suspense>
                }
              />
              <Route
                path="/practice"
                element={
                  <Suspense fallback={<RouteLoader />}>
                    <PracticePage />
                  </Suspense>
                }
              />
              <Route
                path="/practice/:questionId"
                element={
                  <Suspense fallback={<RouteLoader />}>
                    <PracticePage />
                  </Suspense>
                }
              />
              <Route
                path="/revision"
                element={
                  <Suspense fallback={<RouteLoader />}>
                    <RevisionPage />
                  </Suspense>
                }
              />
              <Route
                path="/mcq"
                element={
                  <Suspense fallback={<RouteLoader />}>
                    <McqTestsPage />
                  </Suspense>
                }
              />
              <Route
                path="/analytics"
                element={
                  <Suspense fallback={<RouteLoader />}>
                    <AnalyticsPage />
                  </Suspense>
                }
              />
              <Route
                path="/settings"
                element={
                  <Suspense fallback={<RouteLoader />}>
                    <SettingsPage />
                  </Suspense>
                }
              />
              <Route
                path="*"
                element={
                  <Suspense fallback={<RouteLoader />}>
                    <NotFoundPage />
                  </Suspense>
                }
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </ProgressProvider>
    </ErrorBoundary>
  )
}
