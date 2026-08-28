import { SearchBox } from "../../components/SearchBox";
import { SummaryCards } from "../../components/AppCards/SummaryCards";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHandPeace } from "@fortawesome/free-solid-svg-icons";

export function Dashboard() {
  return (
    <div className="px-15">
      <div className="flex justify-between mt-8">
        <div>
          <h1 className="text-2xl font-bold">
            Olá, João! <FontAwesomeIcon icon={faHandPeace} className="text-yellow-500" />
          </h1>
          <p className="text-gray-600">Acompanhe seu resumo financeiro.</p>
        </div>
        <div className="flex items-center gap-4">
          <SearchBox />
        </div>
      </div>
      <div className="mt-8">
        <SummaryCards />
      </div>
    </div>
  )
}