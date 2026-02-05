import { Route, Routes } from "react-router-dom";
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import { useUser } from "./context/UserContext";
import ChatPage from "./pages/ChatPage";
import ManagerPage from "./pages/ManagerPage";

export default function App() {
  const { loading } = useUser();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="text-center animate-fade-in-up">
          <div className="relative w-16 h-16 mx-auto mb-5">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl rotate-6 opacity-20" />
            <div className="relative w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <span className="text-white font-bold text-xl">HR</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 justify-center">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse-soft" style={{ animationDelay: "0ms" }} />
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse-soft" style={{ animationDelay: "200ms" }} />
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse-soft" style={{ animationDelay: "400ms" }} />
          </div>
          <p className="text-sm text-gray-400 mt-3 font-medium">Loading HR Buddy</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-hidden">
          <Routes>
            <Route path="/" element={<ChatPage />} />
            <Route path="/manager" element={<ManagerPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
