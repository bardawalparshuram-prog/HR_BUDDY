import { useCallback, useEffect, useState } from "react";
import { api } from "../../api/client";
import { useUser } from "../../context/UserContext";
import ApprovalModal from "./ApprovalModal";
import LeaveRequestCard from "./LeaveRequestCard";

export default function ManagerDashboard() {
  const { currentUser } = useUser();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLeave, setSelectedLeave] = useState(null);

  const fetchLeaves = useCallback(() => {
    if (!currentUser) return;
    setLoading(true);
    api
      .getPendingLeaves(currentUser.id)
      .then(setLeaves)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [currentUser]);

  useEffect(() => {
    fetchLeaves();
  }, [fetchLeaves]);

  const handleReview = async (leaveId, action, comment) => {
    await api.reviewLeave({ leave_id: leaveId, action, comment });
    fetchLeaves();
  };

  return (
    <div className="h-full bg-gradient-to-b from-slate-50 to-white overflow-y-auto chat-scroll">
      <div className="p-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200/40">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Leave Approvals</h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Review and manage pending leave requests from your team.
              </p>
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-6 flex gap-4">
            <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{leaves.length}</p>
                  <p className="text-[11px] text-gray-500 font-medium">Pending Requests</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-10 h-10 border-4 border-indigo-100 border-t-indigo-500 rounded-full animate-spin" />
            <p className="text-sm text-gray-400 mt-4 font-medium">Loading requests...</p>
          </div>
        ) : leaves.length === 0 ? (
          <div className="text-center py-16 animate-fade-in-up">
            <div className="relative inline-block mb-5">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl blur-xl opacity-15 scale-110" />
              <div className="relative w-20 h-20 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl flex items-center justify-center border border-emerald-100">
                <svg className="w-10 h-10 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg font-bold text-gray-900">All caught up!</h3>
            <p className="text-sm text-gray-500 mt-1.5 max-w-xs mx-auto">
              No pending leave requests from your team. Check back later.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 animate-fade-in-up">
            {leaves.map((leave, i) => (
              <div key={leave.id} style={{ animationDelay: `${i * 80}ms` }} className="animate-fade-in-up">
                <LeaveRequestCard
                  leave={leave}
                  onReview={setSelectedLeave}
                />
              </div>
            ))}
          </div>
        )}

        {selectedLeave && (
          <ApprovalModal
            leave={selectedLeave}
            onClose={() => setSelectedLeave(null)}
            onSubmit={handleReview}
          />
        )}
      </div>
    </div>
  );
}
