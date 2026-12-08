"use client";

import {
  TrendingUp,
  Inbox,
  ShoppingBag,
  Users,
  DollarSign,
  Package,
} from "lucide-react";

export function AnalyticsSummaryCards({
  inquiriesCount = 0,
  ordersCount = 0,
  buyersCount = 0,
  totalVolumeMT = 0,
  totalRevenueUSD = 0,
}: {
  inquiriesCount?: number;
  ordersCount?: number;
  buyersCount?: number;
  totalVolumeMT?: number;
  totalRevenueUSD?: number;
}) {
  const cards = [
    {
      title: "Active Inquiries",
      value: inquiriesCount,
      sub: "Total received quotes",
      icon: Inbox,
      iconBg: "bg-[#1d2e11] text-[#cda110]",
    },
    {
      title: "Export Shipments",
      value: ordersCount,
      sub: "Active FCL consignments",
      icon: ShoppingBag,
      iconBg: "bg-[#2c3f16] text-[#fcf5e5]",
    },
    {
      title: "Buyer Directory",
      value: buyersCount,
      sub: "Verified global importers",
      icon: Users,
      iconBg: "bg-[#b07a16] text-[#fcf5e5]",
    },
    {
      title: "Total Volume",
      value: `${totalVolumeMT} MT`,
      sub: "Export containerized load",
      icon: Package,
      iconBg: "bg-[#141e0c] text-[#cda110]",
    },
    {
      title: "Order Book Value",
      value: `$${totalRevenueUSD.toLocaleString()}`,
      sub: "Confirmed FOB/CIF value",
      icon: DollarSign,
      iconBg: "bg-[#cda110] text-[#141e0c]",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div
            key={i}
            className="bg-[#fcf5e5] p-5 rounded-2xl border border-[#e2dbc9] shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-[#a67c1c] uppercase tracking-wider">
                {c.title}
              </span>
              <div className={`p-2.5 rounded-xl shadow-sm ${c.iconBg}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="font-serif-display text-2xl font-bold text-[#1d2e11]">
                {c.value}
              </div>
              <div className="text-[11px] text-[#48624a] mt-0.5">
                {c.sub}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
