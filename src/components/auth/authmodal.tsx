"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { X, User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: "student" | "club_admin" | null;
}

export function AuthModal({ isOpen, onClose, role }: AuthModalProps) {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen || !role) return null;

  const handleInputChange = (field: keyof typeof formData, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const email = formData.email.trim();
      const password = formData.password;

      if (isLogin) {
        // LOGIN
        const { data: signInData, error: loginError } =
          await supabase.auth.signInWithPassword({ email, password });

        if (loginError) {
          if (loginError.message.includes("Invalid login credentials")) {
            throw new Error("No account found. Please sign up first.");
          }
          throw loginError;
        }

        if (!signInData.user) throw new Error("Login failed: no user returned");

        // Check that user has the requested role
        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select("role")
          .eq("user_id", signInData.user.id)
          .eq("role", role)
          .single();

        if (profileError || !profileData) {
          throw new Error(`This account does not have the '${role}' role.`);
        }
      } else {
        // SIGNUP
        // First check if this email already exists
        const { data: signInCheck } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInCheck?.user) {
          // User already exists - insert new role profile
          const { error: profileInsertError } = await supabase
            .from("profiles")
            .insert([{ user_id: signInCheck.user.id, name: formData.name, role }]);

          if (profileInsertError && !profileInsertError.message.includes("duplicate")) {
            throw profileInsertError;
          }
        } else {
          const { data: signUpData, error: signupError } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { name: formData.name, role } },
          });

          if (signupError) throw signupError;
          if (!signUpData.user) throw new Error("Signup failed");

          // Insert profile row manually in case trigger missed
          const { error: profileInsertError } = await supabase
            .from("profiles")
            .insert([{ user_id: signUpData.user.id, name: formData.name, role }]);

          if (profileInsertError && !profileInsertError.message.includes("duplicate")) {
            throw profileInsertError;
          }
        }
      }

      // Success - redirect
      onClose();
      router.push(role === "student" ? "/student" : "/club");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Role-based theming
  const theme = role === "student"
    ? {
        overlay: "bg-blue-200/30",
        badge: "bg-blue-100 text-blue-800 border-blue-200",
        bg: "bg-gradient-to-br from-blue-50 to-indigo-50",
        heading: "text-blue-800",
        subtext: "text-blue-700/70",
        input:
          "from-blue-100/50 to-blue-200/50 border-blue-200 placeholder:text-blue-500/60 text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200",
        icon: "text-blue-600 hover:text-blue-800",
        button: "bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600",
      }
    : {
        overlay: "bg-purple-200/30",
        badge: "bg-purple-100 text-purple-800 border-purple-200",
        bg: "bg-gradient-to-br from-purple-50 to-indigo-50",
        heading: "text-purple-800",
        subtext: "text-purple-700/70",
        input:
          "from-purple-100/50 to-purple-200/50 border-purple-200 placeholder:text-purple-500/60 text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all duration-200",
        icon: "text-purple-600 hover:text-purple-800",
        button:
          "bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600",
      };

  return (
    <div
      className={`fixed inset-0 ${theme.overlay} backdrop-blur-sm z-50 flex items-center justify-center p-4`}
    >
      <div className={`${theme.bg} rounded-3xl shadow-2xl w-full max-w-md p-8 relative`}>
        <button
          onClick={onClose}
          className={`absolute top-6 right-6 ${theme.icon}`}
          aria-label="Close modal"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="absolute top-6 left-6">
          <Badge className={`${theme.badge} px-3 py-1.5 text-xs rounded-full shadow-sm`}>
            {role === "student" ? "Student" : "Club Admin"}
          </Badge>
        </div>

        <div className="text-center mb-8 mt-6">
          <h1 className={`text-3xl font-bold ${theme.heading}`}>
            {isLogin ? "Welcome Back" : "Join Aurvia"}
          </h1>
          <p className={`${theme.subtext} mt-2 text-base leading-relaxed`}>
            {isLogin
              ? "Continue connecting communities and opportunities."
              : "Begin your journey of connecting communities and opportunities."}
          </p>
        </div>

        {error && <p className="text-red-600 text-sm text-center mb-3">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="space-y-2">
              <Label htmlFor="name" className={`${theme.heading} font-medium text-sm`}>
                Name
              </Label>
              <div className="relative">
                <User className={`absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 ${theme.icon}`} />
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className={`pl-11 pr-3 py-4.5 bg-gradient-to-r ${theme.input} rounded-2xl`}
                  required
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className={`${theme.heading} font-medium text-sm`}>
              Email
            </Label>
            <div className="relative">
              <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 ${theme.icon}`} />
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={`pl-11 pr-3 py-4.5 bg-gradient-to-r ${theme.input} rounded-2xl`}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className={`${theme.heading} font-medium text-sm`}>
              Password
            </Label>
            <div className="relative">
              <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 ${theme.icon}`} />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className={`pl-11 pr-11 py-4.5 bg-gradient-to-r ${theme.input} rounded-2xl`}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className={`w-full py-4.5 text-base font-medium rounded-2xl shadow-lg text-white ${theme.button}`}
          >
            {loading ? "Processing..." : isLogin ? "Sign In" : "Create Account"}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <p className={`${theme.subtext} text-sm`}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className={`${theme.heading} font-medium hover:underline underline-offset-2 cursor-pointer`}
            >
              {isLogin ? "Create one" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
