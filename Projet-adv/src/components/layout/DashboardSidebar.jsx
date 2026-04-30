import {
  Award,
  ClipboardList,
  FileText,
  Home,
  LayoutDashboard,
  LogOut,
  Settings,
  UserCircle,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/registration", label: "Registration", icon: ClipboardList },
  { to: "/submit-paper", label: "Submit Paper", icon: FileText },
  { to: "/submissions", label: "Submissions", icon: Home },
  { to: "/certificates", label: "Certificates", icon: Award },
];

export default function DashboardSidebar() {
  return (
    <aside className="flex h-full flex-col border-r border-line bg-white px-5 py-6">
      <div className="mb-8 font-headline text-base font-extrabold text-primary">ISCP 2026</div>
      <nav className="space-y-1">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive ? "bg-primary/5 text-primary" : "text-soft hover:bg-slate-50 hover:text-primary"
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto space-y-4">
        <div className="flex items-center gap-3 rounded-2xl bg-[#f7f8f9] p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
            <UserCircle size={18} />
          </div>
          <div>
            <p className="font-medium text-primary">Amina Belhadj</p>
            <p className="text-xs text-soft">Doctoral Researcher</p>
          </div>
        </div>
        <div className="space-y-1 text-sm text-soft">
          <div className="flex items-center gap-3 rounded-xl px-3 py-2">
            <Settings size={16} />
            Settings
          </div>
          <div className="flex items-center gap-3 rounded-xl px-3 py-2">
            <LogOut size={16} />
            Logout
          </div>
        </div>
      </div>
    </aside>
  );
}
