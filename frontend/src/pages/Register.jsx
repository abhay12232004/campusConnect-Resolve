import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ShieldCheck, Zap, Activity, CheckCircle2, ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "../components/ui/Button.jsx";
import { Input } from "../components/ui/Input.jsx";
import { Card } from "../components/ui/Card.jsx";
import { cn } from "../lib/utils.js";

const departments = ["Hostel", "Mess", "Academics", "Infrastructure", "Library", "Transport", "Security", "Medical", "Examination", "Scholarship", "Placement Cell", "Other"];
const dashboardForRole = { student: "/student", staff: "/staff" };

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", email: "", password: "", role: "student", registrationNo: "", department: departments[0],
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const getPasswordStrength = (pass) => {
    if (pass.length === 0) return 0;
    if (pass.length < 6) return 25;
    if (pass.length < 8) return 50;
    if (/[A-Z]/.test(pass) && /[0-9]/.test(pass)) return 100;
    return 75;
  };

  const strength = getPasswordStrength(form.password);

  const handleNext = () => {
    setError("");
    if (!form.name || !form.email || form.password.length < 6) {
      setError("Please fill all required fields correctly (Password min 6 chars).");
      return;
    }
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await register(form);
      setSuccess(true);
      setTimeout(() => navigate(dashboardForRole[data.role] || "/"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
      setStep(1); // Go back if error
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
              <span className="text-xs font-medium text-brass uppercase tracking-wider">Join Us</span>
            </div>
            <h1 className="font-display text-5xl font-bold text-parchment leading-[1.1] mb-6">
              Join the automated campus network.
            </h1>
            <p className="text-lg text-slate leading-relaxed mb-12">
              Create an account to start raising complaints or claiming lost items in seconds. Experience full transparency.
            </p>
          </motion.div>

          <div className="space-y-8">
            {[
              { icon: Zap, title: "Raise issues in 60s", desc: "No paperwork, no running around." },
              { icon: Activity, title: "Track it live", desc: "Get notifications as your issue is fixed." },
              { icon: ShieldCheck, title: "Complete Transparency", desc: "Rate the resolution quality once done." }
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
      </div>

      {/* Right Side - Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative bg-ink">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,164,58,0.03)_0%,transparent_70%)] pointer-events-none" />
        
        {/* Top Right Login Link for Mobile */}
        <div className="absolute top-8 right-8 z-20 lg:hidden">
           <Link to="/login" className="text-sm text-parchment font-medium hover:text-brass transition-colors">Sign in</Link>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.4 }}
          className="w-full max-w-[420px] relative z-10"
        >
          {success ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              className="text-center bg-inkLight/40 backdrop-blur-xl border border-white/10 rounded-2xl p-12 shadow-2xl"
            >
              <motion.div 
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }}
                className="w-20 h-20 rounded-full bg-success/20 border border-success/30 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(16,185,129,0.2)]"
              >
                <CheckCircle2 className="w-10 h-10 text-success" />
              </motion.div>
              <h2 className="font-display text-3xl font-bold text-parchment mb-3">Account Created!</h2>
              <p className="text-slate">Redirecting to your dashboard...</p>
            </motion.div>
          ) : (
            <>
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-3xl font-bold text-parchment">Create Account</h2>
                  <div className="flex gap-2">
                    <span className={cn("w-2 h-2 rounded-full transition-all", step === 1 ? "bg-brass w-6 shadow-[0_0_10px_rgba(212,164,58,0.5)]" : "bg-white/20")} />
                    <span className={cn("w-2 h-2 rounded-full transition-all", step === 2 ? "bg-brass w-6 shadow-[0_0_10px_rgba(212,164,58,0.5)]" : "bg-white/20")} />
                  </div>
                </div>
                <p className="text-slate text-sm">Step {step} of 2: {step === 1 ? "Basic Details" : "Role Information"}</p>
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

                <form onSubmit={step === 2 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }} className="space-y-5">
                  {step === 1 && (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-5">
                      <Input label="Full Name" name="name" required autoFocus value={form.name} onChange={handleChange} />
                      <Input label="Email Address" name="email" type="email" required value={form.email} onChange={handleChange} />
                      
                      <div>
                        <div className="relative">
                          <Input label="Password" name="password" type={showPassword ? "text" : "password"} required value={form.password} onChange={handleChange} />
                          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate hover:text-parchment transition-colors focus:outline-none">
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                        {form.password && (
                          <div className="mt-3 flex items-center gap-3">
                            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                              <div className={cn("h-full transition-all duration-300", 
                                strength < 50 ? "bg-danger" : strength < 100 ? "bg-warn" : "bg-success"
                              )} style={{ width: `${strength}%` }} />
                            </div>
                            <span className="text-[10px] text-slate uppercase tracking-widest font-semibold w-12 text-right">
                              {strength < 50 ? "Weak" : strength < 100 ? "Good" : "Strong"}
                            </span>
                          </div>
                        )}
                      </div>

                      <Button type="button" onClick={handleNext} className="w-full mt-2 glow-brass">
                        Continue <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                      
                      <div>
                        <label className="block text-xs font-semibold text-slate mb-3 uppercase tracking-wider">I am a...</label>
                        <div className="flex gap-3">
                          {["student", "staff"].map((r) => (
                            <button
                              type="button" key={r}
                              onClick={() => setForm({ ...form, role: r })}
                              className={cn(
                                "flex-1 py-3 rounded-xl text-sm font-semibold border transition-all duration-200 capitalize",
                                form.role === r ? "bg-brass/10 border-brass text-brass shadow-[0_0_15px_rgba(212,164,58,0.15)]" : "bg-ink border-white/10 text-slate hover:bg-white/5"
                              )}
                            >
                              {r === "student" ? "Student" : "Staff Member"}
                            </button>
                          ))}
                        </div>
                      </div>

                      <AnimatePresence mode="popLayout">
                        {form.role === "student" && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                            <Input label="Registration Number (Optional)" name="registrationNo" value={form.registrationNo} onChange={handleChange} />
                          </motion.div>
                        )}

                        {form.role === "staff" && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                            <label className="block text-xs font-semibold text-slate mb-2 uppercase tracking-wider">Department</label>
                            <select name="department" value={form.department} onChange={handleChange} className="flex h-[52px] w-full rounded-xl border border-white/10 bg-inkLight/40 px-4 text-sm text-parchment transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-brass/50 focus:border-brass appearance-none">
                              {departments.map((d) => <option key={d} value={d} className="bg-ink">{d}</option>)}
                            </select>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex gap-3 pt-4">
                        <Button type="button" variant="outline" onClick={() => setStep(1)} className="px-4">
                          <ChevronLeft className="w-5 h-5" />
                        </Button>
                        <Button type="submit" isLoading={loading} className="flex-1 glow-brass">
                          Complete Registration
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </form>
              </Card>

              <div className="hidden lg:block mt-8 text-center">
                <p className="text-sm text-slate">
                  Already have an account? <Link to="/login" className="text-parchment font-semibold hover:text-brass transition-colors ml-1">Sign in</Link>
                </p>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
