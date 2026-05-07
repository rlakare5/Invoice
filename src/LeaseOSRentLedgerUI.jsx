import React, { useState } from "react";

const sidebarSections = [
  { title: "Overview", items: ["Dashboard"] },
  { title: "Leasing", items: ["Unit Inventory", "Active Leases", "Create Lease", "Escalations"] },
  { title: "Billing & Collection", items: ["Invoicing", "Collections", "Rent Ledger"] },
  { title: "Masters", items: ["Owner Master", "Tenant Master"] },
];

const agingSummary = [
  { label: "0-30 Days", value: "₹12.4L", meta: "7 invoices · 4 tenants", tone: "teal" },
  { label: "31-60 Days", value: "₹9.0L", meta: "5 invoices · 3 tenants", tone: "amber" },
  { label: "61-90 Days", value: "₹7.2L", meta: "4 invoices · 2 tenants", tone: "orange" },
  { label: "> 90 Days", value: "₹4.6L", meta: "2 invoices · 2 tenants", tone: "rose" },
];

const agingRows = [
  { tenant: "Zara India Pvt Ltd", unit: "A-101", total: "427,000", d0: "-", d31: "-", d61: "-", d90: "427,000", bar: "rose" },
  { tenant: "Max Fashion", unit: "B-204", total: "280,000", d0: "-", d31: "-", d61: "280,000", d90: "-", bar: "orange" },
  { tenant: "Cafe Coffee Day", unit: "GF-08", total: "103,250", d0: "-", d31: "-", d61: "103,250", d90: "-", bar: "orange" },
  { tenant: "Raymond Retail", unit: "C-302", total: "160,000", d0: "-", d31: "160,000", d61: "-", d90: "-", bar: "amber" },
  { tenant: "Archies Gallery", unit: "GF-15", total: "65,000", d0: "65,000", d31: "-", d61: "-", d90: "-", bar: "teal" },
  { tenant: "H&M India", unit: "A-205", total: "382,320", d0: "382,320", d31: "-", d61: "-", d90: "-", bar: "teal" },
  { tenant: "Pizza Hut", unit: "FF-07", total: "141,600", d0: "141,600", d31: "-", d61: "-", d90: "-", bar: "teal" },
];

const tenantStatementRows = [
  { section: "APRIL 2025", date: "01 Apr", particulars: "Rent Invoice - Apr 2025", invoice: "INV-APR-0001", debit: "₹5,40,000", credit: "—", balance: "₹5,40,000", remarks: "Fixed Rent" },
  { section: "", date: "08 Apr", particulars: "Payment Received - NEFT", invoice: "RCP-2025-1001", debit: "—", credit: "₹5,40,000", balance: "₹0", remarks: "TXN812341" },
  { section: "MAY 2025", date: "01 May", particulars: "Rent Invoice - May 2025", invoice: "INV-MAY-0004", debit: "₹5,40,000", credit: "—", balance: "₹5,40,000", remarks: "Fixed Rent" },
  { section: "", date: "12 May", particulars: "Payment Received - RTGS", invoice: "RCP-2025-1019", debit: "—", credit: "₹5,40,000", balance: "₹0", remarks: "HDFC19823" },
  { section: "NOVEMBER 2025", date: "01 Nov", particulars: "Rent Invoice - Nov 2025", invoice: "INV-NOV-0031", debit: "₹5,40,000", credit: "—", balance: "₹5,40,000", remarks: "Fixed Rent (Post Escalation)" },
];

const ownerRows = [
  { owner: "Sanjay Mehta", category: "External Inv.", units: 4, invoiced: "51,60,000", collected: "45,30,000", outstanding: "6,30,000", efficiency: "87.8%" },
  { owner: "Priya Investments LLP", category: "External Inv.", units: 3, invoiced: "32,40,000", collected: "28,80,000", outstanding: "3,60,000", efficiency: "88.9%" },
  { owner: "Kumar & Sons HUF", category: "Close Group", units: 2, invoiced: "18,75,000", collected: "18,75,000", outstanding: "0", efficiency: "100%" },
  { owner: "Developer Pool", category: "Developer", units: 5, invoiced: "41,20,000", collected: "35,60,000", outstanding: "5,60,000", efficiency: "86.4%" },
];

function Sidebar({ mobileOpen, setMobileOpen, currentPage, onNavigate }) {
  return (
    <>
      <div className={`fixed inset-0 z-30 bg-black/40 lg:hidden ${mobileOpen ? "block" : "hidden"}`} onClick={() => setMobileOpen(false)} />
      <aside className={`fixed lg:sticky lg:top-0 z-40 h-screen w-72 shrink-0 bg-slate-950 text-slate-200 transform transition-transform duration-200 flex flex-col overflow-hidden ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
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
                      className={`w-full text-left rounded-lg px-3 py-2 text-sm transition ${active ? "bg-amber-300/20 text-amber-200 border border-amber-400/30" : "hover:bg-slate-900"}`}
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

function Header({ setMobileOpen }) {
  return (
    <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4">
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
          <button type="button" className="lg:hidden rounded-lg border border-slate-300 px-3 py-1.5 text-sm" onClick={() => setMobileOpen(true)}>Menu</button>
          <div>
            <h1 className="text-xl font-semibold text-slate-900">Rent Ledger</h1>
            <p className="text-xs text-slate-500">Aging - Statements - Owner Reports</p>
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

function tabClass(active) {
  return active
    ? "rounded-md border border-blue-700 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm"
    : "rounded-md border border-transparent bg-transparent px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-700";
}

function AgingView() {
  return (
    <div className="space-y-5">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {agingSummary.map((card) => (
          <article key={card.label} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-[11px] uppercase tracking-wide text-slate-500">{card.label}</p>
            <p className="mt-1 text-4xl font-semibold text-slate-900">{card.value}</p>
            <p className="mt-1 text-xs text-slate-500">{card.meta}</p>
          </article>
        ))}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 sm:px-5 py-4 flex items-center justify-between">
          <p className="text-sm font-semibold">Debtors Aging - Detailed Report</p>
          <button className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium">Export Excel</button>
        </div>
        <div className="px-4 sm:px-5 py-4 overflow-auto">
          <table className="w-full min-w-[1100px] text-sm">
            <thead className="border-b border-slate-200 text-[11px] uppercase tracking-wide text-slate-500">
              <tr className="text-left">
                <th className="py-2">Tenant</th><th className="py-2">Unit</th><th className="py-2">Total Outstanding</th><th className="py-2">0-30 Days</th><th className="py-2">31-60 Days</th><th className="py-2">61-90 Days</th><th className="py-2">&gt; 90 Days</th><th className="py-2">Aging Bar</th><th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {agingRows.map((row) => (
                <tr key={row.tenant} className="border-b border-slate-100">
                  <td className="py-2.5 font-medium">{row.tenant}</td>
                  <td className="py-2.5">{row.unit}</td>
                  <td className="py-2.5 font-semibold">₹{row.total}</td>
                  <td className="py-2.5 text-emerald-700">{row.d0 === "-" ? row.d0 : `₹${row.d0}`}</td>
                  <td className="py-2.5 text-amber-700">{row.d31 === "-" ? row.d31 : `₹${row.d31}`}</td>
                  <td className="py-2.5">{row.d61 === "-" ? row.d61 : `₹${row.d61}`}</td>
                  <td className="py-2.5 text-rose-700">{row.d90 === "-" ? row.d90 : `₹${row.d90}`}</td>
                  <td className="py-2.5">
                    <div className={`h-3 w-32 rounded-full ${row.bar === "rose" ? "bg-rose-600" : row.bar === "orange" ? "bg-orange-500" : row.bar === "amber" ? "bg-amber-500" : "bg-teal-600"}`} />
                  </td>
                  <td className="py-2.5"><button className="rounded-full bg-teal-600 px-3 py-1 text-xs font-semibold text-white">Settle</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function TenantStatementView() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-4 sm:px-5 py-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold">Tenant Ledger Statement</p>
        <div className="flex gap-2">
          <select className="rounded-lg border border-slate-300 px-3 py-2 text-sm"><option>H&M India - A-205</option></select>
          <select className="rounded-lg border border-slate-300 px-3 py-2 text-sm"><option>Apr 2025 - Nov 2025</option></select>
          <button className="rounded-lg border border-slate-300 px-3 py-2 text-sm">PDF</button>
        </div>
      </div>
      <div className="px-4 sm:px-5 py-4 overflow-auto">
        <table className="w-full min-w-[1050px] text-sm">
          <thead className="border-b border-slate-200 text-[11px] uppercase tracking-wide text-slate-500">
            <tr className="text-left">
              <th className="py-2">Date</th><th className="py-2">Particulars</th><th className="py-2">Invoice No</th><th className="py-2">Debit</th><th className="py-2">Credit</th><th className="py-2">Balance</th><th className="py-2">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {tenantStatementRows.map((row, idx) => (
              <React.Fragment key={`${row.invoice}-${idx}`}>
                {row.section ? (
                  <tr><td className="pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500" colSpan={7}>{row.section}</td></tr>
                ) : null}
                <tr className="border-b border-slate-100">
                  <td className="py-2.5">{row.date}</td>
                  <td className="py-2.5">{row.particulars}</td>
                  <td className="py-2.5">{row.invoice}</td>
                  <td className="py-2.5">{row.debit}</td>
                  <td className="py-2.5 text-emerald-700">{row.credit}</td>
                  <td className="py-2.5 text-rose-700">{row.balance}</td>
                  <td className="py-2.5">{row.remarks}</td>
                </tr>
              </React.Fragment>
            ))}
            <tr>
              <td colSpan={7} className="pt-3 text-amber-600 text-sm font-medium">Payment Pending - 92 Days Outstanding</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

function OwnerReportView() {
  const totals = { invoiced: "1,43,95,000", collected: "1,28,45,000", outstanding: "15,50,000", efficiency: "89.2%" };
  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-4 sm:px-5 py-4 flex items-center justify-between">
        <p className="text-sm font-semibold">Owner-wise Collection & Distribution Report</p>
        <select className="rounded-lg border border-slate-300 px-3 py-2 text-sm"><option>November 2025</option></select>
      </div>
      <div className="px-4 sm:px-5 py-4 overflow-auto">
        <table className="w-full min-w-[1000px] text-sm">
          <thead className="border-b border-slate-200 text-[11px] uppercase tracking-wide text-slate-500">
            <tr className="text-left">
              <th className="py-2">Owner</th><th className="py-2">Category</th><th className="py-2">Units</th><th className="py-2">Total Invoiced</th><th className="py-2">Collected</th><th className="py-2">Outstanding</th><th className="py-2">Efficiency</th>
            </tr>
          </thead>
          <tbody>
            {ownerRows.map((row) => (
              <tr key={row.owner} className="border-b border-slate-100">
                <td className="py-2.5 font-medium">{row.owner}</td>
                <td className="py-2.5"><span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-700">{row.category}</span></td>
                <td className="py-2.5">{row.units}</td>
                <td className="py-2.5">₹{row.invoiced}</td>
                <td className="py-2.5 text-emerald-700">₹{row.collected}</td>
                <td className="py-2.5 text-rose-700">₹{row.outstanding}</td>
                <td className="py-2.5"><span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700">{row.efficiency}</span></td>
              </tr>
            ))}
            <tr className="font-semibold">
              <td className="py-2.5">TOTAL</td><td className="py-2.5"> </td><td className="py-2.5"> </td>
              <td className="py-2.5">₹{totals.invoiced}</td>
              <td className="py-2.5 text-emerald-700">₹{totals.collected}</td>
              <td className="py-2.5 text-rose-700">₹{totals.outstanding}</td>
              <td className="py-2.5"><span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700">{totals.efficiency}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function LeaseOSRentLedgerUI({ onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Debtors Aging");

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} currentPage="Rent Ledger" onNavigate={onNavigate} />
        <main className="flex-1">
          <Header setMobileOpen={setMobileOpen} />
          <div className="p-4 sm:p-6 space-y-5">
            <div className="inline-flex rounded-lg bg-slate-100 p-1">
              <button className={tabClass(activeTab === "Debtors Aging")} onClick={() => setActiveTab("Debtors Aging")} type="button">Debtors Aging</button>
              <button className={tabClass(activeTab === "Tenant Statement")} onClick={() => setActiveTab("Tenant Statement")} type="button">Tenant Statement</button>
              <button className={tabClass(activeTab === "Owner Report")} onClick={() => setActiveTab("Owner Report")} type="button">Owner Report</button>
            </div>

            {activeTab === "Debtors Aging" && <AgingView />}
            {activeTab === "Tenant Statement" && <TenantStatementView />}
            {activeTab === "Owner Report" && <OwnerReportView />}
          </div>
        </main>
      </div>
    </div>
  );
}
