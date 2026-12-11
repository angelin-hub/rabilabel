import { useAuth } from "@/context/AuthContext";
import { FiBell } from "react-icons/fi";

export default function AdminHeader() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between ml-0 md:ml-0">
      <div className="md:hidden w-8" />
      <div className="hidden md:block">
        <p className="text-xs text-gray-400">RABI&apos;S LABEL Admin</p>
      </div>
      <div className="flex items-center gap-3 ml-auto">
        <button className="p-2 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all relative">
          <FiBell size={18} />
        </button>
        <div className="flex items-center gap-2 pl-3 border-l border-gray-100">
          <div className="w-8 h-8 rounded-full bg-blush-100 flex items-center justify-center text-blush-500 text-sm font-bold">
            {user?.name?.[0] ?? "A"}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-charcoal">
              {user?.name ?? "Admin"}
            </p>
            <p className="text-xs text-gray-400">{user?.email}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
