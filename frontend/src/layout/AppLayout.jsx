import { Navigate } from 'react-router-dom';
import { SideBar } from '../components/SideBar';
import { Outlet } from 'react-router';
import { toast } from "react-toastify";

export function AppLayout() {
  const authenticated = localStorage.getItem('token') !== null;

  if (!authenticated) {
    return <Navigate to="/login" replace />;
    toast.error("Usuário não autenticado. Por favor, faça login.");
  }

  return (
    <div className="flex h-screen bg-stone-200">
      <SideBar />

      <main className="flex-1 h-screen">
        <Outlet />
      </main>
    </div>
  )
}