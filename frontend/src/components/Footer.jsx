import { Link } from "react-router-dom";
import { Globe, Mail, ArrowUpRight } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-ink border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(212,164,58,0.04),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 group mb-5 w-fit">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brass to-brassLight flex items-center justify-center shadow-[0_0_15px_rgba(212,164,58,0.4)]">
                <span className="font-display font-bold text-ink text-xl">
                  C
                </span>
              </div>

              <span className="font-display text-xl font-semibold tracking-tight text-parchment ml-1">
                CampusConnect <span className="text-brass">Resolve</span>
              </span>
            </Link>

            <p className="text-slate text-sm max-w-xs mb-6 leading-relaxed">
              AI-powered Campus Grievance & Lost-and-Found platform. Every issue
              traced, routed, and resolved with absolute transparency.
            </p>

            <div className="flex gap-3">
              {[
                { icon: Globe, href: "#", label: "Website" },
                { icon: Mail, href: "#", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-slate hover:text-parchment hover:bg-white/10 hover:border-white/15 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-xs font-semibold text-parchment uppercase tracking-widest mb-5">
              Platform
            </h4>

            <ul className="space-y-3">
              {[
                { label: "Raise Complaint", to: "/register" },
                { label: "Lost & Found", to: "/lostfound" },
                { label: "Staff Login", to: "/login" },
                { label: "Admin Portal", to: "/login" },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-slate text-sm hover:text-brass transition-colors flex items-center gap-1 group"
                  >
                    {label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold text-parchment uppercase tracking-widest mb-5">
              Legal
            </h4>

            <ul className="space-y-3">
              {[
                "Privacy Policy",
                "Terms of Service",
                "Cookie Policy",
                "Contact Us",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-slate text-sm hover:text-brass transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate text-sm">
            © {new Date().getFullYear()} CampusConnect Resolve. All rights
            reserved.
          </p>

          <div className="flex items-center gap-4 text-sm text-slate">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              All systems operational
            </div>

            <span className="text-white/20">·</span>

            <span>v2.0.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};