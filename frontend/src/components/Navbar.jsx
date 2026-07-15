import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useSocket } from "../context/SocketContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, LogOut, ChevronDown, Sun, Moon, Compass } from "lucide-react";
import { cn } from "../lib/utils";
import { Button } from "./ui/Button.jsx";

const dashboardForRole = { student: "/student", staff: "/staff", admin: "/admin" };

const Navbar = () => {
  const { user, logout } = useAuth();
  const socket = useSocket();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifs, setShowNotifs] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleTourClick = () => {
    // Dispatch a custom event to trigger the tour from any page
    window.dispatchEvent(new CustomEvent("start-campus-tour"));
  };

  const navLinks = user
    ? [
        { name: "Dashboard", path: dashboardForRole[user.role] },
        { name: "Lost & Found", path: "/lostfound" },
      ]
    : [
        { name: "Home", path: "/" },
      ];

  const unreadCount = socket?.notifications?.length || 0;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300",
        scrolled
          ? "bg-ink/80 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
          : "bg-transparent py-5"
      )}
    >
      {/* Logo */}
      <Link id="tour-logo" to="/" className="flex items-center gap-2 group w-fit">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brass to-brassLight flex items-center justify-center shadow-[0_0_15px_rgba(212,164,58,0.4)] group-hover:shadow-[0_0_25px_rgba(212,164,58,0.6)] transition-all">
          <span className="font-display font-bold text-ink text-lg">C</span>
        </div>
        <span className="font-display text-xl font-semibold tracking-tight text-parchment ml-1">
          CampusConnect <span className="text-brass">Resolve</span>
        </span>
      </Link>

      {/* Center Nav */}
      <nav className="hidden md:flex items-center gap-1 bg-inkLight/40 border border-white/10 rounded-full p-1 backdrop-blur-md shadow-inner">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path || (link.path !== "/" && location.pathname.startsWith(link.path));
          return (
            <Link key={link.path} to={link.path} className="relative px-5 py-2 text-sm font-medium rounded-full transition-colors">
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className={cn("relative z-10", isActive ? "text-parchment" : "text-slate hover:text-parchment")}>
                {link.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Right Side Actions */}
      <div className="flex items-center gap-2">

        {/* Theme Toggle */}
        <motion.button
          id="tour-theme-toggle"
          onClick={toggleTheme}
          whileTap={{ scale: 0.85 }}
          className={cn(
            "relative p-2.5 rounded-full transition-all duration-200 group overflow-hidden",
            "text-slate hover:text-parchment",
            isDark ? "hover:bg-white/5" : "hover:bg-black/5"
          )}
          aria-label="Toggle theme"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="sun"
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
              >
                <Sun className="w-5 h-5 text-brass" />
              </motion.div>
            ) : (
              <motion.div
                key="moon"
                initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
              >
                <Moon className="w-5 h-5 text-slate" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Tour Guide Button - show when user is logged in on a dashboard */}
        {user && (
          <motion.button
            onClick={handleTourClick}
            whileTap={{ scale: 0.85 }}
            className="p-2.5 rounded-full text-slate hover:text-brass transition-colors hover:bg-brass/5"
            aria-label="Start Tour"
            title="Start Guided Tour"
          >
            <Compass className="w-5 h-5" />
          </motion.button>
        )}

        {user ? (
          <>
            <div className="h-6 w-px bg-white/10 mx-1" />

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifs((s) => !s)}
                className={cn(
                  "relative p-2.5 rounded-full transition-colors",
                  showNotifs ? "bg-white/10 text-parchment" : "text-slate hover:text-parchment hover:bg-white/5"
                )}
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-brass rounded-full border-2 border-ink animate-pulse" />
                )}
              </button>

              <AnimatePresence>
                {showNotifs && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-80 bg-inkLight/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
                      <h3 className="font-semibold text-parchment text-sm">Notifications</h3>
                      {unreadCount > 0 && (
                        <span className="bg-brass/20 text-brass text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold">
                          {unreadCount} new
                        </span>
                      )}
                    </div>
                    <div className="max-h-80 overflow-y-auto p-2">
                      {unreadCount === 0 ? (
                        <div className="p-8 text-center text-slate flex flex-col items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                            <Bell className="w-5 h-5 opacity-40" />
                          </div>
                          <p className="text-sm">You're all caught up!</p>
                        </div>
                      ) : (
                        socket.notifications.map((n, i) => (
                          <div key={i} className="p-3 hover:bg-white/5 rounded-xl transition-colors cursor-default mb-1 last:mb-0 flex gap-3 items-start">
                            <div className="w-2 h-2 rounded-full bg-brass mt-1.5 shrink-0" />
                            <div>
                              <p className="text-sm text-parchment/90 leading-relaxed">{n.message}</p>
                              <p className="text-[10px] text-slate mt-1 uppercase tracking-wider font-semibold">Just now</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="h-6 w-px bg-white/10 mx-1 hidden sm:block" />

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-3 p-1.5 pr-3 rounded-full hover:bg-white/5 transition-colors border border-transparent hover:border-white/10"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brass to-brassLight flex items-center justify-center text-ink font-bold text-sm shrink-0">
                  {user.name.charAt(0)}
                </div>
                <div className="flex flex-col items-start hidden sm:flex">
                  <span className="text-sm font-semibold text-parchment leading-none mb-1">{user.name.split(" ")[0]}</span>
                  <span className="text-[10px] text-slate uppercase tracking-wider font-bold leading-none">{user.role}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-slate hidden sm:block" />
              </button>

              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-48 bg-inkLight/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 p-1"
                  >
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-danger hover:bg-danger/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-slate hover:text-parchment transition-colors px-3 py-2 hidden sm:block">
              Sign in
            </Link>
            <Link to="/register">
              <Button size="sm" className="glow-brass-sm">
                Get Started
              </Button>
            </Link>
          </div>
        )}
      </div>
    </motion.header>
  );
};

export default Navbar;
