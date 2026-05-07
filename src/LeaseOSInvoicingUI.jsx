import React, { useEffect, useMemo, useState } from "react";
import { getOwners, getOwnerById, getLeases } from "./services/api";

const sidebarSections = [
  {
    title: "Overview",
    items: ["Dashboard"],
  },
  {
    title: "Leasing",
    items: ["Unit Inventory", "Active Leases", "Create Lease", "Escalations"],
  },
  {
    title: "Billing & Collection",
    items: ["Invoicing", "Collections", "Rent Ledger"],
  },
  {
    title: "Masters",
    items: ["Owner Master", "Tenant Master"],
  },
];

const leaseTypeOptions = [
  { value: "All", label: "All" },
  { value: "Fixed", label: "Fixed rental only" },
  { value: "MG", label: "MG only" },
  { value: "Revenue Share", label: "Revenue share" },
  { value: "MG+RS", label: "MG + revenue share" },
];

const generateBillingPeriods = () => {
  const today = new Date();
  const months = [];
  
  const getMonthYear = (date) => {
    const options = { month: "short", year: "numeric" };
    return date.toLocaleDateString("en-US", options);
  };

  // Generate last 3 months + current month
  for (let i = 3; i >= 0; i--) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const monthYear = getMonthYear(date);
    months.push({
      value: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
      label: monthYear,
    });
  }

  return months;
};

const billingPeriods = generateBillingPeriods();

const formatCurrency = (value) => {
  const number = Number(value || 0);
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(number);
};

const getLeaseTypeLabel = (lease) => {
  if (!lease) return "No active lease";
  const rentModel = String(lease.rent_model || "").toLowerCase();
  const hasMG = (lease.mg_amount_sqft || lease.mg_amount || 0) > 0;
  const hasRS = (lease.revenue_share_percentage || 0) > 0;

  if (hasMG && hasRS) return "MG+RS";
  if (rentModel.includes("mg") && hasRS) return "MG+RS";
  if (hasMG || rentModel === "mg") return "MG";
  if (hasRS || rentModel.includes("revenue")) return "Revenue Share";
  return "Fixed";
};

const matchesLeaseType = (leaseType, unitLeaseType) => {
  if (leaseType === "All") return true;
  return leaseType === unitLeaseType;
};

const getPeriodLabel = (value) => {
  return billingPeriods.find((period) => period.value === value)?.label || "Current month";
};

function clsStatus(status) {
  if (status === "Paid") return "bg-emerald-100 text-emerald-700";
  if (status === "Overdue") return "bg-rose-100 text-rose-700";
  if (status === "Partial") return "bg-amber-100 text-amber-700";
  return "bg-blue-100 text-blue-700";
}

function AppSidebar({ mobileOpen, setMobileOpen, currentPage, onNavigate }) {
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

function TopBar({ setMobileOpen }) {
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
            <h1 className="text-xl font-semibold text-slate-900">Invoicing</h1>
            <p className="text-xs text-slate-500">Generate - Register - Preview</p>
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

function InvoiceTabs({ activeTab, setActiveTab }) {
  const tabs = ["Generate Invoices", "Invoice Register", "Invoice Preview"];
  return (
    <div className="inline-flex rounded-lg bg-slate-100 p-1">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => setActiveTab(tab)}
          className={`rounded-md px-4 py-2 text-sm transition ${
            activeTab === tab
              ? "border border-blue-700 bg-white font-semibold text-slate-900 shadow-sm"
              : "border border-transparent bg-transparent font-medium text-slate-500 hover:text-slate-700"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

function GenerateInvoicesView({
  owners,
  selectedOwnerId,
  billingPeriod,
  leaseType,
  ownerUnits,
  selectedUnitIds,
  onOwnerChange,
  onPeriodChange,
  onLeaseTypeChange,
  onToggleUnit,
  onSelectAllVisible,
  onDeselectAllVisible,
  onLoadUnits,
  loadingUnits,
  filteredUnits,
  selectedRows,
  totalGross,
  totalGst,
  totalInvoiceValue,
  allVisibleSelected,
}) {
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="inline-flex items-center gap-2 font-medium text-slate-800"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal-700 text-xs text-white">1</span>Select Owner & Period</span>
        <span className="inline-flex items-center gap-2 font-medium text-slate-600"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal-700 text-xs text-white">2</span>Select Lease Type & Units</span>
        <span className="inline-flex items-center gap-2 font-medium text-slate-600"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs text-white">3</span>Review & Generate</span>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <p className="text-sm font-semibold mb-3">Step 1 - Select Owner & Billing Period</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">Owner</span>
            <select
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              value={selectedOwnerId}
              onChange={(e) => onOwnerChange(e.target.value)}
            >
              <option value="">Select owner</option>
              {owners.map((owner) => (
                <option key={owner.id} value={owner.id}>
                  {owner.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">Billing Period</span>
            <select
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              value={billingPeriod}
              onChange={(e) => onPeriodChange(e.target.value)}
            >
              {billingPeriods.map((period) => (
                <option key={period.value} value={period.value}>
                  {period.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">Lease Type</span>
            <select
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              value={leaseType}
              onChange={(e) => onLeaseTypeChange(e.target.value)}
            >
              {leaseTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-end">
            <button
              type="button"
              onClick={onLoadUnits}
              disabled={!selectedOwnerId || loadingUnits}
              className="w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loadingUnits ? "Loading units…" : "Load Units"}
            </button>
          </div>
        </div>

        <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">
          Selected owner will load all units mapped through LMS owner ownership. The invoice will include the selected billing period and lease-model filter.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">Step 2 - Select Units for Invoicing</p>
            <p className="text-xs text-slate-500">{filteredUnits.length} units matched for {leaseType} and {getPeriodLabel(billingPeriod)}</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onSelectAllVisible}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-xs"
            >
              Select All
            </button>
            <button
              type="button"
              onClick={onDeselectAllVisible}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-xs"
            >
              Deselect All
            </button>
          </div>
        </div>

        <div className="overflow-auto">
          <table className="w-full min-w-[1150px] text-sm">
            <thead className="bg-slate-950 text-white">
              <tr className="text-left">
                <th className="p-3">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={(e) => {
                      if (e.target.checked) onSelectAllVisible();
                      else onDeselectAllVisible();
                    }}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                </th>
                <th className="p-3">Unit</th>
                <th className="p-3">Tenant</th>
                <th className="p-3">Area</th>
                <th className="p-3">Lease Type</th>
                <th className="p-3">Rate</th>
                <th className="p-3">Monthly Rent</th>
                <th className="p-3">Sales</th>
                <th className="p-3">Computed Rent</th>
              </tr>
            </thead>
            <tbody>
              {filteredUnits.length === 0 ? (
                <tr>
                  <td className="p-6 text-center text-sm text-slate-500" colSpan={9}>
                    {selectedOwnerId
                      ? "No units found for this owner and lease filter."
                      : "Select an owner and click Load Units to begin."}
                  </td>
                </tr>
              ) : (
                filteredUnits.map((unit) => {
                  const unitLease = unit.lease;
                  const leaseLabel = getLeaseTypeLabel(unitLease);
                  const unitSelected = selectedUnitIds.has(unit.id);
                  const monthlyRent = Number(unitLease?.monthly_rent ?? unit.projected_rent ?? 0);
                  const salesLabel = leaseLabel === "Revenue Share" || leaseLabel === "MG+RS" ? `₹${Number(unitLease?.monthly_net_sales || 0).toLocaleString('en-IN')}` : "-";
                  const computedRent = monthlyRent;

                  return (
                    <tr key={unit.id} className="border-b border-slate-100">
                      <td className="p-3">
                        <input
                          type="checkbox"
                          checked={unitSelected}
                          onChange={() => onToggleUnit(unit.id)}
                          className="h-4 w-4 rounded border-slate-300"
                        />
                      </td>
                      <td className="p-3 font-medium">{unit.unit_number || `Unit ${unit.id}`}</td>
                      <td className="p-3">{unit.tenant_name || unitLease?.tenant_name || "N/A"}</td>
                      <td className="p-3">{unit.chargeable_area ?? "-"}</td>
                      <td className="p-3">
                        <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-700">{leaseLabel}</span>
                      </td>
                      <td className="p-3">{unitLease?.rent_model || "-"}</td>
                      <td className="p-3">{monthlyRent > 0 ? formatCurrency(monthlyRent) : "-"}</td>
                      <td className="p-3">{salesLabel}</td>
                      <td className="p-3 font-medium">{monthlyRent > 0 ? formatCurrency(computedRent) : "-"}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm">Back</button>
          <button
            className="rounded-lg bg-amber-300 px-4 py-2 text-sm font-semibold text-slate-900"
            disabled={selectedRows.length === 0}
          >
            Review Invoice →
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <p className="text-sm font-semibold mb-4">Step 3 - Review & Generate Invoices</p>
        <div className="grid gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-500">Units Selected</p>
            <p className="mt-1 text-2xl font-semibold">{selectedRows.length}</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-500">Gross Rent</p>
            <p className="mt-1 text-2xl font-semibold text-emerald-700">{formatCurrency(totalGross)}</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-500">GST @ 18%</p>
            <p className="mt-1 text-2xl font-semibold text-amber-700">{formatCurrency(totalGst)}</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-500">Total Invoice Value</p>
            <p className="mt-1 text-2xl font-semibold">{formatCurrency(totalInvoiceValue)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function InvoiceRegisterView() {
  return (
    <section className="max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold">Invoice Register - Rent Master</p>
        <div className="flex flex-wrap gap-2">
          <select className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm"><option>All Months</option></select>
          <select className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm"><option>All Owners</option></select>
          <select className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm"><option>All Status</option></select>
        </div>
      </div>

      <div className="max-w-full overflow-x-auto rounded-lg border border-gray-100">
        <table className="w-full min-w-full table-fixed text-xs text-slate-700">
          <colgroup>
            <col className="w-[8%]" />
            <col className="w-[6%]" />
            <col className="w-[4.5%]" />
            <col className="w-[9%]" />
            <col className="w-[8.5%]" />
            <col className="w-[5%]" />
            <col className="w-[6%]" />
            <col className="w-[6%]" />
            <col className="w-[7%]" />
            <col className="w-[6.5%]" />
            <col className="w-[7%]" />
            <col className="w-[7%]" />
            <col className="w-[7%]" />
            <col className="w-[6.5%]" />
            <col className="w-[6%]" />
          </colgroup>
          <thead className="border-b border-gray-200 bg-gray-50 text-[11px] tracking-wide text-gray-500">
            <tr className="text-left">
              <th className="align-middle px-3 py-3">Invoice No</th>
              <th className="align-middle px-3 py-3">Date</th>
              <th className="align-middle px-3 py-3">Unit</th>
              <th className="align-middle px-3 py-3">Owner</th>
              <th className="align-middle px-3 py-3">Tenant</th>
              <th className="align-middle px-3 py-3 text-right">Area</th>
              <th className="align-middle px-3 py-3 text-right">Rate/Sqft</th>
              <th className="align-middle px-3 py-3">Month</th>
              <th className="align-middle px-3 py-3 text-right">Rent</th>
              <th className="align-middle px-3 py-3 text-right">GST</th>
              <th className="align-middle px-3 py-3 text-right">Total</th>
              <th className="align-middle px-3 py-3 text-right">Collected</th>
              <th className="align-middle px-3 py-3 text-right">Balance</th>
              <th className="align-middle px-2 py-3">Status</th>
              <th className="align-middle px-2 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="align-middle px-3 py-3 font-semibold leading-tight">INV-NOV-0038</td>
              <td className="align-middle px-3 py-3 leading-tight">01 Nov 25</td>
              <td className="align-middle px-3 py-3">A-205</td>
              <td className="align-middle px-3 py-3 leading-tight">Sanjay Mehta</td>
              <td className="align-middle px-3 py-3 leading-tight">H&M India</td>
              <td className="align-middle px-3 py-3 text-right">2,700</td>
              <td className="align-middle px-3 py-3 text-right">₹120</td>
              <td className="align-middle px-3 py-3 leading-tight">Nov 2025</td>
              <td className="align-middle px-3 py-3 whitespace-nowrap text-right">₹324,000</td>
              <td className="align-middle px-3 py-3 whitespace-nowrap text-right">₹58,320</td>
              <td className="align-middle px-3 py-3 whitespace-nowrap text-right font-semibold text-slate-800">₹382,320</td>
              <td className="align-middle px-3 py-3 whitespace-nowrap text-right text-green-600">₹0</td>
              <td className="align-middle px-3 py-3 whitespace-nowrap text-right text-red-600">₹382,320</td>
              <td className="align-middle px-2 py-3">
                <span className="inline-flex rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-medium text-blue-600">Outstanding</span>
              </td>
              <td className="align-middle px-2 py-3">
                <button className="rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-green-700">Settle</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

function InvoicePreviewView() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold">Invoice Preview</p>
        <div className="flex gap-2">
          <button className="rounded-md border border-slate-300 px-3 py-2 text-xs">Download PDF</button>
          <button className="rounded-md bg-emerald-600 px-3 py-2 text-xs font-semibold text-white">Send Email</button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h2 className="text-2xl font-serif font-semibold">Nexus Grand Mall</h2>
            <span className="mt-2 inline-block rounded bg-amber-100 px-2 py-1 text-[10px] font-semibold tracking-wider text-amber-800">TAX INVOICE</span>
            <p className="mt-3 text-sm text-slate-600">Management Co. Pvt Ltd</p>
            <p className="text-sm text-slate-600">GSTIN: 06ABCN1234M1ZX</p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs text-slate-500">INV-NGM-2025-NOV-0638</p>
            <p className="mt-2 text-sm"><span className="font-medium">Date:</span> 01 Nov 2025</p>
            <p className="text-sm"><span className="font-medium">Due Date:</span> 10 Nov 2025</p>
            <span className="mt-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">OUTSTANDING</span>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 text-sm">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500">Bill To (Tenant)</p>
            <p className="mt-1 font-semibold">H&M Hennes & Mauritz India Pvt Ltd</p>
            <p className="text-slate-600">Unit A-205, Nexus Grand Mall</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500">On Behalf Of (Owner)</p>
            <p className="mt-1 font-semibold">Sanjay Mehta</p>
            <p className="text-slate-600">Flat 704, DLF Phase 2</p>
          </div>
        </div>

        <div className="mt-5 overflow-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-slate-950 text-white">
              <tr className="text-left">
                <th className="p-3">#</th>
                <th className="p-3">Description</th>
                <th className="p-3">SAC</th>
                <th className="p-3">Area</th>
                <th className="p-3">Rate/Sqft</th>
                <th className="p-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100">
                <td className="p-3">1</td>
                <td className="p-3">Fixed Rent - November 2025</td>
                <td className="p-3">997212</td>
                <td className="p-3">2,700</td>
                <td className="p-3">₹120.00</td>
                <td className="p-3 text-right">₹3,24,000</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-4 ml-auto w-full max-w-xs space-y-2 text-sm">
          <div className="flex justify-between"><span>Sub Total</span><span>₹3,45,600</span></div>
          <div className="flex justify-between"><span>CGST @ 9%</span><span>₹31,104</span></div>
          <div className="flex justify-between"><span>SGST @ 9%</span><span>₹31,104</span></div>
          <div className="flex justify-between border-t border-slate-300 pt-2 text-base font-semibold">
            <span>Total Due</span><span>₹4,07,808</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LeaseOSInvoicingUI({ onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Generate Invoices");
  const [owners, setOwners] = useState([]);
  const [selectedOwnerId, setSelectedOwnerId] = useState("");
  const [billingPeriod, setBillingPeriod] = useState(billingPeriods[0].value);
  const [leaseType, setLeaseType] = useState("All");
  const [ownerUnits, setOwnerUnits] = useState([]);
  const [leases, setLeases] = useState([]);
  const [selectedUnitIds, setSelectedUnitIds] = useState(new Set());
  const [loadingOwners, setLoadingOwners] = useState(false);
  const [loadingUnits, setLoadingUnits] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        setLoadingOwners(true);
        const response = await getOwners();
        setOwners(response.data || []);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Failed to fetch owners.");
      } finally {
        setLoadingOwners(false);
      }
    };

    const fetchLeases = async () => {
      try {
        const response = await getLeases();
        setLeases(response.data || []);
      } catch (err) {
        console.warn("Could not load leases:", err);
      }
    };

    fetchOwners();
    fetchLeases();
  }, []);

  const fetchOwnerUnits = async (ownerId) => {
    if (!ownerId) return;
    try {
      setLoadingUnits(true);
      setError("");
      const response = await getOwnerById(ownerId);
      const ownerUnitsData = response.data?.units || [];
      setOwnerUnits(ownerUnitsData);
      setSelectedUnitIds(new Set(ownerUnitsData.map((unit) => unit.id)));
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to load owner units.");
      setOwnerUnits([]);
      setSelectedUnitIds(new Set());
    } finally {
      setLoadingUnits(false);
    }
  };

  useEffect(() => {
    if (!selectedOwnerId) {
      setOwnerUnits([]);
      setSelectedUnitIds(new Set());
      return;
    }
    fetchOwnerUnits(selectedOwnerId);
  }, [selectedOwnerId]);

  const leaseMap = useMemo(() => {
    const map = new Map();
    leases.forEach((lease) => {
      if (lease.unit_id) map.set(Number(lease.unit_id), lease);
    });
    return map;
  }, [leases]);

  const filteredUnits = useMemo(() => {
    const unitsWithLease = ownerUnits.map((unit) => {
      const lease = leaseMap.get(Number(unit.id));
      return {
        ...unit,
        lease,
      };
    });

    return unitsWithLease.filter((unit) => {
      const unitLeaseType = getLeaseTypeLabel(unit.lease);
      return matchesLeaseType(leaseType, unitLeaseType);
    });
  }, [ownerUnits, leaseMap, leaseType]);

  const visibleUnitIds = useMemo(() => filteredUnits.map((unit) => unit.id), [filteredUnits]);
  const allVisibleSelected = visibleUnitIds.length > 0 && visibleUnitIds.every((id) => selectedUnitIds.has(id));

  const selectedRows = useMemo(() => filteredUnits.filter((unit) => selectedUnitIds.has(unit.id)), [filteredUnits, selectedUnitIds]);

  const totalGross = selectedRows.reduce((sum, unit) => {
    const rent = Number(unit.lease?.monthly_rent ?? unit.projected_rent ?? 0);
    return sum + rent;
  }, 0);

  const totalGst = Math.round(totalGross * 0.18);
  const totalInvoiceValue = totalGross + totalGst;

  const onToggleUnit = (id) => {
    setSelectedUnitIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const onSelectAllVisible = () => {
    setSelectedUnitIds((prev) => {
      const next = new Set(prev);
      visibleUnitIds.forEach((id) => next.add(id));
      return next;
    });
  };

  const onDeselectAllVisible = () => {
    setSelectedUnitIds((prev) => {
      const next = new Set(prev);
      visibleUnitIds.forEach((id) => next.delete(id));
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <AppSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} currentPage="Invoicing" onNavigate={onNavigate} />
        <main className="flex-1 lg:ml-0">
          <TopBar setMobileOpen={setMobileOpen} />
          <div className="p-4 sm:p-6">
            <InvoiceTabs activeTab={activeTab} setActiveTab={setActiveTab} />
            <div className="mt-5">
              {activeTab === "Generate Invoices" && (
                <GenerateInvoicesView
                  owners={owners}
                  selectedOwnerId={selectedOwnerId}
                  billingPeriod={billingPeriod}
                  leaseType={leaseType}
                  ownerUnits={ownerUnits}
                  selectedUnitIds={selectedUnitIds}
                  onOwnerChange={setSelectedOwnerId}
                  onPeriodChange={setBillingPeriod}
                  onLeaseTypeChange={setLeaseType}
                  onToggleUnit={onToggleUnit}
                  onSelectAllVisible={onSelectAllVisible}
                  onDeselectAllVisible={onDeselectAllVisible}
                  onLoadUnits={() => fetchOwnerUnits(selectedOwnerId)}
                  loadingUnits={loadingUnits}
                  filteredUnits={filteredUnits}
                  selectedRows={selectedRows}
                  totalGross={totalGross}
                  totalGst={totalGst}
                  totalInvoiceValue={totalInvoiceValue}
                  allVisibleSelected={allVisibleSelected}
                />
              )}
              {activeTab === "Invoice Register" && <InvoiceRegisterView />}
              {activeTab === "Invoice Preview" && <InvoicePreviewView />}
            </div>
            {error && <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
            {loadingOwners && <div className="mt-4 text-sm text-slate-500">Loading owners…</div>}
          </div>
        </main>
      </div>
    </div>
  );
}
