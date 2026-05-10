import { NavLink } from "react-router-dom";
import { GraduationCap, LayoutDashboard, UserPlus, Users, UserCircle } from "lucide-react";

export default function Navbar() {
  const navItems = [
    { label: "Dashboard", path: "/", icon: LayoutDashboard },
    { label: "Register", path: "/register", icon: UserPlus },
    { label: "Attendance", path: "/attendance", icon: Users },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="bg-indigo-500/10 p-2 rounded-lg text-indigo-400">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              Smart<span className="text-indigo-400">Attendance</span>
            </span>
          </div>

          {/* Links */}
          <div className="hidden sm:flex sm:items-center sm:space-x-1">
            {navItems.map(({ label, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-indigo-500/10 text-indigo-400"
                      : "text-slate-400 hover:bg-surface-hover hover:text-slate-200"
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {label}
              </NavLink>
            ))}
          </div>

          {/* Right section (Profile) */}
          <div className="flex items-center">
            <button className="p-2 text-slate-400 hover:text-slate-200 transition-colors rounded-full hover:bg-surface-hover">
              <UserCircle className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
