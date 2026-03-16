import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import AdminDashboard from './pages/AdminDashboard';
import UserCapture from './pages/UserCapture';

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<UserCapture />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
