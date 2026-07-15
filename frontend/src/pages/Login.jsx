import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ShieldCheck, Zap, Activity, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/Button.jsx";
import { Input } from "../components/ui/Input.jsx";
import { Card } from "../components/ui/Card.jsx";

const dashboardForRole = { student: "/student", staff: "/staff", admin: "/admin" };

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      navigate(dashboardForRole[data.role] || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink flex selection:bg-brass/30 selection:text-brassLight">
      {/* Left Side - Branding & Illustration */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-12 overflow-hidden border-r border-white/5">
        <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-br from-inkLight/80 via-ink to-ink pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brass/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2 group w-fit">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brass to-brassLight flex items-center justify-center shadow-[0_0_20px_rgba(212,164,58,0.4)] group-hover:shadow-[0_0_30px_rgba(212,164,58,0.6)] transition-all">
              <span className="font-display font-bold text-ink text-2xl">C</span>
            </div>
            <span className="font-display text-2xl font-semibold tracking-tight text-parchment ml-1">
              CampusConnect <span className="text-brass">Resolve</span>
            </span>
          </Link>
        </div>

        <div className="relative z-10 max-w-lg mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brass/10 border border-brass/25 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brass animate-pulse" />
              <span className="text-xs font-medium text-brass uppercase tracking-wider">Welcome Back</span>
            </div>
            <h1 className="font-display text-5xl font-bold text-parchment leading-[1.1] mb-6">
              The fastest way to resolve campus issues.
            </h1>
            <p className="text-lg text-slate leading-relaxed mb-12">
              Connect directly with the right department. No middle-men. No lost paperwork. Just absolute transparency.
            </p>
          </motion.div>

          <div className="space-y-8">
            {[
              { icon: Zap, title: "AI-Powered Routing", desc: "Instantly hits the right inbox without manual sorting." },
              { icon: Activity, title: "Live Tracking", desc: "Watch the progress of your complaint in real-time." },
              { icon: ShieldCheck, title: "Secure & Verified", desc: "Role-based access control keeps your data safe." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + (i * 0.1) }}
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-brass/30 group-hover:bg-brass/5 transition-all">
                  <feature.icon className="w-5 h-5 text-brass" />
                </div>
                <div>
                  <h3 className="text-parchment font-medium text-base mb-1">{feature.title}</h3>
                  <p className="text-sm text-slate leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-8 mt-20 border-t border-white/10 pt-8">
          <div>
            <p className="font-display text-3xl font-bold text-parchment mb-1">96%</p>
            <p className="text-xs uppercase tracking-wider font-semibold text-slate">Resolution Rate</p>
          </div>
          <div className="w-[1px] h-12 bg-white/10" />
          <div>
            <p className="font-display text-3xl font-bold text-parchment mb-1">1200+</p>
            <p className="text-xs uppercase tracking-wider font-semibold text-slate">Active Students</p>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative bg-ink">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,164,58,0.03)_0%,transparent_70%)] pointer-events-none" />
        
        {/* Top Right Register Link for Mobile */}
        <div className="absolute top-8 right-8 z-20 lg:hidden">
           <Link to="/register" className="text-sm text-parchment font-medium hover:text-brass transition-colors">Create account</Link>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.4 }}
          className="w-full max-w-[400px] relative z-10"
        >
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-parchment mb-2">Sign In</h2>
            <p className="text-slate">Enter your credentials to access your portal</p>
          </div>

          <Card className="p-8 shadow-2xl shadow-black/50 border-white/5 bg-inkLight/40 backdrop-blur-xl">
            <AnimatePresence mode="popLayout">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10, height: 0 }} 
                  animate={{ opacity: 1, y: 0, height: "auto" }} 
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  className="mb-6 bg-danger/10 border border-danger/20 text-danger text-sm rounded-xl p-3 flex items-center justify-center gap-2"
                >
                  <Activity className="w-4 h-4 shrink-0" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Email Address"
                id="email" name="email" type="email" required autoFocus
                value={form.email} onChange={handleChange}
              />

              <div className="relative">
                <Input
                  label="Password"
                  id="password" name="password" 
                  type={showPassword ? "text" : "password"} required
                  value={form.password} onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate hover:text-parchment transition-colors focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative flex items-center justify-center w-4 h-4 rounded border border-white/20 bg-inkLight group-hover:border-brass/50 transition-colors">
                    <input type="checkbox" className="absolute opacity-0 w-full h-full cursor-pointer peer" />
                    <div className="w-2 h-2 rounded-sm bg-brass scale-0 peer-checked:scale-100 transition-transform" />
                  </div>
                  <span className="text-sm text-slate group-hover:text-parchment transition-colors">Remember me</span>
                </label>
                <a href="#" className="text-sm text-brass hover:text-brassLight transition-colors font-medium">Forgot password?</a>
              </div>

              <Button type="submit" isLoading={loading} className="w-full mt-4 glow-brass">
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </Card>

          <p className="text-sm text-slate text-center mt-8 hidden lg:block">
            Don't have an account? <Link to="/register" className="text-parchment font-semibold hover:text-brass transition-colors ml-1">Create an account</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
