export default function LeaveRequestCard({ leave, onReview }) {
  const leaveColors = {
    casual: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
    sick: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
    earned: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
    unpaid: { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" },
  };

  const colors = leaveColors[leave.leave_type] || leaveColors.casual;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-200 group">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
            <span className="text-sm font-bold text-indigo-600">
              {leave.employee_name?.split(" ").map(n => n[0]).join("")}
            </span>
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900">{leave.employee_name}</h4>
            <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide ${colors.bg} ${colors.text}`}>
              {leave.leave_type} Leave
            </span>
          </div>
        </div>
        <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[11px] font-semibold border border-amber-100 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
          Pending
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="bg-gray-50 rounded-xl px-3.5 py-2.5">
          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">From</span>
          <p className="text-sm font-semibold text-gray-800 mt-0.5">{leave.start_date}</p>
        </div>
        <div className="bg-gray-50 rounded-xl px-3.5 py-2.5">
          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">To</span>
          <p className="text-sm font-semibold text-gray-800 mt-0.5">{leave.end_date}</p>
        </div>
      </div>

      <div className="mt-3 bg-gray-50 rounded-xl px-3.5 py-2.5">
        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Reason</span>
        <p className="text-sm text-gray-700 mt-0.5">{leave.reason}</p>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => onReview(leave)}
          className="flex-1 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-indigo-200/50 transition-all duration-200 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
          Review Request
        </button>
      </div>
    </div>
  );
}
