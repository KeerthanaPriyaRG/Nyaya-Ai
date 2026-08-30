import { Bell, Search, ShieldCheck } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 z-40 h-16 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 flex items-center justify-between px-8 select-none">

      {/* Left Side Breadcrumb / Platform Title */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <span className="text-slate-400">National Intelligence Desk</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-800 font-semibold">Overview</span>
        </div>
      </div>

      {/* Right Side Search, Actions & Profile */}
      <div className="flex items-center gap-4">

        {/* Quick Search Placeholder */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100/80 border border-slate-200/80 rounded-lg text-slate-400 text-xs w-56">
          <Search size={14} />
          <span>Search scheme or ID...</span>
        </div>

        <div className="h-4 w-px bg-slate-200"></div>

        {/* Notifications */}
        <button className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-200/80">
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center text-xs font-semibold shadow-xs">
              A
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white"></div>
          </div>

          <div className="hidden md:block text-left">
            <div className="flex items-center gap-1">
              <p className="text-xs font-semibold text-slate-900 leading-tight">
                Administrator
              </p>
              <ShieldCheck size={12} className="text-blue-600" />
            </div>
            <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
              Governance Officer
            </p>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Navbar;