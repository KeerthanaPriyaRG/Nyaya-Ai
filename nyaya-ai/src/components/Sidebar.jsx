import {
  LayoutDashboard,
  AlertTriangle,
  Users,
  Brain,
  Map,
  ClipboardCheck,
  Shield,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Silent Failures",
      path: "/silent-failures",
      icon: AlertTriangle,
    },
    {
      name: "Beneficiaries",
      path: "/beneficiaries",
      icon: Users,
    },
    {
      name: "AI Investigation",
      path: "/ai-investigation",
      icon: Brain,
    },
    {
      name: "Regional Intelligence",
      path: "/regional",
      icon: Map,
    },
    {
      name: "Action Center",
      path: "/actions",
      icon: ClipboardCheck,
    },
  ];

  return (
    <aside className="fixed left-0 top-0 z-50 h-screen w-64 bg-slate-950 text-slate-300 border-r border-slate-800/80 flex flex-col justify-between select-none">
      
      {/* Upper Brand Section */}
      <div>
        <div className="px-6 py-5 border-b border-slate-800/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg border border-blue-500/30 flex items-center justify-center">
              <Shield size={18} className="text-blue-400" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white leading-none">
                NYAYA <span className="text-blue-400 font-extrabold">AI</span>
              </h1>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-medium mt-1">
                Gov Intelligence
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-3 space-y-1 mt-2">
          <div className="px-3 py-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Core Modules
          </div>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                    isActive
                      ? "bg-blue-600/15 text-blue-400 border-l-2 border-blue-500 font-semibold"
                      : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                  }`
                }
              >
                <Icon size={17} className="shrink-0" />
                <span className="truncate">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer System Status */}
      <div className="p-4 m-3 bg-slate-900/80 border border-slate-800 rounded-xl">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-medium text-slate-300">Live Engine v2.4</span>
        </div>
        <p className="text-[11px] text-slate-400 mt-1">
          Monitoring 14 National Welfare Schemes
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;