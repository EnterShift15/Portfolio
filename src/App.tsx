import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Admin from './admin/Admin'
import Lab from './lab/Lab'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Lab />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Lab />} />
      </Routes>
    </BrowserRouter>
  )
}
