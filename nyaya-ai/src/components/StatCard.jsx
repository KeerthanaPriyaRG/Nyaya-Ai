function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="group bg-white border border-slate-200/90 rounded-xl p-5 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between">

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium text-slate-500 truncate">
          {title}
        </p>

        <div className="p-2 bg-slate-50 text-slate-600 border border-slate-100 rounded-lg group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-100 transition-colors shrink-0">
          <Icon size={18} />
        </div>
      </div>

      <div className="mt-4">
        <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
          {value}
        </h2>

        <p className="text-[11px] font-medium text-slate-400 mt-1 truncate">
          {description}
        </p>
      </div>

    </div>
  );
}

export default StatCard;