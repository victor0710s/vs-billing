import React, { useMemo, useState } from "react";

const initialTransactions = [
  {
    id: 1,
    description: "Venda de serviço",
    category: "Receitas",
    type: "entrada",
    status: "Pago",
    date: "2026-08-12",
    amount: 2500.0,
  },
  {
    id: 2,
    description: "Compra de material",
    category: "Compras",
    type: "saída",
    status: "Pendente",
    date: "2026-08-10",
    amount: 780.5,
  },
  {
    id: 3,
    description: "Pagamento de aluguel",
    category: "Despesas",
    type: "saída",
    status: "Pago",
    date: "2026-08-08",
    amount: 1200.0,
  },
  {
    id: 4,
    description: "Recebimento de cliente",
    category: "Receitas",
    type: "entrada",
    status: "Pago",
    date: "2026-08-05",
    amount: 1800.0,
  },
  {
    id: 5,
    description: "Taxa bancária",
    category: "Financeiro",
    type: "saída",
    status: "Cancelado",
    date: "2026-08-03",
    amount: 95.2,
  },
  {
    id: 6,
    description: "Consultoria",
    category: "Receitas",
    type: "entrada",
    status: "Pendente",
    date: "2026-08-01",
    amount: 950.0,
  },
];

// const styles = {
//   page: {
//     padding: "24px",
//     background: "#f5f7fb",
//     minHeight: "100vh",
//     fontFamily: "Inter, Arial, sans-serif",
//     color: "#1f2937",
//   },
//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: "24px",
//     flexWrap: "wrap",
//     gap: "12px",
//   },
//   title: {
//     margin: 0,
//     fontSize: "28px",
//     fontWeight: 700,
//   },
//   button: {
//     background: "#2563eb",
//     color: "#fff",
//     border: "none",
//     borderRadius: "10px",
//     padding: "10px 16px",
//     fontWeight: 600,
//     cursor: "pointer",
//   },
//   cards: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
//     gap: "16px",
//     marginBottom: "24px",
//   },
//   card: {
//     background: "#fff",
//     borderRadius: "14px",
//     padding: "18px",
//     boxShadow: "0 4px 12px rgba(15, 23, 42, 0.06)",
//   },
//   cardLabel: {
//     fontSize: "12px",
//     color: "#6b7280",
//     marginBottom: "8px",
//     textTransform: "uppercase",
//     letterSpacing: "0.04em",
//   },
//   cardValue: {
//     fontSize: "24px",
//     fontWeight: 700,
//     margin: 0,
//   },
//   panel: {
//     background: "#fff",
//     borderRadius: "16px",
//     padding: "20px",
//     boxShadow: "0 4px 12px rgba(15, 23, 42, 0.06)",
//   },
//   toolbar: {
//     display: "flex",
//     flexWrap: "wrap",
//     gap: "16px",
//     alignItems: "center",
//     marginBottom: "20px",
//   },
//   search: {
//     flex: 1,
//     minWidth: "220px",
//     padding: "10px 12px",
//     borderRadius: "10px",
//     border: "1px solid #d1d5db",
//     fontSize: "14px",
//     outline: "none",
//   },
//   select: {
//     minWidth: "150px",
//     padding: "10px 12px",
//     borderRadius: "10px",
//     border: "1px solid #d1d5db",
//     background: "#fff",
//     fontSize: "14px",
//     outline: "none",
//   },
//   table: {
//     width: "100%",
//     borderCollapse: "collapse",
//     marginTop: "12px",
//   },
//   th: {
//     textAlign: "left",
//     padding: "12px 10px",
//     fontSize: "12px",
//     color: "#6b7280",
//     textTransform: "uppercase",
//     letterSpacing: "0.04em",
//     borderBottom: "1px solid #e5e7eb",
//   },
//   td: {
//     padding: "14px 10px",
//     borderBottom: "1px solid #f1f5f9",
//     fontSize: "14px",
//   },
//   badge: {
//     display: "inline-flex",
//     alignItems: "center",
//     justifyContent: "center",
//     borderRadius: "999px",
//     padding: "6px 10px",
//     fontSize: "12px",
//     fontWeight: 600,
//   },
//   amountPositive: {
//     fontWeight: 700,
//     color: "#16a34a",
//   },
//   amountNegative: {
//     fontWeight: 700,
//     color: "#dc2626",
//   },
//   empty: {
//     textAlign: "center",
//     color: "#6b7280",
//     padding: "24px 12px",
//   },
// };

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const statusColors = {
  Pago: { background: "#dcfce7", color: "#166534" },
  Pendente: { background: "#fef3c7", color: "#92400e" },
  Cancelado: { background: "#fee2e2", color: "#991b1b" },
};

export function Transactions() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("todos");
  const [typeFilter, setTypeFilter] = useState("todos");

  const filteredTransactions = useMemo(() => {
    return initialTransactions.filter((transaction) => {
      const matchesSearch = transaction.description
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "todos" || transaction.status === statusFilter;
      const matchesType =
        typeFilter === "todos" || transaction.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [search, statusFilter, typeFilter]);

  const totalEntries = initialTransactions
    .filter((item) => item.type === "entrada")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExit = initialTransactions
    .filter((item) => item.type === "saída")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalEntries - totalExit;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Transações</h1>
        <button style={styles.button}>Nova transação</button>
      </div>

      <div style={styles.cards}>
        <div style={styles.card}>
          <div style={styles.cardLabel}>Entradas</div>
          <p style={styles.cardValue}>{currencyFormatter.format(totalEntries)}</p>
        </div>
        <div style={styles.card}>
          <div style={styles.cardLabel}>Saídas</div>
          <p style={styles.cardValue}>{currencyFormatter.format(totalExit)}</p>
        </div>
        <div style={styles.card}>
          <div style={styles.cardLabel}>Saldo</div>
          <p
            style={{
              ...styles.cardValue,
              color: balance >= 0 ? "#16a34a" : "#dc2626",
            }}
          >
            {currencyFormatter.format(balance)}
          </p>
        </div>
      </div>

      <div style={styles.panel}>
        <div style={styles.toolbar}>
          <input
            type="text"
            placeholder="Buscar transação"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            style={styles.search}
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            style={styles.select}
          >
            <option value="todos">Todos os status</option>
            <option value="Pago">Pago</option>
            <option value="Pendente">Pendente</option>
            <option value="Cancelado">Cancelado</option>
          </select>

          <select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
            style={styles.select}
          >
            <option value="todos">Todos os tipos</option>
            <option value="entrada">Entrada</option>
            <option value="saída">Saída</option>
          </select>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Descrição</th>
              <th style={styles.th}>Categoria</th>
              <th style={styles.th}>Tipo</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Data</th>
              <th style={styles.th}>Valor</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td style={styles.td}>{transaction.description}</td>
                  <td style={styles.td}>{transaction.category}</td>
                  <td style={styles.td}>
                    {transaction.type === "entrada" ? "Entrada" : "Saída"}
                  </td>
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.badge,
                        ...statusColors[transaction.status],
                      }}
                    >
                      {transaction.status}
                    </span>
                  </td>
                  <td style={styles.td}>{transaction.date}</td>
                  <td style={styles.td}>
                    <span
                      style={
                        transaction.type === "entrada"
                          ? styles.amountPositive
                          : styles.amountNegative
                      }
                    >
                      {transaction.type === "entrada" ? "+" : "-"}
                      {currencyFormatter.format(transaction.amount)}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={styles.empty}>
                  Nenhuma transação encontrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
