import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../api/axios.js";
import { Sidebar } from "../components/Sidebar.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import {
  FileText, Image, Upload, X, CheckCircle2, AlertCircle,
  ChevronDown, Sparkles, ArrowRight, Loader2
} from "lucide-react";
import { cn } from "../lib/utils.js";

const categories = [
  "Hostel", "Mess", "Academics", "Infrastructure", "Library",
  "Transport", "Security", "Medical", "Examination", "Scholarship",
  "Placement Cell", "Internet", "Electricity", "Water", "Other"
];

const activeCategories = ["Hostel", "Mess", "Academics"];

const FloatingInput = ({ label, name, value, onChange, placeholder, required, type = "text", className }) => {
  const [focused, setFocused] = useState(false);
  const hasValue = value && value.length > 0;

  return (
    <div className={cn("relative", className)}>
      <input
        type={type}
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        placeholder=" "
        className={cn(
          "peer w-full bg-inkLight/40 border rounded-xl px-4 pt-6 pb-2 text-parchment text-sm",
          "placeholder-transparent outline-none transition-all duration-200",
          "focus:border-brass focus:ring-1 focus:ring-brass/30",
          focused || hasValue ? "border-white/20" : "border-white/10"
        )}
      />
      <label
        htmlFor={name}
        className={cn(
          "absolute left-4 text-slate transition-all duration-200 pointer-events-none",
          "peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-brass peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-wider",
          focused || hasValue
            ? "top-2 text-[10px] font-semibold uppercase tracking-wider text-brass"
            : "top-4 text-sm"
        )}
      >
        {label}
      </label>
    </div>
  );
};

const FloatingTextarea = ({ label, name, value, onChange, placeholder, required, maxLength, rows = 5 }) => {
  const [focused, setFocused] = useState(false);
  const hasValue = value && value.length > 0;
  const charCount = value ? value.length : 0;

  return (
    <div className="relative">
      <textarea
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        rows={rows}
        maxLength={maxLength}
        placeholder=" "
        className={cn(
          "peer w-full bg-inkLight/40 border rounded-xl px-4 pt-6 pb-2 text-parchment text-sm",
          "placeholder-transparent outline-none transition-all duration-200 resize-none",
          "focus:border-brass focus:ring-1 focus:ring-brass/30",
          focused || hasValue ? "border-white/20" : "border-white/10"
        )}
      />
      <label
        htmlFor={name}
        className={cn(
          "absolute left-4 text-slate transition-all duration-200 pointer-events-none",
          "peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-brass peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-wider",
          focused || hasValue
            ? "top-2 text-[10px] font-semibold uppercase tracking-wider text-brass"
            : "top-4 text-sm"
        )}
      >
        {label}
      </label>
      {maxLength && (
        <div className="absolute bottom-3 right-4 text-[10px] text-slate">
          <span className={cn(charCount > maxLength * 0.9 ? "text-warn" : "")}>{charCount}</span>
          <span>/{maxLength}</span>
        </div>
      )}
    </div>
  );
};

const NewComplaint = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [form, setForm] = useState({ title: "", description: "", category: "Hostel" });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (file) => {
    if (file && file.type.startsWith("image/")) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleImageChange(file);
  }, []);

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      if (image) formData.append("proofImage", image);
      await api.post("/complaints", formData, { headers: { "Content-Type": "multipart/form-data" } });
      setSuccess(true);
      setTimeout(() => navigate("/student/complaints"), 1800);
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit complaint. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink flex justify-center pt-24 pb-12 px-6">
      <div className="w-full max-w-7xl flex gap-8">
        <Sidebar />

        <div className="flex-1 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-brass/10 border border-brass/20 flex items-center justify-center">
                <FileText className="w-5 h-5 text-brass" />
              </div>
              <div>
                <h1 className="font-display text-3xl font-bold text-parchment">Raise a Complaint</h1>
                <p className="text-slate text-sm">AI-powered routing to the right department.</p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brass/5 border border-brass/20 w-fit">
              <Sparkles className="w-4 h-4 text-brass" />
              <span className="text-sm text-brass">AI will auto-detect category & route to staff</span>
            </div>
          </motion.div>

          <AnimatePresence>
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-24 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
                  className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(16,185,129,0.3)]"
                >
                  <CheckCircle2 className="w-12 h-12 text-success" />
                </motion.div>
                <h2 className="font-display text-3xl font-bold text-parchment mb-2">Complaint Submitted!</h2>
                <p className="text-slate">Routing to the right department... Redirecting you now.</p>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      className="flex items-center gap-3 bg-danger/10 border border-danger/20 text-danger text-sm rounded-xl p-4"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Category Selection */}
                <Card className="p-6">
                  <label className="block text-xs font-semibold text-slate uppercase tracking-wider mb-4">
                    Complaint Category
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2">
                    {categories.map((cat) => {
                      const isActive = activeCategories.includes(cat);
                      const displayCat = cat === "Mess" ? "Food / Mess" : cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => isActive && setForm({ ...form, category: cat })}
                          disabled={!isActive}
                          className={cn(
                            "px-3 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 relative group overflow-hidden",
                            isActive 
                              ? form.category === cat
                                ? "bg-brass/15 border-brass text-brass shadow-[0_0_10px_rgba(212,164,58,0.2)]"
                                : "bg-ink/50 border-white/10 text-slate hover:border-white/20 hover:text-parchment"
                              : "bg-inkLight/20 border-white/5 text-slate/30 cursor-not-allowed"
                          )}
                        >
                          <span className={cn(isActive ? "" : "group-hover:opacity-0 transition-opacity")}>{displayCat}</span>
                          {!isActive && (
                            <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-inkLight/80 text-brass text-[10px] tracking-tight transition-opacity backdrop-blur-sm">
                              Still Working
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </Card>

                {/* Title & Description */}
                <Card className="p-6 space-y-5">
                  <FloatingInput
                    label="Complaint Title"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                  />
                  <FloatingTextarea
                    label="Detailed Description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    required
                    maxLength={1000}
                    rows={6}
                  />
                </Card>

                {/* Image Upload */}
                <Card className="p-6">
                  <label className="block text-xs font-semibold text-slate uppercase tracking-wider mb-4">
                    Proof Image (Optional)
                  </label>

                  {imagePreview ? (
                    <div className="relative rounded-xl overflow-hidden border border-white/10">
                      <img src={imagePreview} alt="Preview" className="w-full max-h-60 object-cover" />
                      <button
                        type="button"
                        onClick={() => { setImage(null); setImagePreview(null); }}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-ink/80 backdrop-blur-sm border border-white/20 flex items-center justify-center text-parchment hover:bg-danger/20 hover:border-danger/30 hover:text-danger transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/80 to-transparent p-4">
                        <p className="text-xs text-parchment/80 truncate">{image?.name}</p>
                      </div>
                    </div>
                  ) : (
                    <div
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onClick={() => fileInputRef.current?.click()}
                      className={cn(
                        "border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200",
                        isDragging
                          ? "border-brass/60 bg-brass/5 scale-[1.01]"
                          : "border-white/10 bg-ink/20 hover:border-white/20 hover:bg-white/[0.02]"
                      )}
                    >
                      <div className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                        isDragging ? "bg-brass/20" : "bg-white/5"
                      )}>
                        <Upload className={cn("w-6 h-6 transition-colors", isDragging ? "text-brass" : "text-slate")} />
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-parchment font-medium">
                          {isDragging ? "Drop it here!" : "Drag & drop or click to upload"}
                        </p>
                        <p className="text-xs text-slate mt-1">PNG, JPG, WEBP up to 5MB</p>
                      </div>
                    </div>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageChange(e.target.files[0])}
                  />
                </Card>

                <Button
                  type="submit"
                  size="lg"
                  isLoading={loading}
                  className="w-full shadow-[0_0_25px_rgba(212,164,58,0.25)]"
                >
                  {loading ? (
                    "Submitting..."
                  ) : (
                    <>
                      Submit Complaint
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default NewComplaint;
