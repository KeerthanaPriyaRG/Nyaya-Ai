import {
  AlertTriangle,
  ShieldAlert,
  Clock3,
  IndianRupee,
  Search,
  Download,
  ArrowUpRight,
} from "lucide-react";

import StatCard from "../components/StatCard";
import { beneficiaries } from "../data/mockData";

function SilentFailures() {
  return (
    <div className="p-8">

      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-8">

        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
            <AlertTriangle size={15} />
            Proactive Detection
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Silent Failure Detection
          </h1>

          <p className="text-sm text-slate-500 mt-2 max-w-2xl">
            Identify eligible beneficiaries who should have received
            government benefits but have not.
          </p>
        </div>

        <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors">
          <Download size={16} />
          Export Report
        </button>

      </div>


      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          title="Total Silent Failures"
          value="1,247"
          description="Eligible but not received"
          icon={AlertTriangle}
        />

        <StatCard
          title="High Risk Cases"
          value="318"
          description="Require immediate action"
          icon={ShieldAlert}
        />

        <StatCard
          title="Average Delay"
          value="42 Days"
          description="Across detected cases"
          icon={Clock3}
        />

        <StatCard
          title="Amount at Risk"
          value="₹38.7L"
          description="Potentially missed benefits"
          icon={IndianRupee}
        />

      </div>


      {/* Explanation Card */}
      <div className="mt-7 bg-blue-50/70 border border-blue-100 rounded-xl p-5">

        <div className="flex items-start gap-4">

          <div className="p-2.5 bg-white rounded-lg border border-blue-100 text-blue-600 shrink-0">
            <AlertTriangle size={20} />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              What is a Silent Failure?
            </h2>

            <p className="text-sm text-slate-600 mt-1.5 leading-6">
              A silent failure occurs when a beneficiary meets the eligibility
              criteria for a welfare scheme but does not receive the expected
              benefit and no grievance is raised.
            </p>

            <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-semibold">

              <span className="px-3 py-1.5 bg-white border border-blue-100 rounded-md text-slate-700">
                Eligibility ✓
              </span>

              <span className="text-slate-400">+</span>

              <span className="px-3 py-1.5 bg-white border border-blue-100 rounded-md text-slate-700">
                Expected Benefit ✓
              </span>

              <span className="text-slate-400">+</span>

              <span className="px-3 py-1.5 bg-white border border-red-100 rounded-md text-red-600">
                No Disbursement ✕
              </span>

              <span className="text-slate-400">=</span>

              <span className="px-3 py-1.5 bg-slate-900 rounded-md text-white">
                Silent Failure
              </span>

            </div>
          </div>

        </div>

      </div>


      {/* Cases Table */}
      <div className="mt-7 bg-white border border-slate-200 rounded-xl overflow-hidden">

        {/* Table Header */}
        <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Detected Cases
            </h2>

            <p className="text-xs text-slate-500 mt-1">
              Beneficiaries requiring review or intervention
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg w-full md:w-64">
            <Search size={16} className="text-slate-400" />

            <input
              type="text"
              placeholder="Search beneficiary or ID..."
              className="bg-transparent outline-none text-xs text-slate-700 placeholder:text-slate-400 w-full"
            />
          </div>

        </div>


        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70">

                <th className="px-5 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Beneficiary
                </th>

                <th className="px-5 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Scheme
                </th>

                <th className="px-5 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  District
                </th>

                <th className="px-5 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Days Missed
                </th>

                <th className="px-5 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Risk
                </th>

                <th className="px-5 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Likely Reason
                </th>

                <th className="px-5 py-3"></th>

              </tr>
            </thead>


            <tbody>

              {beneficiaries.map((beneficiary) => (
                <FailureRow
                  key={beneficiary.id}
                  beneficiary={beneficiary}
                />
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}


function FailureRow({ beneficiary }) {

  const riskStyles = {
    HIGH: "bg-red-50 text-red-600 border-red-100",
    MEDIUM: "bg-orange-50 text-orange-600 border-orange-100",
    LOW: "bg-emerald-50 text-emerald-600 border-emerald-100",
  };

  return (
    <tr className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition-colors">

      {/* Beneficiary */}
      <td className="px-5 py-4">

        <div className="flex items-center gap-3">

          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
            {beneficiary.name.charAt(0)}
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              {beneficiary.name}
            </p>

            <p className="text-[11px] text-slate-400 mt-0.5">
              {beneficiary.id}
            </p>
          </div>

        </div>

      </td>


      {/* Scheme */}
      <td className="px-5 py-4">

        <p className="text-sm text-slate-700 whitespace-nowrap">
          {beneficiary.scheme}
        </p>

      </td>


      {/* District */}
      <td className="px-5 py-4">

        <span className="text-sm text-slate-600">
          {beneficiary.district}
        </span>

      </td>


      {/* Days */}
      <td className="px-5 py-4">

        <span className="text-sm font-semibold text-slate-800">
          {beneficiary.daysMissed}
        </span>

        <span className="text-xs text-slate-400 ml-1">
          days
        </span>

      </td>


      {/* Risk */}
      <td className="px-5 py-4">

        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-md border text-[10px] font-bold tracking-wide ${
            riskStyles[beneficiary.risk]
          }`}
        >
          {beneficiary.risk}
        </span>

      </td>


      {/* Reason */}
      <td className="px-5 py-4">

        <span className="text-xs text-slate-600 whitespace-nowrap">
          {beneficiary.failureReason}
        </span>

      </td>


      {/* Action */}
      <td className="px-5 py-4">

        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
          <ArrowUpRight size={17} />
        </button>

      </td>

    </tr>
  );
}


export default SilentFailures;