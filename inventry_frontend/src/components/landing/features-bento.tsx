"use client";

import {
  AlertTriangleIcon,
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  PackageSearchIcon,
  RefreshCwIcon,
  TrendingUpIcon,
  TruckIcon,
  UsersIcon,
} from "lucide-react";

const SAMPLE_SKUS = [
  {
    sku: "INV-1042",
    name: "Wireless Barcode Scanner",
    category: "Hardware",
    stock: 64,
    status: "Healthy",
  },
  {
    sku: "INV-2088",
    name: "Thermal Shipping Roll (500)",
    category: "Packaging",
    stock: 8,
    status: "Low Stock",
  },
  {
    sku: "INV-3310",
    name: "Heavy-Duty Pallet Wrap",
    category: "Supplies",
    stock: 192,
    status: "Healthy",
  },
];

const SECONDARY_CAPABILITIES = [
  {
    id: "low-stock",
    title: "Low-Stock Alert Monitoring",
    description:
      "Products falling to or below their reorder level are highlighted right away across your dashboard and analytics.",
    icon: AlertTriangleIcon,
  },
  {
    id: "turnover",
    title: "Stock Turnover Analytics",
    description:
      "Compare outbound sales velocity against stock on hand to spot fast movers and clear stagnant inventory.",
    icon: TrendingUpIcon,
  },
  {
    id: "suppliers",
    title: "Supplier Directory",
    description:
      "Keep vendor emails, phone numbers, and linked products organized in one place for faster restock outreach.",
    icon: TruckIcon,
  },
  {
    id: "users",
    title: "Team Roles & Access",
    description:
      "Invite staff into your private company workspace with Admin and Staff roles and first-login password setup.",
    icon: UsersIcon,
  },
];

export function FeaturesBento() {
  return (
    <section
      id="features"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#EDE1E4]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="max-w-2xl mb-12 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#1B2021] leading-[1.08]">
            Everything built into your dashboard from day one
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4B505E] leading-relaxed">
            Organize SKUs, record daily arrivals and dispatches, manage
            suppliers, and monitor stock velocity without switching tools.
          </p>
        </div>

        {/* Top Asymmetric Feature Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* Primary Wide Panel: Catalog & SKU Management */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl border border-[#EDE1E4] bg-[#FAF3F5] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="size-11 rounded-xl bg-white border border-[#EDE1E4] flex items-center justify-center text-[#89023E]">
                <PackageSearchIcon className="size-5" />
              </div>
              <h3 className="mt-4 font-heading text-xl sm:text-2xl font-bold text-[#1B2021]">
                Product & SKU Catalog Control
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#4B505E] leading-relaxed max-w-xl">
                Track every item with unique SKUs, categories, linked suppliers,
                unit prices, and custom reorder levels tailored to your store or
                warehouse.
              </p>
            </div>

            {/* Crisp Mini Catalog Table Preview */}
            <div className="rounded-xl border border-[#EDE1E4] bg-white overflow-hidden">
              <div className="grid grid-cols-12 gap-2 px-4 py-2.5 bg-[#FDF9FA] border-b border-[#EDE1E4] text-[11px] font-semibold uppercase tracking-wider text-[#686D7A]">
                <span className="col-span-6 sm:col-span-5">Product</span>
                <span className="hidden sm:block sm:col-span-3">Category</span>
                <span className="col-span-3 sm:col-span-2 text-right">
                  Stock
                </span>
                <span className="col-span-3 sm:col-span-2 text-right">
                  Status
                </span>
              </div>
              <div className="divide-y divide-[#F2E7EA] text-xs">
                {SAMPLE_SKUS.map((item) => (
                  <div
                    key={item.sku}
                    className="grid grid-cols-12 gap-2 items-center px-4 py-3"
                  >
                    <div className="col-span-6 sm:col-span-5 min-w-0">
                      <div className="font-medium text-[#1B2021] truncate">
                        {item.name}
                      </div>
                      <div className="font-mono text-[11px] text-[#686D7A]">
                        {item.sku}
                      </div>
                    </div>
                    <span className="hidden sm:block sm:col-span-3 text-[#4B505E]">
                      {item.category}
                    </span>
                    <span className="col-span-3 sm:col-span-2 text-right font-mono font-semibold tabular-nums text-[#1B2021]">
                      {item.stock}
                    </span>
                    <div className="col-span-3 sm:col-span-2 flex justify-end">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          item.status === "Low Stock"
                            ? "bg-amber-50 text-amber-800"
                            : "bg-emerald-50 text-[#0D9468]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Secondary Featured Panel: Stock Movements */}
          <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl border border-[#1B2021] bg-[#1B2021] text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="size-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#EA638C]">
                <RefreshCwIcon className="size-5" />
              </div>
              <h3 className="mt-4 font-heading text-xl sm:text-2xl font-bold text-white">
                Stock In & Stock Out History
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                Log supplier deliveries and customer dispatches in seconds.
                Every movement automatically records the staff member, exact
                time, and optional shipment note.
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <ArrowDownLeftIcon className="size-4 text-emerald-400" />
                  <div>
                    <div className="font-semibold text-white">
                      Stock In (Restock)
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Supplier delivery &middot; PO #409
                    </div>
                  </div>
                </div>
                <span className="font-mono font-semibold text-emerald-400 tabular-nums">
                  +120
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <ArrowUpRightIcon className="size-4 text-[#EA638C]" />
                  <div>
                    <div className="font-semibold text-white">
                      Stock Out (Dispatch)
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Order fulfillment &middot; Verified stock
                    </div>
                  </div>
                </div>
                <span className="font-mono font-semibold text-[#EA638C] tabular-nums">
                  -24
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Hairline Strip (4 Capabilities) */}
        <div className="rounded-2xl sm:rounded-3xl border border-[#EDE1E4] bg-[#FAF3F5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-[#EDE1E4] overflow-hidden">
          {SECONDARY_CAPABILITIES.map((feat, idx) => (
            <div
              key={feat.id}
              className={`p-6 sm:p-7 flex flex-col gap-3 ${
                idx % 2 === 0 ? "sm:border-r lg:border-r" : "lg:border-r"
              } ${idx < 2 ? "sm:border-b lg:border-b-0" : ""} ${
                idx === 3 ? "lg:border-r-0" : ""
              } border-[#EDE1E4]`}
            >
              <div className="size-10 rounded-xl bg-white border border-[#EDE1E4] flex items-center justify-center text-[#1B2021]">
                <feat.icon className="size-4.5" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#1B2021]">
                {feat.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4B505E] leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
