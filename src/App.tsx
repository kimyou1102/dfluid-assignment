import { BrowserRouter, Route, Routes } from 'react-router'
import { NotificationToaster } from './components/NotificationToaster/NotificationToaster'
import { HomePage } from './pages/home/HomePage'

export function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
      <NotificationToaster />
    </>
  )
}
