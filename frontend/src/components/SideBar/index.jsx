import logo from '../../assets/images/logo.png';
import { Link } from 'react-router-dom';

export function SideBar() {
  function hoverEffects() {

  }

  return (
    <div className="w-60 flex flex-col gap-4 px-3">
      <div className="flex justify-center mt-2.5">
        <img src={logo} alt="Logo" className="w-17 h-16 " />
      </div>
      <ul className="flex flex-col gap-2 font-bold mt-2 [font-style:oblique]">
        <Link to="/dashboard" className="p-2 rounded-md bg-gray-300 hover:text-white hover:bg-gray-700 transition duration-300">Dashboard</Link>
        <Link to="/transactions" className="p-2 rounded-md bg-gray-300 hover:text-white hover:bg-gray-500 transition duration-300">Transações</Link>
        <Link to="/reports" className="p-2 rounded-md bg-gray-300 hover:text-white hover:bg-gray-500 transition duration-300">Relatórios</Link>
        <Link to="/settings" className="p-2 rounded-md bg-gray-300 hover:text-white hover:bg-gray-500 transition duration-300">Configurações</Link>
      </ul>
    </div>
  )
}