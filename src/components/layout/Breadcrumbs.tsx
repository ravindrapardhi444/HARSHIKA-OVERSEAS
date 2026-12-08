import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="py-2.5 px-4 sm:px-6 lg:px-8 bg-[#f3ede1]/70 border-b border-[#e2dbc9] text-xs">
      <div className="max-w-7xl mx-auto flex items-center space-x-2 text-[#6c7d62] overflow-x-auto whitespace-nowrap">
        <Link href="/" className="hover:text-[#141e0c] flex items-center gap-1 transition-colors">
          <Home className="w-3.5 h-3.5 text-[#a67c1c]" />
          <span>Home</span>
        </Link>
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center space-x-2">
            <ChevronRight className="w-3 h-3 text-[#a67c1c]/60 shrink-0" />
            {item.href ? (
              <Link href={item.href} className="hover:text-[#141e0c] transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-[#141e0c] font-semibold">{item.label}</span>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
