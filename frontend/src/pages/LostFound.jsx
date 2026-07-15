import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Search, PlusCircle, User, PackageSearch,
  CheckCircle2, AlertCircle, X, Upload, Filter,
  Calendar, Tag, SlidersHorizontal, Layers
} from "lucide-react";
import api from "../api/axios.js";
import { Sidebar } from "../components/Sidebar.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { cn } from "../lib/utils.js";
import { useRef, useCallback } from "react";

const categories = ["ID Card", "Electronics", "Documents", "Accessories", "Other"];

const SkeletonCard = () => (
  <div className="bg-inkLight/30 border border-white/5 rounded-2xl p-5 animate-pulse">
    <div className="flex justify-between mb-4">
      <div className="w-14 h-5 bg-white/10 rounded-full" />
      <div className="w-20 h-5 bg-white/5 rounded-full" />
    </div>
    <div className="w-2/3 h-5 bg-white/10 rounded mb-3" />
    <div className="w-full h-4 bg-white/5 rounded mb-2" />
    <div className="w-3/4 h-4 bg-white/5 rounded mb-6" />
    <div className="h-10 bg-white/5 rounded-xl" />
  </div>
);

const EmptyState = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="col-span-2 flex flex-col items-center justify-center py-24 text-center"
  >
    <div className="relative mb-6">
      <div className="w-24 h-24 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
        <PackageSearch className="w-12 h-12 text-slate/40" />
      </div>
      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brass/20 border border-brass/30 flex items-center justify-center">
        <AlertCircle className="w-4 h-4 text-brass" />
      </div>
    </div>
    <h3 className="font-display text-2xl font-bold text-parchment mb-2">No items found</h3>
    <p className="text-slate max-w-sm leading-relaxed">
      The board is currently empty. If you've lost something, create a post to let the campus know.
    </p>
  </motion.div>
);

const FloatingInput = ({ label, value, onChange, required, name }) => {
  const [focused, setFocused] = useState(false);
  const hasValue = value && value.length > 0;
  return (
    <div className="relative">
      <input
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        placeholder=" "
        className="peer w-full bg-inkLight/40 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-parchment text-sm placeholder-transparent outline-none focus:border-brass focus:ring-1 focus:ring-brass/30 transition-all"
      />
      <label className={cn(
        "absolute left-4 text-slate transition-all duration-200 pointer-events-none",
        focused || hasValue ? "top-2 text-[10px] font-semibold uppercase tracking-wider text-brass" : "top-4 text-sm"
      )}>
        {label}
      </label>
    </div>
  );
};

const LostFound = () => {
  const [posts, setPosts] = useState([]);
  const [filterType, setFilterType] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: "lost", itemName: "", description: "", category: categories[0], location: "" });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const fetchPosts = async () => {
    try {
      const { data } = await api.get("/lostfound", { params: filterType ? { type: filterType } : {} });
      setPosts(data);
    } catch (error) {
      console.error("Failed to fetch posts", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPosts(); }, [filterType]);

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
    handleImageChange(e.dataTransfer.files[0]);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      if (image) formData.append("image", image);
      await api.post("/lostfound", formData, { headers: { "Content-Type": "multipart/form-data" } });
      setShowForm(false);
      setForm({ type: "lost", itemName: "", description: "", category: categories[0], location: "" });
      setImage(null);
      setImagePreview(null);
      fetchPosts();
    } catch (error) {
      console.error("Failed to submit post", error);
    }
  };

  const claim = async (id) => {
    try {
      await api.put(`/lostfound/${id}/claim`);
      fetchPosts();
    } catch (error) {
      console.error("Failed to claim item", error);
    }
  };

  const filtered = searchQuery
    ? posts.filter(p =>
        p.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : posts;

  const lostCount = posts.filter(p => p.type === "lost").length;
  const foundCount = posts.filter(p => p.type === "found").length;

  return (
    <div className="min-h-screen bg-ink flex justify-center pt-24 pb-12 px-6">
      <div className="w-full max-w-7xl flex gap-8">
        <Sidebar />

        <div className="flex-1 max-w-5xl">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-10 h-10 rounded-xl bg-brass/10 border border-brass/20 flex items-center justify-center">
                    <PackageSearch className="w-5 h-5 text-brass" />
                  </div>
                  <h1 className="font-display text-3xl font-bold text-parchment">Lost & Found</h1>
                </div>
                <p className="text-slate text-sm ml-[52px]">Help reunite students with their belongings.</p>
              </div>
              <Button
                onClick={() => setShowForm((s) => !s)}
                variant={showForm ? "outline" : "default"}
              >
                {showForm ? (
                  <><X className="w-4 h-4 mr-2" /> Cancel</>
                ) : (
                  <><PlusCircle className="w-4 h-4 mr-2" /> New Post</>
                )}
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              {[
                { label: "All Items", count: posts.length, id: "", color: "text-parchment", bg: "bg-white/5" },
                { label: "Lost Items", count: lostCount, id: "lost", color: "text-danger", bg: "bg-danger/5" },
                { label: "Found Items", count: foundCount, id: "found", color: "text-success", bg: "bg-success/5" },
              ].map((s) => (
                <motion.button
                  key={s.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setFilterType(filterType === s.id ? (s.id === "" ? "" : "") : s.id)}
                  className={cn(
                    "rounded-xl p-4 border border-white/10 text-left transition-all duration-200", s.bg,
                    filterType === s.id && s.id !== "" ? "ring-2 ring-brass/30" : ""
                  )}
                >
                  <p className={cn("text-2xl font-display font-bold", s.color)}>{s.count}</p>
                  <p className="text-xs text-slate mt-1 uppercase tracking-wider">{s.label}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* New Post Form */}
          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -20 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -20 }}
                className="overflow-hidden mb-8"
              >
                <Card className="p-7 border-brass/20 shadow-[0_0_30px_rgba(212,164,58,0.08)]">
                  <h2 className="font-display text-2xl font-bold text-parchment mb-6">Create a Listing</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Type Toggle */}
                    <div className="flex gap-3">
                      {["lost", "found"].map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => setForm({ ...form, type: t })}
                          className={cn(
                            "flex-1 py-3 rounded-xl text-sm font-semibold border transition-all duration-200 capitalize",
                            form.type === t
                              ? "bg-brass/10 border-brass text-brass shadow-[0_0_12px_rgba(212,164,58,0.15)]"
                              : "bg-ink border-white/10 text-slate hover:bg-white/5"
                          )}
                        >
                          I {t} something
                        </button>
                      ))}
                    </div>

                    <FloatingInput label="Item Name" name="itemName" value={form.itemName} onChange={(e) => setForm({ ...form, itemName: e.target.value })} required />

                    <div className="relative">
                      <textarea
                        required
                        placeholder=" "
                        rows={3}
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        className="peer w-full bg-inkLight/40 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-parchment text-sm placeholder-transparent outline-none focus:border-brass focus:ring-1 focus:ring-brass/30 transition-all resize-none"
                      />
                      <label className="absolute left-4 top-4 text-slate text-sm transition-all pointer-events-none peer-focus:top-2 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-brass peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-wider peer-[:not(:placeholder-shown)]:text-brass">
                        Description (color, brand, marks...)
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate uppercase tracking-wider mb-2">Category</label>
                        <select
                          value={form.category}
                          onChange={(e) => setForm({ ...form, category: e.target.value })}
                          className="flex h-12 w-full rounded-xl border border-white/10 bg-inkLight/40 px-4 text-sm text-parchment focus:outline-none focus:ring-2 focus:ring-brass/30 focus:border-brass appearance-none transition-all"
                        >
                          {categories.map((c) => <option key={c} value={c} className="bg-inkLight">{c}</option>)}
                        </select>
                      </div>
                      <FloatingInput label="Location" name="location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
                    </div>

                    {/* Image Upload */}
                    {imagePreview ? (
                      <div className="relative rounded-xl overflow-hidden border border-white/10">
                        <img src={imagePreview} alt="Preview" className="w-full max-h-44 object-cover" />
                        <button
                          type="button"
                          onClick={() => { setImage(null); setImagePreview(null); }}
                          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-ink/80 backdrop-blur-sm border border-white/20 flex items-center justify-center text-parchment hover:bg-danger/20 hover:text-danger transition-all"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div
                        onDrop={handleDrop}
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onClick={() => fileInputRef.current?.click()}
                        className={cn(
                          "border-2 border-dashed rounded-xl p-8 flex flex-col items-center gap-2 cursor-pointer transition-all duration-200",
                          isDragging
                            ? "border-brass/60 bg-brass/5"
                            : "border-white/10 hover:border-white/20 hover:bg-white/[0.02]"
                        )}
                      >
                        <Upload className={cn("w-6 h-6", isDragging ? "text-brass" : "text-slate")} />
                        <span className="text-sm text-slate">Add a photo (optional)</span>
                        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleImageChange(e.target.files[0])} />
                      </div>
                    )}

                    <Button type="submit" className="w-full">Publish Listing</Button>
                  </form>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by item name, location..."
                className="w-full bg-inkLight/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-parchment placeholder:text-slate/50 focus:outline-none focus:border-brass focus:ring-1 focus:ring-brass/30 transition-all"
              />
            </div>
            <div className="flex gap-2">
              {["", "lost", "found"].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilterType(t)}
                  className={cn(
                    "px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border",
                    filterType === t
                      ? "bg-white/10 text-parchment border-white/20"
                      : "text-slate hover:text-parchment hover:bg-white/5 border-transparent"
                  )}
                >
                  {t === "" ? "All" : t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Content Grid */}
          {loading ? (
            <div className="grid md:grid-cols-2 gap-5">
              {[1, 2, 3, 4].map(i => <SkeletonCard key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="grid md:grid-cols-2 gap-5">
              <EmptyState />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <motion.div
                    key={p._id}
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: i * 0.06 }}
                  >
                    <Card className="h-full flex flex-col hover:border-brass/30 transition-all duration-300 overflow-hidden group">
                      {/* Image if exists */}
                      {p.imageUrl && (
                        <div className="relative h-40 overflow-hidden">
                          <img
                            src={p.imageUrl}
                            alt={p.itemName}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
                          <div className="absolute top-3 left-3">
                            <Badge variant={p.type === "lost" ? "danger" : "success"} className="uppercase tracking-widest text-[10px]">
                              {p.type}
                            </Badge>
                          </div>
                        </div>
                      )}

                      <div className="p-5 flex flex-col flex-1">
                        {!p.imageUrl && (
                          <div className="flex justify-between items-center mb-4">
                            <Badge variant={p.type === "lost" ? "danger" : "success"} className="uppercase tracking-widest text-[10px]">
                              {p.type}
                            </Badge>
                            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate bg-white/5 px-2 py-1 rounded-md">
                              {p.category}
                            </span>
                          </div>
                        )}

                        <h3 className="font-display text-lg font-bold text-parchment mb-2 group-hover:text-brass transition-colors">
                          {p.itemName}
                        </h3>
                        <p className="text-slate text-sm leading-relaxed mb-4 flex-1 line-clamp-3">{p.description}</p>

                        <div className="space-y-1.5 pt-4 border-t border-white/5 mb-4">
                          <div className="flex items-center text-xs text-slate gap-2">
                            <MapPin className="w-3.5 h-3.5 text-brass" />
                            <span>{p.location}</span>
                          </div>
                          <div className="flex items-center text-xs text-slate gap-2">
                            <User className="w-3.5 h-3.5 text-brass" />
                            <span>Posted by {p.postedBy?.name}</span>
                          </div>
                          <div className="flex items-center text-xs text-slate gap-2">
                            <Calendar className="w-3.5 h-3.5 text-brass" />
                            <span>{new Date(p.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>

                        <Button
                          onClick={() => claim(p._id)}
                          variant="outline"
                          className="w-full group/btn"
                          size="sm"
                        >
                          <CheckCircle2 className="w-4 h-4 mr-2 text-slate group-hover/btn:text-success transition-colors" />
                          Mark as Claimed
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LostFound;
