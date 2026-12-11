import React from 'react'

interface AdminBageTypes{
    title: string;
    status?: "active" | "scheduled" | "default" | "low";
}

const AdminBadge:React.FC<AdminBageTypes> = ({title,status="default"}) => {
    const styles = {
        active: "bg-green-100 text-green-700",
        // inactive: "bg-gray-100 text-gray-500"
        scheduled: "bg-amber-100 text-amber-700",
        default: "bg-gray-100 text-gray-700",
        low: "bg-red-300 text-gray-900 text-xs"
      };
    
      const dotStyles = {
        active: "bg-green-500",
        // inactive: "bg-gray-400",
        scheduled: "bg-amber-500",
        default: "bg-gray-400",
        low: "bg-red-700 "
      };
  return (
    <>
    <span
      className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}
    >
      <span className={`h-2 w-2 rounded-full ${dotStyles[status]}`} />
      {title}
    </span>
    </>
  )
}

export default AdminBadge