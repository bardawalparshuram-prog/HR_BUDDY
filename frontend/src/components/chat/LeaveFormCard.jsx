import { useState } from "react";

export default function LeaveFormCard({ data, onConfirm, onCancel }) {
  const [form, setForm] = useState({
    leave_type: data.leave_type || "",
    start_date: data.start_date || "",
    end_date: data.end_date || "",
    reason: data.reason || "",
  });

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const leaveTypeColors = {
    casual: "from-blue-500 to-cyan-500",
    sick: "from-red-500 to-pink-500",
    earned: "from-emerald-500 to-teal-500",
    unpaid: "from-gray-500 to-slate-500",
  };

  return (
    <div className="bg-white border border-indigo-100 rounded-2xl p-5 shadow-lg shadow-indigo-100/30 max-w-md">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100">
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${leaveTypeColors[form.leave_type] || "from-indigo-500 to-purple-500"} flex items-center justify-center shadow-sm`}>
          <svg className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-900">Leave Application</h3>
          <p className="text-[11px] text-gray-400">Review & confirm your details</p>
        </div>
      </div>

      <div className="space-y-3.5">
        <div>
          <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Leave Type</label>
          <select
            value={form.leave_type}
            onChange={(e) => update("leave_type", e.target.value)}
            className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 focus:bg-white transition-all"
          >
            <option value="casual">Casual Leave</option>
            <option value="sick">Sick Leave</option>
            <option value="earned">Earned Leave</option>
            <option value="unpaid">Unpaid Leave</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Start Date</label>
            <input
              type="date"
              value={form.start_date}
              onChange={(e) => update("start_date", e.target.value)}
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 focus:bg-white transition-all"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">End Date</label>
            <input
              type="date"
              value={form.end_date}
              onChange={(e) => update("end_date", e.target.value)}
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 focus:bg-white transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Reason</label>
          <input
            type="text"
            value={form.reason}
            onChange={(e) => update("reason", e.target.value)}
            className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 focus:bg-white transition-all"
          />
        </div>
      </div>

      <div className="flex gap-2.5 mt-5">
        <button
          onClick={() => onConfirm(form)}
          className="flex-1 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-indigo-200/50 transition-all duration-200 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
          Confirm & Submit
        </button>
        <button
          onClick={onCancel}
          className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-all duration-200"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
