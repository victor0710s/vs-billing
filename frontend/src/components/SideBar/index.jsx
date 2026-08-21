import { Link } from 'react-router-dom';

export function SideBar() {
  return (
    <div className="w-60 flex flex-col gap-4">
      <ul className="flex flex-col gap-2 font-bold ml-4 mt-4 [font-style:oblique]">
        <li className="hover:bg-gray-300"><Link to="/dashboard">Resumo Financeiro</Link></li>
        <li className="hover:bg-gray-300"><Link to="/transactions">Transações</Link></li>
        <li className="hover:bg-gray-300"><Link to="/reports">Relatórios</Link></li>
        <li className="hover:bg-gray-300"><Link to="/settings">Configurações</Link></li>
      </ul>
    </div>
  )
}