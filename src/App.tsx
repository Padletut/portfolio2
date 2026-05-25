import { Navigate, Route, Routes } from 'react-router-dom'
import ContactPage from './pages/ContactPage.tsx'
import PortfolioPage from './pages/PortfolioPage.tsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App