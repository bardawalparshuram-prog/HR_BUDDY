import { useUser } from "../../context/UserContext";

export default function UserSwitcher() {
  const { users, currentUser, switchUser } = useUser();

  if (!currentUser) return null;

  return (
    <div className="flex items-center gap-3">
      <div className="text-right hidden sm:block">
        <p className="text-sm font-semibold text-white">{currentUser.name}</p>
        <p className="text-[11px] text-indigo-200 capitalize">{currentUser.role}</p>
      </div>
      <div className="relative">
        <select
          value={currentUser.id}
          onChange={(e) => switchUser(Number(e.target.value))}
          className="appearance-none text-sm border border-white/25 rounded-lg px-3 py-1.5 pr-8 bg-white/15 text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/30 cursor-pointer hover:bg-white/25 transition-colors font-medium"
        >
          {users.map((u) => (
            <option key={u.id} value={u.id} className="text-gray-800 bg-white">
              {u.name} ({u.role})
            </option>
          ))}
        </select>
        <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/70 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
