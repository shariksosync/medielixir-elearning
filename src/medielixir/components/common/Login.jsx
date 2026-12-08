import { useState } from "react";

import { DEMO_CREDENTIALS, useApp } from "../../context/AppContext.jsx";
import { SPECIALTIES, fmtDate, fmtDuration, fmtTime } from "../../utils/helpers.js";
import Icon from "./Icon.jsx";
import { Avatar, Badge, Button, DemoNote, Logo, StatusBadge, Thumb, inputClass } from "./ui.jsx";

export default function Login() {
  const { login, doctors, sessions, recordings, materials, educators, settings, content, toast } =
    useApp();
  const [role, setRole] = useState("doctor");
  const [email, setEmail] = useState(DEMO_CREDENTIALS.doctor.email);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState(DEMO_CREDENTIALS.doctor.email);
  const [resetSent, setResetSent] = useState(false);
  const [resetError, setResetError] = useState("");

  const pickRole = (nextRole) => {
    setRole(nextRole);
    setEmail(DEMO_CREDENTIALS[nextRole].email);
    setResetEmail(DEMO_CREDENTIALS[nextRole].email);
    setPassword("");
    setError("");
  };

  const fillDemo = () => {
    setEmail(DEMO_CREDENTIALS[role].email);
    setPassword(DEMO_CREDENTIALS[role].password);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    const res = login(email, password, role);
    if (!res.ok) setError(res.error);
  };

  const handleReset = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      setResetError("Enter a valid email address.");
      return;
    }
    setResetError("");
    setResetSent(true);
    toast("Password reset simulation completed.", "info");
  };

  const featuredCourses = sessions
    .filter((s) => ["Live", "Upcoming", "Published"].includes(s.status))
    .sort((a, b) =>
      a.status === "Live" ? -1 : b.status === "Live" ? 1 : a.date.localeCompare(b.date),
    )
    .slice(0, 2);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Subtle academic dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, color-mix(in oklab, var(--color-primary) 16%, transparent) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-8 sm:px-6 lg:py-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Academic Showcase Panel */}
          <section className="order-2 space-y-6 lg:order-1 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl bg-navy p-6 text-navy-foreground shadow-card sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Logo light />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-emerald">
                  <Icon name="graduationCap" size={14} />
                  Continuing Medical Education
                </span>
              </div>

              <p className="mt-6 text-xs font-bold tracking-widest text-emerald uppercase">
                {content.welcomeBanner}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {content.heading}
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-navy-foreground/80 sm:text-base">
                {content.description}
              </p>

              {/* Specialty Curriculum Strip */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {SPECIALTIES.slice(0, 6).map((sp) => (
                  <span
                    key={sp}
                    className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-navy-foreground/90"
                  >
                    {sp}
                  </span>
                ))}
                <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-emerald">
                  +{SPECIALTIES.length - 6} specialties
                </span>
              </div>

              {/* Live & Upcoming Masterclasses Preview */}
              <div className="mt-6">
                <p className="mb-3 text-xs font-bold tracking-wider text-navy-foreground/70 uppercase">
                  Featured Clinical Sessions
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {featuredCourses.map((s) => (
                    <div
                      key={s.id}
                      className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
                    >
                      <Thumb
                        src={s.thumbnail}
                        alt={s.title}
                        className="h-20 w-20 shrink-0 rounded-xl"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              s.status === "Live"
                                ? "bg-destructive/20 text-white"
                                : "bg-primary/30 text-white"
                            }`}
                          >
                            {s.status === "Live" && (
                              <span className="size-1.5 animate-pulse rounded-full bg-destructive" />
                            )}
                            {s.status}
                          </span>
                          <span className="text-[11px] font-semibold text-emerald">
                            {s.specialty}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs font-bold leading-snug text-white">
                          {s.title}
                        </p>
                        <p className="mt-1 truncate text-[11px] text-navy-foreground/70">
                          {fmtDate(s.date)} · {fmtTime(s.startTime)} · {fmtDuration(s.duration)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Faculty & Stats Footer */}
              <div className="mt-6 flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {educators.slice(0, 4).map((e) => (
                      <div key={e.id} className="rounded-full ring-2 ring-navy">
                        <Avatar name={e.name} src={e.image} size="sm" />
                      </div>
                    ))}
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-white">
                      {educators.length} Specialist Faculty · {doctors.length}+ Doctors
                    </p>
                    <p className="text-navy-foreground/70">
                      {recordings.length} recorded lectures · {materials.length} clinical guides
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-navy-foreground/75">
                  <span className="inline-flex items-center gap-1">
                    <Icon name="mapPin" size={13} className="text-emerald" />
                    {settings.businessLocation}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Icon name="mail" size={13} className="text-emerald" />
                    {settings.businessEmail}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Portal Sign-In Card */}
          <section className="order-1 mx-auto w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8 lg:order-2 lg:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <Logo />
              <Badge tone="primary" dot={false}>
                Academy Portal
              </Badge>
            </div>

            {!forgotMode ? (
              <>
                <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-navy">
                  Welcome to Medielixir
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Sign in as a doctor to start learning or as an administrator to manage courses.
                </p>

                <div
                  className="mt-6 grid grid-cols-2 gap-2"
                  role="group"
                  aria-label="Select portal role"
                >
                  {[
                    { id: "doctor", label: "Doctor Login", icon: "graduationCap" },
                    { id: "admin", label: "Admin Login", icon: "shield" },
                  ].map((r) => (
                    <Button
                      key={r.id}
                      variant={role === r.id ? "primary" : "outline"}
                      icon={r.icon}
                      aria-pressed={role === r.id}
                      onClick={() => pickRole(r.id)}
                    >
                      {r.label}
                    </Button>
                  ))}
                </div>

                <form className="mt-5 space-y-4" onSubmit={handleSubmit} noValidate>
                  <div>
                    <label
                      htmlFor="login-email"
                      className="mb-1.5 block text-sm font-semibold text-foreground"
                    >
                      Email
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="username"
                      className={inputClass}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                      }}
                      placeholder="doctor@medielixir.com"
                    />
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label
                        htmlFor="login-password"
                        className="text-sm font-semibold text-foreground"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setForgotMode(true);
                          setResetEmail(email || DEMO_CREDENTIALS[role].email);
                          setResetSent(false);
                          setResetError("");
                        }}
                        className="text-xs font-semibold text-primary hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        className={`${inputClass} pr-10`}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setError("");
                        }}
                        placeholder="Enter your password"
                      />
                      <button
                        type="button"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        onClick={() => setShowPassword((s) => !s)}
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground"
                      >
                        <Icon name={showPassword ? "eyeOff" : "eye"} size={16} />
                      </button>
                    </div>
                  </div>

                  {error && (
                    <p
                      className="rounded-lg border border-destructive/25 bg-destructive/5 px-3 py-2 text-sm font-medium text-destructive"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <Button type="submit" size="lg" className="w-full" icon="arrowRight">
                    Sign In as {role === "admin" ? "Administrator" : "Doctor"}
                  </Button>
                </form>

                <div className="mt-5 rounded-xl border border-border bg-muted/60 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold tracking-wide text-navy uppercase">
                      Demo {role === "admin" ? "Admin" : "Doctor"} Access
                    </p>
                    <button
                      type="button"
                      onClick={fillDemo}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Fill demo credentials
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    Email:{" "}
                    <span className="font-semibold text-foreground">
                      {DEMO_CREDENTIALS[role].email}
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Password:{" "}
                    <span className="font-semibold text-foreground">
                      {DEMO_CREDENTIALS[role].password}
                    </span>
                  </p>
                </div>
              </>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={() => setForgotMode(false)}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  <Icon name="chevronLeft" size={16} /> Back to login
                </button>

                <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-navy">
                  Reset Password
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Enter your registered Medielixir email address to simulate a password reset
                  request.
                </p>

                <div className="mt-4">
                  <DemoNote>
                    Authentication is simulated locally. No real reset email is sent — use the demo
                    password shown after submitting.
                  </DemoNote>
                </div>

                {resetSent ? (
                  <div className="mt-5 rounded-xl border border-success/30 bg-success/10 p-4">
                    <div className="flex items-start gap-2.5">
                      <Icon name="checkCircle" size={18} className="mt-0.5 text-success" />
                      <div className="text-sm">
                        <p className="font-bold text-navy">Simulated reset instructions prepared</p>
                        <p className="mt-1 text-muted-foreground">
                          If <span className="font-semibold text-foreground">{resetEmail}</span> is
                          active in this demo, you can sign in immediately using the demo password
                          for your role:
                        </p>
                        <ul className="mt-2 space-y-1 text-xs text-foreground">
                          <li>
                            Admin: {DEMO_CREDENTIALS.admin.email} /{" "}
                            {DEMO_CREDENTIALS.admin.password}
                          </li>
                          <li>
                            Doctor: {DEMO_CREDENTIALS.doctor.email} /{" "}
                            {DEMO_CREDENTIALS.doctor.password}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <Button
                      className="mt-4 w-full"
                      onClick={() => {
                        setEmail(resetEmail);
                        setForgotMode(false);
                      }}
                    >
                      Return to Login
                    </Button>
                  </div>
                ) : (
                  <form className="mt-5 space-y-4" onSubmit={handleReset} noValidate>
                    <div>
                      <label
                        htmlFor="reset-email"
                        className="mb-1.5 block text-sm font-semibold text-foreground"
                      >
                        Registered Email
                      </label>
                      <input
                        id="reset-email"
                        type="email"
                        className={inputClass}
                        value={resetEmail}
                        onChange={(e) => {
                          setResetEmail(e.target.value);
                          setResetError("");
                        }}
                        placeholder="doctor@medielixir.com"
                      />
                      {resetError && (
                        <p className="mt-1 text-xs font-medium text-destructive" role="alert">
                          {resetError}
                        </p>
                      )}
                    </div>
                    <Button type="submit" size="lg" className="w-full" icon="send">
                      Send Reset Link (Demo)
                    </Button>
                  </form>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
