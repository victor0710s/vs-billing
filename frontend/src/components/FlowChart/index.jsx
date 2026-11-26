import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function FlowChart({ data }) {
  return (
    <div className="w-full h-[350px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>

          <defs>
            <linearGradient id="receitas" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#299c68" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#299c68" stopOpacity={0} />
            </linearGradient>

            <linearGradient id="despesas" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#164e77" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#164e77" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
          />

          <XAxis
            dataKey="mes"
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
          />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="receitas"
            stroke="#299c68"
            fill="url(#receitas)"
            strokeWidth={2}
          />

          <Area
            type="monotone"
            dataKey="despesas"
            stroke="#164e77"
            fill="url(#despesas)"
            strokeWidth={2}
          />

        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}