import { SearchBox } from "../../components/SearchBox";
import { FlowChart } from "../../components/FlowChart";
import { SummaryCards } from "../../components/AppCards/SummaryCards";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHandPeace } from "@fortawesome/free-solid-svg-icons";

export function Dashboard() {
  const monthlyData = [
    { mes: "Jan", receitas: 8500, despesas: 4200 },
    { mes: "Fev", receitas: 8500, despesas: 5000 },
    { mes: "Mar", receitas: 9200, despesas: 4800 },
    { mes: "Abr", receitas: 8500, despesas: 4000 },
    { mes: "Mai", receitas: 10200, despesas: 5400 },
    { mes: "Jun", receitas: 8500, despesas: 4100 },
  ];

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
      <div className="border mt-15 flex">
        <div className="border border-green-500 flex-2">
          <FlowChart data={monthlyData} />
        </div>
        <div className="border border-red-500 flex-1">
          <div>
            <h3>
              Ações Rápidas
            </h3>
            <div>
              <button>Ação 1</button>
              <button>Ação 2</button>
              <button>Ação 3</button>
              <button>Ação 4</button>
            </div>
          </div>
          <div>
            <h3>
              Resumo Mensal
            </h3>
            <div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}