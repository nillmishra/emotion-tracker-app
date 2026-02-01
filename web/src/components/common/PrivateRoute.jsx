// components/common/PrivateRoute.jsx (if you use it)
import { Navigate, Outlet } from 'react-router-dom';

export default function PrivateRoute() {
  const token = localStorage.getItem('token');
  // Optionally also check user context if you want
  return token ? <Outlet /> : <Navigate to="/login" replace />;
}