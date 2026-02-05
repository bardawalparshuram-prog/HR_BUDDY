import { useState } from "react";

export default function ApprovalModal({ leave, onClose, onSubmit }) {
  const [action, setAction] = useState("approve");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setSubmitting(true);
    await onSubmit(leave.id, action, comment || null);
    setSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-scale-in">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-sm">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Review Leave Request</h3>
            <p className="text-xs text-gray-500">
              {leave.employee_name} &mdash; {leave.leave_type} leave
            </p>
          </div>
        </div>

        {/* Leave details */}
        <div className="bg-gray-50 rounded-xl p-3.5 mb-5 grid grid-cols-2 gap-2 text-xs">
          <div>
            <span className="text-gray-400 font-semibold uppercase text-[10px] tracking-wider">From</span>
            <p className="font-semibold text-gray-700 mt-0.5">{leave.start_date}</p>
          </div>
          <div>
            <span className="text-gray-400 font-semibold uppercase text-[10px] tracking-wider">To</span>
            <p className="font-semibold text-gray-700 mt-0.5">{leave.end_date}</p>
          </div>
          <div className="col-span-2 mt-1">
            <span className="text-gray-400 font-semibold uppercase text-[10px] tracking-wider">Reason</span>
            <p className="font-medium text-gray-700 mt-0.5">{leave.reason}</p>
          </div>
        </div>

        {/* Decision buttons */}
        <div className="mb-4">
          <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2.5">Your Decision</label>
          <div className="flex gap-3">
            <button
              onClick={() => setAction("approve")}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all duration-200 flex items-center justify-center gap-2 ${
                action === "approve"
                  ? "border-emerald-400 bg-emerald-50 text-emerald-700 shadow-sm shadow-emerald-100"
                  : "border-gray-200 text-gray-500 hover:border-gray-300"
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              Approve
            </button>
            <button
              onClick={() => setAction("reject")}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all duration-200 flex items-center justify-center gap-2 ${
                action === "reject"
                  ? "border-red-400 bg-red-50 text-red-700 shadow-sm shadow-red-100"
                  : "border-gray-200 text-gray-500 hover:border-gray-300"
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Reject
            </button>
          </div>
        </div>

        {/* Comment */}
        <div className="mb-5">
          <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            Comment (optional)
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 focus:bg-white resize-none transition-all"
            placeholder="Add a note for the employee..."
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 ${
              action === "approve"
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 hover:shadow-lg hover:shadow-emerald-200/50"
                : "bg-gradient-to-r from-red-500 to-pink-500 hover:shadow-lg hover:shadow-red-200/50"
            } disabled:opacity-50 disabled:shadow-none`}
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Submitting...
              </>
            ) : (
              action === "approve" ? "Approve Leave" : "Reject Leave"
            )}
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-all duration-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
