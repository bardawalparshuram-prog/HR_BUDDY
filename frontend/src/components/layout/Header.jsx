import UserSwitcher from "./UserSwitcher";

export default function Header() {
  return (
    <header className="relative bg-gradient-to-r from-indigo-600 via-indigo-600 to-purple-600 px-6 py-3.5 flex items-center justify-between shadow-lg shadow-indigo-200/40">
      {/* Decorative dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/5 rounded-full" />
        <div className="absolute -bottom-8 left-1/3 w-32 h-32 bg-white/5 rounded-full" />
      </div>

      <div className="relative flex items-center gap-3">
        <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
          <span className="text-white font-bold text-sm">HR</span>
        </div>
        <div>
          <h1 className="text-lg font-bold text-white tracking-tight">HR Buddy</h1>
          <p className="text-[11px] text-indigo-200 font-medium">AI-Powered HR Assistant</p>
        </div>
      </div>
      <div className="relative">
        <UserSwitcher />
      </div>
    </header>
  );
}
