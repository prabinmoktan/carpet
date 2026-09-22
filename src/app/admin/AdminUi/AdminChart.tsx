import React from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type revenueDataProps = {
  
    month: string;
    revenue: number;
    orders: number;

}

interface AdminChartProps{
    data: revenueDataProps[];
}

const AdminChart: React.FC<AdminChartProps> = ({data}) => {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data}>
        <CartesianGrid stroke="#EFE6D6" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 11, fill: "#8A7E6E" }}
          axisLine={{ stroke: "#E7DEC9" }}
          tickLine={false}
        />
        <YAxis yAxisId="left" hide />
        <YAxis yAxisId="right" orientation="right" hide />
        <Tooltip
          contentStyle={{
            background: "#FFFDF8",
            border: "1px solid #E7DEC9",
            borderRadius: 8,
            fontSize: 12,
          }}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="revenue"
          name="Revenue (Rs)"
          stroke="#B5542E"
          strokeWidth={2.5}
          dot={false}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="orders"
          name="Orders"
          stroke="#6B7F5B"
          strokeWidth={2.5}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default AdminChart;
