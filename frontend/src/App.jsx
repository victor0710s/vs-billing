import { Routes, Route } from 'react-router-dom';
import { AuthLayout } from './layout/AuthLayout.jsx';
import { AppLayout } from './layout/AppLayout.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { SignUp } from './pages/SignUp';
import { ForgotPass } from './pages/ForgotPass';
import { Dashboard } from './pages/GeneralDashboard';
import { Transactions } from './components/Main/Transactions';

export default function App() {
  return (
    <>
      <Routes>
        {/* Pública */}
        <Route path="/" element={<Home />} />

        {/* Auth */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/sign-in" element={<SignUp />} />
          <Route path="/forgot-pass" element={<ForgotPass />} />
        </Route>

        {/* Protegida */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          {/* futuras telas */}
          <Route path="/transactions" element={<Transactions />} />
          {/* <Route path="/cards" element={<Cards />} /> */}
        </Route>
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />

    </>
  );
}