import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import CookFlow from './pages/CookFlow'
import OrderFlow from './pages/OrderFlow'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/cook" element={<CookFlow />} />
      <Route path="/order" element={<OrderFlow />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
