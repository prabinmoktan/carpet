import { TrendingDown, TrendingUp } from 'lucide-react'
import React from 'react'



interface AdminDisplayCard{
    label: string;
    value: number | string;
    delta: string;
    positive: boolean;
    icon: React.ElementType
}

const AdminKpiCard:React.FC<AdminDisplayCard> = ({ label, value, delta, positive, icon: Icon }) => {
  return (
    <>
    
    <div className=" bg-card dash-card p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <span className="text-xs font-medium uppercase tracking-wide dash-muted">{label}</span>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#F1EDE6" }}>
          <Icon size={16} color="#8C4A2F" />
        </div>
      </div>
      <div className="text-2xl font-semibold dash-ink" style={{ fontFamily: "Fraunces, serif" }}>{value}</div>
      <div className="flex items-center gap-1 text-xs font-medium" style={{ color: positive ? "#4C6641" : "#A5462A" }}>
        {positive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
        {delta}
        <span className="dash-muted font-normal ml-1">vs last month</span>
      </div>
    </div>
  
    </>
  )
}

export default AdminKpiCard