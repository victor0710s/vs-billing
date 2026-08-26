import logo from '../../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHouse,
  faMoneyBill,
  faChartLine,
  faGear,
  faUsers,
  faSignOutAlt,
} from "@fortawesome/free-solid-svg-icons";

export function SideBar() {
  const sidebarLinks = `
  p-2
  rounded-md 
  bg-gray-300 
  hover:text-white 
  hover:bg-gray-500 
  transition 
  duration-300`;

  function handleLogout() {

  }

  return (
    <div className="w-60 flex flex-col gap-4 px-3 bg-linear-to-br from-gray-800 to-gray-200">
      <div className="flex justify-center mt-2.5">
        <img src={logo} alt="Logo" className="w-17 h-16 " />
      </div>
      <ul className="flex flex-col gap-2 font-bold mt-2 [font-style:oblique]">
        <Link to="/dashboard" className={sidebarLinks}>
          <FontAwesomeIcon icon={faHouse} className="mr-2" />
          Dashboard
        </Link>
        <Link to="/transactions" className={sidebarLinks}>
          <FontAwesomeIcon icon={faMoneyBill} className="mr-2" />
          Transações
        </Link>
        <Link to="/reports" className={sidebarLinks}>
          <FontAwesomeIcon icon={faChartLine} className="mr-2" />
          Relatórios
        </Link>
        <Link to="/settings" className={sidebarLinks}>
          <FontAwesomeIcon icon={faGear} className="mr-2" />
          Configurações
        </Link>
      </ul>
      <div className="bottom-3 absolute left-4">
        <button onClick={handleLogout} className="cursor-pointer">
          <FontAwesomeIcon icon={faSignOutAlt} className="text-xl" />
        </button>
      </div>
    </div>
  )
}