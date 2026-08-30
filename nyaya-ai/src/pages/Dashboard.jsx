import {
  Users,
  AlertTriangle,
  IndianRupee,
  ShieldAlert,
  CheckCircle,
  ArrowUpRight,
  Sparkles,
  TrendingUp,
  Activity,
} from "lucide-react";

import StatCard from "../components/StatCard";

function Dashboard() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto space-y-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-50 border border-blue-200/60 rounded-full text-[11px] font-semibold text-blue-700 mb-2">
            <Sparkles size={12} />
            <span>WELFARE DELIVERY INTELLIGENCE</span>
          </div>

          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
            Good evening, Administrator
          </h1>

          <p className="text-xs lg:text-sm text-slate-500 mt-1">
            Real-time proactive monitoring and silent failure detection across national schemes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-2 bg-white border border-slate-200 rounded-lg shadow-xs text-xs font-medium text-slate-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>System Operational</span>
          </div>
        </div>
      </div>

      {/* Statistics Cards - 5 columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-5">
        <StatCard
          title="Eligible Beneficiaries"
          value="12,486"
          description="Across monitored schemes"
          icon={Users}
        />

        <StatCard
          title="Benefits Received"
          value="11,239"
          description="Successful disbursements"
          icon={CheckCircle}
        />

        <StatCard
          title="Silent Failures"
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
          title="Amount at Risk"
          value="₹38.7L"
          description="Potentially missed benefits"
          icon={IndianRupee}
        />
      </div>

      {/* Main Intelligence Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Scheme Performance */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 lg:p-7 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <TrendingUp size={16} className="text-blue-600" />
                  <h2 className="text-base font-semibold text-slate-900">
                    Scheme Performance
                  </h2>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Benefit delivery efficiency rate across major welfare programs
                </p>
              </div>

              <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
                <ArrowUpRight size={18} />
              </button>
            </div>

            <div className="space-y-6 mt-6">
              <ProgressBar
                name="Senior Citizen Pension"
                value={92}
              />

              <ProgressBar
                name="Student Scholarship"
                value={81}
              />

              <ProgressBar
                name="Housing Subsidy"
                value={74}
              />

              <ProgressBar
                name="Ration Support"
                value={88}
              />
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span>Last calculated: Just now</span>
            <span className="font-medium text-slate-600">Average Efficiency: 83.7%</span>
          </div>
        </div>

        {/* Silent Failure Alert Banner */}
        <div className="relative overflow-hidden bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 lg:p-8 shadow-md flex flex-col justify-between">

          {/* Glowing Radial Accent */}
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-red-500/10 text-red-400 rounded-xl border border-red-500/20 shrink-0">
                  <AlertTriangle size={20} />
                </div>

                <div>
                  <h2 className="text-base font-semibold text-white">
                    Silent Failure Alert
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Immediate intervention required
                  </p>
                </div>
              </div>

              <span className="px-2.5 py-1 text-[11px] font-semibold bg-red-500/15 text-red-400 border border-red-500/30 rounded-md uppercase tracking-wider shrink-0">
                HIGH PRIORITY
              </span>
            </div>

            <div className="mt-8">
              <div className="flex items-baseline gap-3">
                <p className="text-4xl lg:text-5xl font-bold tracking-tight text-white">
                  1,247
                </p>
                <span className="text-xs text-red-400 font-medium bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">
                  +4.2% from last week
                </span>
              </div>

              <p className="text-xs lg:text-sm text-slate-300 mt-3 leading-relaxed max-w-lg">
                Identified eligible beneficiaries who missed scheduled disbursements due to algorithmic or administrative anomalies across monitored schemes.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between">
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-xs font-semibold shadow-xs transition-all duration-150">
              <span>View Silent Failures</span>
              <ArrowUpRight size={15} />
            </button>

            <span className="text-[11px] text-slate-400 hidden sm:inline-block">
              Auto-triaged by NYAYA Intelligence Engine
            </span>
          </div>

        </div>

      </div>

      {/* Bottom Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
        <InsightCard
          title="Regional Anomaly"
          value="18.1%"
          description="Highest localized failure rate detected in Madurai district"
          badge="District Alert"
        />

        <InsightCard
          title="Average Resolution"
          value="4.2 days"
          description="Average turnaround time to resolve flagged cases"
          badge="SLA Metric"
        />

        <InsightCard
          title="Preventive Alerts"
          value="87"
          description="Beneficiaries flagged at high risk of failure in next cycle"
          badge="Predictive AI"
        />
      </div>

    </div>
  );
}

function ProgressBar({ name, value }) {
  return (
    <div>
      <div className="flex justify-between items-center text-xs mb-2">
        <span className="font-medium text-slate-700">
          {name}
        </span>
        <span className="font-semibold text-slate-900">
          {value}%
        </span>
      </div>

      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function InsightCard({ title, value, description, badge }) {
  return (
    <div className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-xs hover:border-slate-300 transition-all duration-200 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            {title}
          </p>
          {badge && (
            <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
              {badge}
            </span>
          )}
        </div>

        <p className="text-2xl font-bold text-slate-900 mt-3 tracking-tight">
          {value}
        </p>
      </div>

      <p className="text-xs text-slate-500 mt-3 leading-normal">
        {description}
      </p>
    </div>
  );
}

export default Dashboard;