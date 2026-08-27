import { SearchBox } from "../SearchBox";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHandPeace,
  faMagnifyingGlass
} from "@fortawesome/free-solid-svg-icons";

export function DashboardHeader() {
  return (
    <div className="border flex justify-between p-8">
      <div>
        <h1 className="text-2xl font-bold">
          Olá, João!<FontAwesomeIcon icon={faHandPeace} className="text-yellow-500" />
        </h1>
        <p class>Acompanhe seu resumo financeiro.</p>
      </div>
      <div>
        <SearchBox />
      </div>
    </div>
  )
}