
type Status = "Delivered" | "Shipped" | "Processing" | "Cancelled";

 interface AdminStatusBadgeProps  {
   
    status: Status;
  };

  export interface Order{
    id: string;
    customer:string;
    product: string;
    amount: string | number;
    status: Status;
    date:string;
  }

const statusStyle: Record<Status, string> = {
    Delivered: "bg-[hsl(165_20%_38%/0.12)] text-[hsl(165_20%_28%)] dark:text-[hsl(165_20%_75%)]",
    Shipped: "bg-primary/10 text-primary",
    Processing: "bg-[hsl(350_30%_48%/0.12)] text-[hsl(350_30%_38%)] dark:text-[hsl(350_30%_75%)]",
    Cancelled: "bg-muted text-muted-foreground",
  };

export const AdminStatusBadge :React.FC<AdminStatusBadgeProps>=({status})=> {
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle[status]}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
        {status}
      </span>
    );
  }