import { NavLink } from "react-router-dom";
import { useUser } from "../../context/UserContext";

export default function Sidebar() {
  const { currentUser } = useUser();

  const linkClass = ({ isActive }) =>
    `group flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 shadow-sm shadow-indigo-100"
        : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
    }`;

  const iconClass = (isActive) =>
    `w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${
      isActive ? "text-indigo-600" : ""
    }`;

  return (
    <aside className="w-64 bg-white border-r border-gray-100 p-4 flex flex-col gap-1.5">
      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-4 mb-2">
        Menu
      </p>

      <NavLink to="/" className={linkClass}>
        {({ isActive }) => (
          <>
            <svg className={iconClass(isActive)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span>Chat Assistant</span>
            {isActive && (
              <span className="ml-auto w-1.5 h-1.5 bg-indigo-500 rounded-full" />
            )}
          </>
        )}
      </NavLink>

      {currentUser?.role === "manager" && (
        <NavLink to="/manager" className={linkClass}>
          {({ isActive }) => (
            <>
              <svg className={iconClass(isActive)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              <span>Leave Approvals</span>
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 bg-indigo-500 rounded-full" />
              )}
            </>
          )}
        </NavLink>
      )}

      {/* Bottom section */}
      <div className="mt-auto pt-4 border-t border-gray-100">
        <div className="px-4 py-3 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-2 h-2 bg-green-400 rounded-full" />
            <span className="text-xs font-semibold text-gray-700">AI Status</span>
          </div>
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Llama 3.3 70B is online and ready to assist you.
          </p>
        </div>
      </div>
    </aside>
  );
}
