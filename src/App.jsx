import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LeadListPage from './pages/LeadListPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LeadListPage />} />
        <Route path="/leads" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
