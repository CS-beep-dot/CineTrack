import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";

import PageTransition from "../components/PageTransition.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { isAuthenticated, setToken } from "../lib/auth.js";
import { updateProfile } from "../store/userSlice.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const [mode, setMode] = useState("login");
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { theme, toggleTheme } = useTheme();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    if (isAuthenticated()) navigate("/dashboard", { replace: true });
  }, [navigate]);

  const onSubmit = async (data) => {
    setServerError("");
    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          name: data.name,
        }),
      });

      const body = await res.json();
      if (!res.ok) {
        setServerError(body.error || "Something went wrong. Please try again.");
        return;
      }

      setToken(body.token);
      dispatch(
        updateProfile({
          email: body.user.email,
          name: body.user.name,
        }),
      );
      navigate("/dashboard", { replace: true });
    } catch {
      setServerError("Could not reach the server. Is it running?");
    }
  };

  const errorText = "mt-1 text-xs font-medium text-brand";
  const inputBase =
    "w-full rounded-lg border bg-card px-3 py-3 text-sm outline-none transition-colors focus:border-brand";

  return (
    <PageTransition>
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background via-background to-brand/10" />
        <button
          type="button"
          onClick={toggleTheme}
          className="absolute right-4 top-4 rounded-full border border-border bg-card p-2 text-lg"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md rounded-2xl border border-border bg-card/90 p-8 shadow-2xl backdrop-blur"
        >
          <div className="mb-8 text-center">
            <h1 className="heading-track text-3xl">
              Cine<span className="text-brand">Track</span>
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {mode === "login" ? "Welcome back, cinephile." : "Create your account."}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            {serverError && (
              <p className="rounded-lg bg-brand/10 px-3 py-2 text-xs font-medium text-brand">
                {serverError}
              </p>
            )}
            {mode === "register" && (
              <div>
                <label className="heading-track text-[11px] text-muted-foreground">Name</label>
                <input
                  className={`${inputBase} ${errors.name ? "border-brand" : "border-input"}`}
                  placeholder="Your name"
                  {...register("name", {
                    required: "Name is required",
                    minLength: { value: 2, message: "Name is too short" },
                  })}
                />
                {errors.name && <p className={errorText}>{errors.name.message}</p>}
              </div>
            )}

            <div>
              <label className="heading-track text-[11px] text-muted-foreground">Email</label>
              <input
                type="email"
                className={`${inputBase} ${errors.email ? "border-brand" : "border-input"}`}
                placeholder="you@example.com"
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: EMAIL_REGEX, message: "Enter a valid email address" },
                })}
              />
              {errors.email && <p className={errorText}>{errors.email.message}</p>}
            </div>

            <div>
              <label className="heading-track text-[11px] text-muted-foreground">Password</label>
              <input
                type="password"
                className={`${inputBase} ${errors.password ? "border-brand" : "border-input"}`}
                placeholder="••••••"
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 6, message: "Password must be at least 6 characters" },
                })}
              />
              {errors.password && <p className={errorText}>{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-brand py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-brand-hover disabled:opacity-60"
            >
              {isSubmitting ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            {mode === "login" ? "New to CineTrack?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => {
                setMode((m) => (m === "login" ? "register" : "login"));
                reset();
              }}
              className="font-semibold text-brand hover:text-brand-hover"
            >
              {mode === "login" ? "Register" : "Sign in"}
            </button>
          </p>
        </motion.div>
      </div>
    </PageTransition>
  );
}