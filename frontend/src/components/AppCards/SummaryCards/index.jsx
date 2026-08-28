import { GenericCard } from "../GenericCard"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faWallet,
  faArrowTrendUp,
  faArrowTrendDown,
  faPiggyBank
} from "@fortawesome/free-solid-svg-icons"

export function SummaryCards() {
  return (
    <div className="flex py-5 gap-5">
      <GenericCard
        props={{
          title: "Saldo Total",
          value: "R$ 5.000,00",
          resume: "10% vs mês anterior",
          icon: <FontAwesomeIcon icon={faWallet} />
        }}
      />
      <GenericCard
        props={{
          title: "Receitas",
          value: "R$ 10.000,00",
          resume: "15% vs mês anterior",
          icon: <FontAwesomeIcon icon={faArrowTrendUp} />
        }}
      />
      <GenericCard
        props={{
          title: "Despesas",
          value: "R$ 5.000,00",
          resume: "10% vs mês anterior",
          icon: <FontAwesomeIcon icon={faArrowTrendDown} />
        }}
      />
      <GenericCard
        props={{
          title: "Economias",
          value: "R$ 2.000,00",
          resume: "15% vs mês anterior",
          icon: <FontAwesomeIcon icon={faPiggyBank} />
        }}
      />
    </div>
  )
}