import React, { useState } from "react";

const sidebarSections = [
  { title: "Overview", items: ["Dashboard"] },
  { title: "Leasing", items: ["Unit Inventory", "Active Leases", "Create Lease", "Escalations"] },
  { title: "Billing & Collection", items: ["Invoicing", "Collections", "Rent Ledger"] },
  { title: "Masters", items: ["Owner Master", "Tenant Master"] },
];

const summaryCards = [
  { label: "Select Tenant", value: "↓ Below", accent: "text-slate-900" },
  { label: "Outstanding Invoices", value: "1", accent: "text-rose-600" },
  { label: "Total Dues", value: "₹382,320", accent: "text-rose-700" },
  { label: "Oldest Invoice", value: "12d", accent: "text-amber-700" },
];

const outstandingRows = [
  {
    invoiceNo: "INV-NOV-0038",
    date: "01 Nov 2025",
    period: "November 2025",
    amount: "₹382,320",
    paid: "₹0",
    due: "₹382,320",
    age: "12d",
    status: "Outstanding",
  },
];

const recentCollections = [
  { receiptNo: "RCP-2025-1142", date: "28 Oct", tenant: "Zara India", unit: "A-101", invoiceRef: "INV-NOV-0031", mode: "NEFT", refNo: "TXN982341", amount: "₹5,40,000", tds: "₹27,000", net: "₹5,13,000" },
  { receiptNo: "RCP-2025-1141", date: "27 Oct", tenant: "H&M India", unit: "A-205", invoiceRef: "INV-OCT-0019", mode: "RTGS", refNo: "HDFC2981", amount: "₹4,87,080", tds: "—", net: "₹4,07,080" },
  { receiptNo: "RCP-2025-1140", date: "25 Oct", tenant: "Max Fashion", unit: "B-204", invoiceRef: "INV-OCT-0024", mode: "NEFT", refNo: "TXN901234", amount: "₹2,65,000", tds: "₹13,250", net: "₹2,51,750" },
  { receiptNo: "RCP-2025-1139", date: "22 Oct", tenant: "Starbucks", unit: "C-401", invoiceRef: "INV-OCT-0027", mode: "Cheque", refNo: "CHQ-009211", amount: "₹2,94,120", tds: "—", net: "₹2,94,120" },
  { receiptNo: "RCP-2025-1138", date: "20 Oct", tenant: "Haldirams", unit: "GF-22", invoiceRef: "INV-OCT-0029", mode: "NEFT", refNo: "TXN877652", amount: "₹1,12,100", tds: "₹5,605", net: "₹1,06,495" },
];

function Sidebar({ mobileOpen, setMobileOpen, currentPage, onNavigate }) {
  return (
    <>
      <div className={`fixed inset-0 z-30 bg-black/40 lg:hidden ${mobileOpen ? "block" : "hidden"}`} onClick={() => setMobileOpen(false)} />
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

function Header({ setMobileOpen }) {
  return (
    <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4">
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
          <button type="button" className="lg:hidden rounded-lg border border-slate-300 px-3 py-1.5 text-sm" onClick={() => setMobileOpen(true)}>
            Menu
          </button>
          <div>
            <h1 className="text-xl font-semibold text-slate-900">Collections</h1>
            <p className="text-xs text-slate-500">Settle Outstanding Invoices</p>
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

export default function LeaseOSCollectionsUI({ onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} currentPage="Collections" onNavigate={onNavigate} />
        <main className="flex-1">
          <Header setMobileOpen={setMobileOpen} />

          <div className="p-4 sm:p-6 space-y-5">
            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {summaryCards.map((card) => (
                <article key={card.label} className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-[11px] uppercase tracking-wide text-slate-500">{card.label}</p>
                  <p className={`mt-2 text-3xl font-semibold ${card.accent}`}>{card.value}</p>
                </article>
              ))}
            </section>

            <section className="rounded-xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 px-4 sm:px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">Collections - Settle Outstanding Invoices</p>
                  <p className="text-xs text-slate-500 mt-1">Select invoices to settle - you may select multiple invoices or partially settle a single invoice.</p>
                </div>
                <div className="flex gap-2">
                  <select className="rounded-lg border border-slate-300 px-3 py-2 text-sm"><option>H&M India</option></select>
                  <button className="rounded-lg border border-slate-300 px-3 py-2 text-sm">Auto Adjust</button>
                </div>
              </div>

              <div className="px-4 sm:px-5 py-4">
                <div className="overflow-auto">
                  <table className="w-full min-w-[980px] text-sm">
                    <thead className="bg-slate-950 text-white text-xs uppercase tracking-wide">
                      <tr className="text-left">
                        <th className="p-3"> </th>
                        <th className="p-3">Invoice No</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Period</th>
                        <th className="p-3">Invoice Amt</th>
                        <th className="p-3">Already Paid</th>
                        <th className="p-3">Balance Due</th>
                        <th className="p-3">Age (Days)</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {outstandingRows.map((row) => (
                        <tr key={row.invoiceNo} className="border-b border-slate-100">
                          <td className="p-3"><input type="checkbox" checked readOnly className="h-4 w-4 rounded border-slate-300" /></td>
                          <td className="p-3 font-medium">{row.invoiceNo}</td>
                          <td className="p-3">{row.date}</td>
                          <td className="p-3">{row.period}</td>
                          <td className="p-3">{row.amount}</td>
                          <td className="p-3 text-emerald-700">{row.paid}</td>
                          <td className="p-3 text-rose-700">{row.due}</td>
                          <td className="p-3"><span className="rounded-full bg-blue-100 text-blue-700 px-2 py-0.5 text-xs">{row.age}</span></td>
                          <td className="p-3"><span className="rounded-full bg-blue-100 text-blue-700 px-2 py-0.5 text-xs">{row.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm">Selected: <span className="font-semibold text-blue-700">1 Invoice</span> • Amount: <span className="font-semibold text-teal-700">₹382,320</span></p>
                  <div className="flex gap-2">
                    <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm">Select All Outstanding</button>
                    <button className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900">Settle Selected →</button>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 px-4 sm:px-5 py-4 flex items-center justify-between">
                <p className="text-sm font-semibold">Recent Collections - All Tenants</p>
                <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-semibold tracking-wide text-slate-500">Last 30 Days</span>
              </div>
              <div className="px-4 sm:px-5 py-4 overflow-auto">
                <table className="w-full min-w-[1080px] text-sm">
                  <thead className="border-b border-slate-200 text-[11px] uppercase tracking-wide text-slate-500">
                    <tr className="text-left">
                      <th className="py-2">Receipt No</th>
                      <th className="py-2">Date</th>
                      <th className="py-2">Tenant</th>
                      <th className="py-2">Unit</th>
                      <th className="py-2">Invoice Ref</th>
                      <th className="py-2">Mode</th>
                      <th className="py-2">Ref No</th>
                      <th className="py-2">Amount</th>
                      <th className="py-2">TDS</th>
                      <th className="py-2">Net</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentCollections.map((row) => (
                      <tr key={row.receiptNo} className="border-b border-slate-100">
                        <td className="py-2.5">{row.receiptNo}</td>
                        <td className="py-2.5">{row.date}</td>
                        <td className="py-2.5 font-medium">{row.tenant}</td>
                        <td className="py-2.5">{row.unit}</td>
                        <td className="py-2.5">{row.invoiceRef}</td>
                        <td className="py-2.5"><span className="rounded-full bg-indigo-100 text-indigo-700 px-2 py-0.5 text-xs">{row.mode}</span></td>
                        <td className="py-2.5">{row.refNo}</td>
                        <td className="py-2.5">{row.amount}</td>
                        <td className="py-2.5">{row.tds}</td>
                        <td className="py-2.5 text-emerald-700">{row.net}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
