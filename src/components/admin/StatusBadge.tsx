export function StatusBadge({ status }: { status: string }) {
  let style = "bg-slate-100 text-slate-800 border-slate-200";

  switch (status) {
    case "New":
      style = "bg-blue-50 text-blue-700 border-blue-200";
      break;
    case "Under Review":
      style = "bg-amber-50 text-amber-700 border-amber-200";
      break;
    case "Quote Sent":
      style = "bg-purple-50 text-purple-700 border-purple-200";
      break;
    case "Negotiation":
      style = "bg-orange-50 text-orange-700 border-orange-200";
      break;
    case "Confirmed":
    case "Delivered":
    case "Active":
    case "Full Paid":
    case "LC Opened":
      style = "bg-emerald-50 text-emerald-700 border-emerald-200";
      break;
    case "Cancelled":
    case "Blacklisted":
      style = "bg-rose-50 text-rose-700 border-rose-200";
      break;
    case "On Vessel":
    case "Container Loaded":
    case "Customs Cleared":
      style = "bg-cyan-50 text-cyan-700 border-cyan-200";
      break;
    case "High":
      style = "bg-red-50 text-red-700 border-red-200 font-bold";
      break;
    case "Medium":
      style = "bg-amber-50 text-amber-700 border-amber-200";
      break;
    case "Low":
      style = "bg-slate-100 text-slate-600 border-slate-200";
      break;
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${style}`}
    >
      {status}
    </span>
  );
}
