import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import studyHero from "../assets/study_hero.png";
import logoImg from "../assets/logo.png";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-57px)] items-center justify-center px-4 py-8">
      <div className="flex w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl md:flex-row flex-col">
        {/* Left side brand banner (Desktop only) */}
        <div className="relative hidden w-1/2 flex-col justify-between bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-600 p-8 text-white md:flex">
          <div className="flex items-center gap-2">
            <img src={logoImg} alt="StudyMate Logo" className="h-9 w-9 rounded-lg bg-white p-1" />
            <span className="text-lg font-bold tracking-tight">StudyMate AI</span>
          </div>
          
          <div className="my-auto text-center">
            <img src={studyHero} alt="Study Illustration" className="mx-auto max-h-60 object-contain rounded-lg drop-shadow-md animate-[pulse_6s_infinite]" />
            <h2 className="mt-6 text-xl font-bold tracking-tight">Start Your Journey</h2>
            <p className="mt-2 text-xs text-emerald-100/90 leading-relaxed max-w-xs mx-auto">
              Create an account to start compiling study material, building quizzes, and generating high-accuracy flashcards.
            </p>
          </div>

          <div className="text-[10px] text-emerald-200/80">
            © {new Date().getFullYear()} StudyMate AI. All rights reserved.
          </div>
        </div>

        {/* Right side register form */}
        <div className="flex flex-1 flex-col justify-center p-8 sm:p-12">
          {/* Logo on mobile */}
          <div className="flex items-center gap-2 md:hidden mb-6">
            <img src={logoImg} alt="StudyMate Logo" className="h-8 w-8 rounded-lg object-cover" />
            <span className="text-base font-extrabold text-emerald-700">StudyMate AI</span>
          </div>

          <h1 className="text-2xl font-bold text-slate-800">Create Account</h1>
          <p className="mt-1 text-sm text-slate-500">Sign up to unlock personalized study aids</p>

          {error && (
            <div className="mt-4 rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-600 animate-[shake_0.5s]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all duration-200"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all duration-200"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all duration-200"
                placeholder="•••••••• (min 6 characters)"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50 transition-all duration-200 cursor-pointer"
            >
              {loading ? "Creating account..." : "Register"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-emerald-600 hover:text-emerald-700 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
