import { createHashRouter, Navigate } from 'react-router'
import { HomePage } from '../features/home/HomePage'
import { DictionPage, EyePage, ReadingPage } from '../features/library/LibraryPages'
import { OwnTextPage } from '../features/library/OwnTextPage'
import { ProfilePage } from '../features/profile/ProfilePage'
import { ReviewPage } from '../features/review/ReviewPage'
import { DailyPage, ExercisePage, RoadPage } from '../features/session/SessionPages'
import { AppShell, Root } from './AppShell'
import { ErrorPage } from './ErrorPage'

export const router = createHashRouter([
  {
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <AppShell />,
        children: [
          { path: '/', element: <HomePage /> },
          { path: '/diksiyon', element: <DictionPage /> },
          { path: '/goz', element: <EyePage /> },
          { path: '/okuma', element: <ReadingPage /> },
          { path: '/tekrar', element: <ReviewPage /> },
          { path: '/profil', element: <ProfilePage /> },
        ],
      },
      { path: '/bugun', element: <DailyPage /> },
      { path: '/yol', element: <RoadPage /> },
      { path: '/calis/:kind', element: <ExercisePage /> },
      { path: '/metnim', element: <OwnTextPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
