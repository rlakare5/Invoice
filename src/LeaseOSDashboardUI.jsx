import React, { useState } from "react";

const sidebarSections = [
  { title: "Overview", items: ["Dashboard"] },
  { title: "Leasing", items: ["Unit Inventory", "Active Leases", "Create Lease", "Escalations"] },
  { title: "Billing & Collection", items: ["Invoicing", "Collections", "Rent Ledger"] },
  { title: "Masters", items: ["Owner Master", "Tenant Master"] },
];

const kpiCards = [
  { label: "Total Invoiced (Nov)", value: "₹1.84Cr", sub: "42 invoice raised", trend: "↑ 8.2% vs Oct", tone: "teal" },
  { label: "Collected (Nov)", value: "₹1.51Cr", sub: "82.1% collection efficiency", trend: "↑ 3.4% vs Oct", tone: "emerald" },
  { label: "Outstanding Dues", value: "₹33.2L", sub: "18 invoice pending", trend: "↑ ₹4.1L vs Oct", tone: "amber" },
  { label: "Overdue >60 Days", value: "₹11.8L", sub: "5 tenants - Escalation due", trend: "Critical", tone: "rose" },
];

const monthlyBars = [
  { month: "Jun", invoiced: 165, collected: 154 },
  { month: "Jul", invoiced: 160, collected: 153 },
  { month: "Aug", invoiced: 171, collected: 160 },
  { month: "Sep", invoiced: 176, collected: 166 },
  { month: "Oct", invoiced: 172, collected: 145 },
  { month: "Nov", invoiced: 184, collected: 151 },
];

const ownerBars = [
  { owner: "External Investors", invoiced: 82, collected: 74 },
  { owner: "Close Group", invoiced: 20, collected: 19 },
  { owner: "Developer Pool", invoiced: 41, collected: 36 },
];

const overdueRows = [
  { tenant: "Zara India Pvt Ltd", unit: "A-101", overdue: "4,20,000", days: "92d" },
  { tenant: "Max Fashion", unit: "B-204", overdue: "2,80,000", days: "78d" },
  { tenant: "Cafe Coffee Day", unit: "GF-08", overdue: "1,75,000", days: "61d" },
  { tenant: "Raymond Retail", unit: "C-302", overdue: "1,60,000", days: "55d" },
  { tenant: "Archies Gallery", unit: "GF-15", overdue: "65,000", days: "34d" },
];

const uninvoicedRows = [
  { unit: "A-205", owner: "Sanjay Mehta", tenant: "H&M India", type: "Fixed", rent: "3,24,000", status: "Pending" },
  { unit: "B-110", owner: "Priya Investments", tenant: "Nykaa", type: "Revenue Share", rent: "1,85,000", status: "Pending" },
  { unit: "C-401", owner: "Developer Pool", tenant: "Starbucks", type: "MG+RS", rent: "2,10,000", status: "Pending" },
  { unit: "GF-22", owner: "Kumar & Sons", tenant: "Haldirams", type: "Fixed", rent: "95,000", status: "Pending" },
  { unit: "FF-07", owner: "Sanjay Mehta", tenant: "Pizza Hut", type: "MG", rent: "1,20,000", status: "Pending" },
];

function toneClass(tone) {
  if (tone === "teal") return "border-t-teal-500";
  if (tone === "emerald") return "border-t-emerald-500";
  if (tone === "amber") return "border-t-amber-500";
  return "border-t-rose-500";
}

function DashboardSidebar({ mobileOpen, setMobileOpen, currentPage, onNavigate }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/40 lg:hidden ${mobileOpen ? "block" : "hidden"}`}
        onClick={() => setMobileOpen(false)}
      />
      <aside
        className={`fixed lg:sticky lg:top-0 z-40 h-screen w-72 shrink-0 bg-slate-950 text-slate-200 transform transition-transform duration-200 flex flex-col overflow-hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="px-5 py-6 border-b border-slate-800">
          <p className="text-xl font-bold tracking-tight">LeaseOS</p>
          <p className="text-xs text-slate-400 mt-1">Nexus Grand Mall, Phase 1</p>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {sidebarSections.map((section) => (
            <div key={section.title}>
              <p className="px-2 text-[10px] uppercase tracking-[0.18em] text-slate-500">{section.title}</p>
              <div className="mt-2 space-y-1">
                {section.items.map((item) => {
                  const active = item === currentPage;
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => {
                        if (item === "Dashboard" || item === "Invoicing" || item === "Collections" || item === "Rent Ledger") {
                          onNavigate(item);
                          setMobileOpen(false);
                        }
                      }}
                      className={`w-full text-left rounded-lg px-3 py-2 text-sm transition ${
                        active ? "bg-amber-300/20 text-amber-200 border border-amber-400/30" : "hover:bg-slate-900"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto w-full border-t border-slate-800 px-5 py-4">
          <p className="text-sm font-medium">Rajiv Kumar</p>
        </div>
      </aside>
    </>
  );
}

function DashboardTopBar({ setMobileOpen }) {
  return (
    <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4">
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="lg:hidden rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
            onClick={() => setMobileOpen(true)}
          >
            Menu
          </button>
          <div>
            <h1 className="text-xl font-semibold text-slate-900">Dashboard</h1>
            <p className="text-xs text-slate-500">Nexus Grand Mall - FY 2025-26</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="rounded-full bg-rose-50 px-3 py-1 text-rose-600 border border-rose-100">3 Leases Expiring in 30 Days</span>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-600 border border-amber-100">5 Units Uninvoiced - Nov 2025</span>
        </div>
      </div>
    </header>
  );
}

function KPICard({ card }) {
  return (
    <article className={`rounded-xl border border-slate-200 border-t-2 ${toneClass(card.tone)} bg-white p-4`}>
      <p className="text-[11px] uppercase tracking-wide text-slate-500">{card.label}</p>
      <p className="mt-1 text-4xl font-semibold leading-tight text-slate-900">{card.value}</p>
      <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
      <p className="mt-3 inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">{card.trend}</p>
    </article>
  );
}

function MiniBarChart({ title, rightLabel, rows, maxValue }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-semibold tracking-wide text-slate-500">{rightLabel}</span>
      </div>

      <div className="grid grid-cols-6 gap-3 md:gap-5">
        {rows.map((item) => (
          <div key={item.month || item.owner} className="flex flex-col items-center">
            <div className="h-52 sm:h-56 w-full flex items-end justify-center gap-1">
              <div
                className="w-4 sm:w-5 rounded-t border border-teal-600/70 bg-teal-100"
                style={{ height: `${Math.round((item.invoiced / maxValue) * 100)}%` }}
              />
              <div
                className="w-4 sm:w-5 rounded-t border border-amber-600/60 bg-amber-100"
                style={{ height: `${Math.round((item.collected / maxValue) * 100)}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-600">{item.month || item.owner}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center gap-5 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded border border-teal-600 bg-teal-100" />Invoiced</span>
        <span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded border border-amber-600 bg-amber-100" />Collected</span>
      </div>
    </section>
  );
}

function DonutCard() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-800">Debtors Aging Analysis</p>
        <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-semibold tracking-wide text-slate-500">As of Nov 2025</span>
      </div>

      <div className="mx-auto mt-2 h-72 w-72 sm:h-80 sm:w-80 rounded-full relative bg-[conic-gradient(#0f766e_0_36%,#c9ad4f_36%_64%,#d97706_64%_84%,#c0392b_84%_100%)]">
        <div className="absolute inset-12 rounded-full bg-white" />
      </div>
    </section>
  );
}

function TopOverdueTenants() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-800">Top Overdue Tenants</p>
        <button className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium">Settle →</button>
      </div>
      <div className="overflow-auto">
        <table className="w-full min-w-[520px] text-sm">
          <thead className="border-b border-slate-200 text-[11px] uppercase tracking-wide text-slate-500">
            <tr className="text-left">
              <th className="py-2">Tenant</th>
              <th className="py-2">Unit</th>
              <th className="py-2">Overdue</th>
              <th className="py-2">Days</th>
              <th className="py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {overdueRows.map((row) => (
              <tr key={row.tenant} className="border-b border-slate-100">
                <td className="py-2.5 font-medium text-slate-800">{row.tenant}</td>
                <td className="py-2.5">{row.unit}</td>
                <td className="py-2.5 text-rose-600">₹{row.overdue}</td>
                <td className="py-2.5"><span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-700">{row.days}</span></td>
                <td className="py-2.5">
                  <button className="rounded-full bg-teal-600 px-3 py-1 text-xs font-semibold text-white">Settle</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function UninvoicedUnits() {
  return (
    <section className="rounded-xl border border-amber-300 bg-white p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-800">Uninvoiced Units - November 2025</p>
        <button className="rounded-full bg-amber-400 px-3 py-1.5 text-xs font-semibold text-slate-900">Generate Invoices →</button>
      </div>
      <div className="overflow-auto">
        <table className="w-full min-w-[700px] text-sm">
          <thead className="border-b border-slate-200 text-[11px] uppercase tracking-wide text-slate-500">
            <tr className="text-left">
              <th className="py-2">Unit</th>
              <th className="py-2">Owner</th>
              <th className="py-2">Tenant</th>
              <th className="py-2">Lease Type</th>
              <th className="py-2">Monthly Rent</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {uninvoicedRows.map((row) => (
              <tr key={`${row.unit}-${row.tenant}`} className="border-b border-slate-100">
                <td className="py-2.5 font-medium">{row.unit}</td>
                <td className="py-2.5">{row.owner}</td>
                <td className="py-2.5">{row.tenant}</td>
                <td className="py-2.5">
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-700">{row.type}</span>
                </td>
                <td className="py-2.5">₹{row.rent}</td>
                <td className="py-2.5">
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-700">{row.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function LeaseOSDashboardUI({ onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <DashboardSidebar
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          currentPage="Dashboard"
          onNavigate={onNavigate}
        />
        <main className="flex-1">
          <DashboardTopBar setMobileOpen={setMobileOpen} />
          <div className="p-4 sm:p-6 space-y-5">
            <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
              {kpiCards.map((card) => (
                <KPICard key={card.label} card={card} />
              ))}
            </section>

            <section className="grid gap-5 xl:grid-cols-2">
              <MiniBarChart title="Invoicing Activity - Last 6 Months" rightLabel="Invoice vs Collection" rows={monthlyBars} maxValue={200} />
              <DonutCard />
            </section>

            <section className="grid gap-5 xl:grid-cols-2">
              <MiniBarChart title="Collection Efficiency by Owner Category" rightLabel="Nov 2025" rows={ownerBars} maxValue={90} />
              <TopOverdueTenants />
            </section>

            <UninvoicedUnits />
          </div>
        </main>
      </div>
    </div>
  );
}
