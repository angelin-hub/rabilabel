import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiLock, FiMail, FiEye, FiEyeOff } from "react-icons/fi";
import { useAuth } from "@/context/AuthContext";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await login(form.email, form.password);
      if (result.ok) {
        toast.success("Welcome back! ✨");
        navigate("/admin", { replace: true });
      } else {
        toast.error(result.error || "Invalid email or password.");
      }
    } catch {
      toast.error("Sign in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blush-50 via-white to-pink-50 flex items-center justify-center p-4">
      <div className="absolute top-20 left-10 w-72 h-72 bg-blush-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="relative bg-white rounded-3xl shadow-card-hover w-full max-w-md p-8 md:p-10">
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 rounded-full bg-blush-50 items-center justify-center mb-4">
            <FiLock className="text-blush-400" size={28} />
          </div>
          <h1 className="font-display text-3xl font-bold text-charcoal">
            Admin Login
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            RABI&apos;S LABEL Dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="admin-label">Email Address</label>
            <div className="relative">
              <FiMail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <input
                type="email"
                placeholder="admin@rabislabel.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="admin-input pl-11"
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div>
            <label className="admin-label">Password</label>
            <div className="relative">
              <FiLock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="admin-input pl-11 pr-11"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center py-3.5 mt-2 disabled:opacity-70"
          >
            {loading ? "Signing in…" : "Sign In to Dashboard"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          Protected area — authorised admin only
        </p>
      </div>
    </div>
  );
}
