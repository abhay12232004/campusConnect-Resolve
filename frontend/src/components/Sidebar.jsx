import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { 
  LayoutDashboard, 
  FileText, 
  PlusCircle, 
  Settings, 
  PackageSearch,
  Users,
  LogOut,
  ChevronRight
} from "lucide-react";

export const Sidebar = ({ id }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const getLinks = () => {
    switch (user?.role) {
      case "student":
        return [
          { name: "Overview", path: "/student", icon: LayoutDashboard },
          { name: "My Complaints", path: "/student/complaints", icon: FileText },
          { name: "Raise Complaint", path: "/student/new", icon: PlusCircle },
          { name: "Lost & Found", path: "/lostfound", icon: PackageSearch },
        ];
      case "staff":
        return [
          { name: "Dashboard", path: "/staff", icon: LayoutDashboard },
          { name: "Lost & Found", path: "/lostfound", icon: PackageSearch },
        ];
      case "admin":
        return [
          { name: "Analytics", path: "/admin", icon: LayoutDashboard },
          { name: "Users", path: "/admin/users", icon: Users },
          { name: "Lost & Found", path: "/lostfound", icon: PackageSearch },
        ];
      default:
        return [];
    }
  };

  const links = getLinks();

  return (
    <div id={id} className="w-[260px] h-[calc(100vh-100px)] sticky top-[80px] flex-col bg-inkLight/20 backdrop-blur-2xl border border-white/5 rounded-[32px] p-5 shadow-2xl hidden lg:flex">
      <div className="mb-10 px-3 mt-4">
        <p className="text-[10px] uppercase tracking-widest text-slate font-bold mb-1.5 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          Active Role
        </p>
        <p className="text-parchment capitalize font-display text-2xl font-bold">{user?.role}</p>
      </div>

      <nav className="flex-1 space-y-1.5">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          const Icon = link.icon;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-300 relative group",
                isActive ? "text-brass font-semibold" : "text-slate hover:text-parchment hover:bg-white/5"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-brass/10 border border-brass/20 rounded-2xl shadow-[0_0_15px_rgba(212,164,58,0.1)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <Icon className={cn("w-5 h-5 relative z-10 transition-transform duration-300", isActive ? "text-brass scale-110" : "text-slate group-hover:text-parchment")} />
              <span className="relative z-10 text-sm tracking-wide">{link.name}</span>
              {isActive && <ChevronRight className="w-4 h-4 ml-auto text-brass relative z-10" />}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-1.5 border-t border-white/5 pt-4">
        <Link to="#" className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-slate hover:text-parchment hover:bg-white/5 transition-colors text-sm font-medium tracking-wide">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </Link>
        <button onClick={logout} className="w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-danger/80 hover:text-danger hover:bg-danger/10 transition-colors text-sm font-medium tracking-wide text-left">
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};
