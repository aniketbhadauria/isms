import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/data/mockData";
import {
  School, GraduationCap, BookOpen, Crown, Eye, EyeOff,
  ArrowRight, Mail, Lock, ChevronRight, Shield, Bell
} from "lucide-react";

type AuthStep = "login" | "role";

const roles: { role: UserRole; label: string; desc: string; icon: React.ReactNode; color: string; bg: string }[] = [
  {
    role: "student", label: "Student Portal", desc: "Classes, assignments & SPM readiness",
    icon: <GraduationCap className="size-5" />, color: "text-violet-300", bg: "from-violet-600 to-violet-800"
  },
  {
    role: "teacher", label: "Teacher Portal", desc: "Attendance, grading & class analytics",
    icon: <BookOpen className="size-5" />, color: "text-blue-300", bg: "from-blue-600 to-blue-800"
  },
  {
    role: "minister", label: "Minister Dashboard", desc: "National KPIs, AI insights & crisis centre",
    icon: <Crown className="size-5" />, color: "text-amber-300", bg: "from-amber-500 to-orange-700"
  },
];

export default function LoginPage() {
  const [step, setStep] = useState<AuthStep>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Please enter a valid email address."); valid = false;
    } else setEmailError("");
    if (!password || password.length < 6) {
      setPasswordError("Password must be at least 6 characters."); valid = false;
    } else setPasswordError("");
    if (valid) setStep("role");
  };

  const handleRoleSelect = (role: UserRole) => {
    login(role);
    navigate(`/${role}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f13] p-4 overflow-hidden">
      {/* Ambient background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border border-white/[0.06]"
        style={{ boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 0.5px rgba(255,255,255,0.06)" }}
      >
        <div className="flex flex-col md:flex-row min-h-[540px]">

          {/* ── Left Panel ── */}
          <div className="relative md:w-[45%] bg-gradient-to-br from-[#0d1b2e] via-[#0a1628] to-[#060e1a] p-8 md:p-12 flex flex-col justify-between overflow-hidden">
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-[0.03]"
              style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
            {/* Glow orb */}
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              {/* Logo */}
              <div className="flex items-center gap-2.5 mb-10">
                <div className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-b from-[#0A84FF] to-[#0055D4] shadow-lg shadow-blue-500/30">
                  <School className="size-4 text-white" />
                </div>
                <div>
                  <p className="text-white text-[13px] font-semibold tracking-tight">ISMS 2.0</p>
                  <p className="text-white/35 text-[10px]">KPM Malaysia</p>
                </div>
              </div>

              <h1 className="text-white text-2xl md:text-3xl font-semibold leading-tight tracking-tight mb-4">
                Integrated School<br />Management System
              </h1>
              <p className="text-white/45 text-sm leading-relaxed">
                A unified platform for Malaysia's education ecosystem — connecting students, teachers, and national leadership.
              </p>
            </div>

            {/* Stats */}
            <div className="relative z-10 grid grid-cols-2 gap-3 mt-8">
              {[
                { val: "10,325", label: "Schools" },
                { val: "5.21M", label: "Students" },
                { val: "508K", label: "Teachers" },
                { val: "93.1%", label: "Attendance" },
              ].map(({ val, label }) => (
                <div key={label} className="bg-white/[0.05] border border-white/[0.06] rounded-xl p-3">
                  <p className="text-white font-bold text-lg">{val}</p>
                  <p className="text-white/40 text-[10px] mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            <div className="relative z-10 mt-6 flex items-center gap-1.5">
              <Shield className="size-3 text-emerald-400" />
              <span className="text-white/30 text-[10px]">Secured by KPM Digital Security Framework</span>
            </div>
          </div>

          {/* ── Right Panel ── */}
          <div className="md:w-[55%] bg-[#111118] p-8 md:p-12 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {step === "login" && (
                <motion.div
                  key="login"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-8">
                    <div className="mb-4">
                      <Bell className="size-10 text-amber-400" strokeWidth={1.5} />
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-amber-400 text-xs font-medium">Minister Level Access</span>
                    </div>
                    <h2 className="text-white text-2xl font-semibold tracking-tight">Welcome back</h2>
                    <p className="text-white/40 text-sm mt-1">Sign in to your ISMS account</p>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-4" noValidate>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-white/50 mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-white/25" />
                        <input
                          id="email" type="email"
                          placeholder="nama@kpm.gov.my"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={cn(
                            "w-full bg-white/[0.05] border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-white/20",
                            "focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all",
                            emailError ? "border-red-500/60" : "border-white/[0.08]"
                          )}
                        />
                      </div>
                      {emailError && <p className="text-red-400 text-xs mt-1">{emailError}</p>}
                    </div>

                    <div>
                      <label htmlFor="password" className="block text-xs font-medium text-white/50 mb-1.5">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-white/25" />
                        <input
                          id="password" type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className={cn(
                            "w-full bg-white/[0.05] border rounded-lg pl-9 pr-10 py-2.5 text-sm text-white placeholder:text-white/20",
                            "focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all",
                            passwordError ? "border-red-500/60" : "border-white/[0.08]"
                          )}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors"
                        >
                          {showPassword ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                        </button>
                      </div>
                      {passwordError && <p className="text-red-400 text-xs mt-1">{passwordError}</p>}
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <label className="flex items-center gap-2 text-white/35 cursor-pointer">
                        <input type="checkbox" className="rounded border-white/20 bg-white/5 size-3.5 accent-blue-500" />
                        <span>Remember me</span>
                      </label>
                      <button type="button" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                        Forgot password?
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#0A84FF] to-[#007AFF] hover:from-[#1A8FFF] hover:to-[#0A84FF] text-white font-medium py-2.5 px-4 rounded-lg transition-all text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                    >
                      Sign In <ArrowRight className="size-3.5" />
                    </button>
                  </form>

                  <p className="mt-6 text-center text-xs text-white/25">
                    By signing in, you agree to KPM's{" "}
                    <span className="text-white/45 underline cursor-pointer">Terms of Service</span>
                  </p>
                </motion.div>
              )}

              {step === "role" && (
                <motion.div
                  key="role"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-8">
                    <h2 className="text-white text-2xl font-semibold tracking-tight">Select Access Level</h2>
                    <p className="text-white/40 text-sm mt-1">Choose your portal to continue</p>
                  </div>

                  <div className="space-y-3">
                    {roles.map((r, i) => (
                      <motion.button
                        key={r.role}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.07 }}
                        whileHover={{ scale: 1.015, x: 2 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => handleRoleSelect(r.role)}
                        className="w-full flex items-center gap-4 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.07] hover:border-white/[0.14] rounded-xl p-4 text-left transition-all group"
                      >
                        <div className={cn("flex size-10 items-center justify-center rounded-lg bg-gradient-to-b text-white flex-shrink-0", r.bg)}>
                          {r.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium">{r.label}</p>
                          <p className="text-white/35 text-xs mt-0.5">{r.desc}</p>
                        </div>
                        <ChevronRight className="size-4 text-white/20 group-hover:text-white/50 transition-colors flex-shrink-0" />
                      </motion.button>
                    ))}
                  </div>

                  <button
                    onClick={() => setStep("login")}
                    className="mt-5 w-full text-white/30 hover:text-white/55 text-sm transition-colors py-2"
                  >
                    ← Back to sign in
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
