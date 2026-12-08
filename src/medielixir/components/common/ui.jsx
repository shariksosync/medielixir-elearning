import { useEffect, useState } from "react";

import { initials } from "../../utils/helpers.js";
import Icon from "./Icon.jsx";

export const inputClass =
  "w-full rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-primary/15 disabled:bg-muted";

export function Logo({ light = false, compact = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Icon name="activity" size={20} strokeWidth={2.4} />
      </span>
      {!compact && (
        <span
          className={`text-xl font-extrabold tracking-tight ${light ? "text-navy-foreground" : "text-navy"}`}
        >
          Medi<span className={light ? "text-emerald" : "text-primary"}>elixir</span>
        </span>
      )}
    </div>
  );
}

const BUTTON_VARIANTS = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs",
  navy: "bg-navy text-navy-foreground hover:bg-navy/90",
  success: "bg-emerald text-accent-foreground hover:bg-emerald/90",
  outline: "border border-border bg-card text-foreground hover:bg-muted",
  ghost: "text-foreground hover:bg-muted",
  danger: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
  dangerOutline: "border border-destructive/30 bg-card text-destructive hover:bg-destructive/5",
};
const BUTTON_SIZES = { sm: "h-9 px-3 text-sm", md: "h-10 px-4 text-sm", lg: "h-12 px-5 text-base" };

export function Button({
  variant = "primary",
  size = "md",
  icon,
  children,
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-50 ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${className}`}
      {...props}
    >
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  );
}

export function IconButton({ icon, label, tone = "default", className = "", ...props }) {
  const tones = {
    default: "text-muted-foreground hover:bg-muted hover:text-foreground",
    primary: "text-primary hover:bg-primary/10",
    success: "text-success hover:bg-success/10",
    danger: "text-destructive hover:bg-destructive/10",
  };
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className={`inline-flex size-9 items-center justify-center rounded-lg transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30 disabled:opacity-40 ${tones[tone]} ${className}`}
      {...props}
    >
      <Icon name={icon} size={17} />
    </button>
  );
}

const STATUS_TONES = {
  Approved: "success",
  Active: "success",
  Completed: "success",
  Present: "success",
  Published: "success",
  Sent: "success",
  Connected: "success",
  Upcoming: "primary",
  Live: "live",
  Pending: "warning",
  Draft: "neutral",
  "Not connected": "neutral",
  "Not marked": "neutral",
  Rejected: "danger",
  Cancelled: "danger",
  Absent: "danger",
  Inactive: "danger",
};
const TONE_CLASSES = {
  success: ["bg-success/10", "bg-success"],
  primary: ["bg-primary/10", "bg-primary"],
  warning: ["bg-warning/15", "bg-warning"],
  danger: ["bg-destructive/10", "bg-destructive"],
  live: ["bg-destructive/10", "bg-destructive animate-pulse"],
  neutral: ["bg-muted", "bg-muted-foreground"],
  navy: ["bg-navy/10", "bg-navy"],
};

export function Badge({ tone = "neutral", children, dot = true }) {
  const [bg, dotClass] = TONE_CLASSES[tone] || TONE_CLASSES.neutral;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-foreground ${bg}`}
    >
      {dot && <span className={`size-1.5 rounded-full ${dotClass}`} />}
      {children}
    </span>
  );
}
export const StatusBadge = ({ status }) => (
  <Badge tone={STATUS_TONES[status] || "neutral"}>{status}</Badge>
);
export const statusTone = (status) => STATUS_TONES[status] || "neutral";
export const toneDot = (tone) => (TONE_CLASSES[tone] || TONE_CLASSES.neutral)[1];
export const toneBg = (tone) => (TONE_CLASSES[tone] || TONE_CLASSES.neutral)[0];

export function Card({ children, className = "", title, action, padded = true }) {
  return (
    <section
      className={`min-w-0 rounded-2xl border border-border bg-card shadow-card ${className}`}
    >
      {title && (
        <header className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <h3 className="min-w-0 truncate text-base font-bold text-navy">{title}</h3>
          {action}
        </header>
      )}
      <div className={padded ? "p-4 sm:p-5" : ""}>{children}</div>
    </section>
  );
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

export function StatCard({ icon, label, value, hint, tone = "primary" }) {
  const tones = {
    primary: "bg-primary/10 text-primary",
    navy: "bg-navy/10 text-navy",
    emerald: "bg-emerald/15 text-emerald",
    warning: "bg-warning/15 text-warning",
  };
  return (
    <div className="min-w-0 rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5">
      <div className="flex items-start justify-between gap-2.5 sm:gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-muted-foreground sm:text-sm">{label}</p>
          <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-navy sm:mt-2 sm:text-3xl">
            {value}
          </p>
        </div>
        <span
          className={`flex size-9 shrink-0 items-center justify-center rounded-xl sm:size-11 ${tones[tone]}`}
        >
          <Icon name={icon} size={18} />
        </span>
      </div>
      {hint && <p className="mt-2 truncate text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function EmptyState({ icon = "search", title, text, action }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
        <Icon name={icon} size={24} />
      </span>
      <p className="mt-4 text-base font-bold text-navy">{title}</p>
      {text && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{text}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Avatar({ name, src, size = "md" }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  const sizes = {
    sm: "size-8 text-xs",
    md: "size-10 text-sm",
    lg: "size-16 text-xl",
    xl: "size-24 text-3xl",
  };
  if (src && !failed)
    return (
      <img
        src={src}
        alt={name}
        onError={() => setFailed(true)}
        loading="lazy"
        className={`shrink-0 rounded-full object-cover ${sizes[size]}`}
      />
    );
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary ${sizes[size]}`}
      aria-hidden="true"
    >
      {initials(name) || "?"}
    </span>
  );
}

export function Thumb({ src, alt, className = "", icon = "video" }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (src && !failed)
    return (
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className={`bg-muted object-cover ${className}`}
      />
    );
  return (
    <div
      className={`flex items-center justify-center bg-navy text-navy-foreground/60 ${className}`}
      role="img"
      aria-label={alt}
    >
      <Icon name={icon} size={28} />
    </div>
  );
}

export function SearchInput({ value, onChange, placeholder = "Search…", className = "" }) {
  return (
    <label className={`relative block ${className}`}>
      <span className="sr-only">{placeholder}</span>
      <Icon
        name="search"
        size={16}
        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${inputClass} pl-9`}
      />
    </label>
  );
}

export function Select({ value, onChange, options, label, className = "" }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputClass} ${className}`}
    >
      {options.map((o) => {
        const opt = typeof o === "string" ? { value: o, label: o } : o;
        return (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        );
      })}
    </select>
  );
}

export function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30 ${checked ? "bg-primary" : "bg-border"}`}
    >
      <span
        className={`inline-block size-5 rounded-full bg-card shadow-sm transition-transform ${checked ? "translate-x-5.5" : "translate-x-0.5"}`}
      />
    </button>
  );
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div
      className="inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1"
      role="tablist"
    >
      {tabs.map((t) => {
        const tab = typeof t === "string" ? { value: t, label: t } : t;
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function Modal({ title, onClose, children, footer, size = "md" }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  const sizes = { sm: "max-w-md", md: "max-w-2xl", lg: "max-w-4xl" };
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-navy/50" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`animate-in-up relative flex max-h-[92vh] w-full flex-col rounded-t-2xl bg-card shadow-card sm:rounded-2xl ${sizes[size]}`}
      >
        <header className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <h2 className="min-w-0 truncate text-lg font-bold text-navy">{title}</h2>
          <IconButton icon="x" label="Close" onClick={onClose} />
        </header>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
        {footer && (
          <footer className="flex flex-wrap justify-end gap-2 border-t border-border px-5 py-4">
            {footer}
          </footer>
        )}
      </div>
    </div>
  );
}

export function ConfirmDialog({ state, onClose }) {
  if (!state) return null;
  return (
    <Modal
      title={state.title}
      size="sm"
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant={state.danger ? "danger" : "primary"}
            onClick={() => {
              state.onConfirm();
              onClose();
            }}
          >
            {state.confirmLabel || "Confirm"}
          </Button>
        </>
      }
    >
      <p className="text-sm leading-relaxed text-muted-foreground">{state.message}</p>
    </Modal>
  );
}

export function Toasts({ toasts, onDismiss }) {
  const styles = {
    success: ["checkCircle", "text-success"],
    error: ["alert", "text-destructive"],
    info: ["bell", "text-primary"],
  };
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:right-4 sm:items-end"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const [icon, color] = styles[t.type] || styles.success;
        return (
          <div
            key={t.id}
            role="status"
            className="animate-in-up pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-card"
          >
            <Icon name={icon} size={18} className={`mt-0.5 ${color}`} />
            <p className="min-w-0 flex-1 text-sm font-medium text-foreground">{t.message}</p>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => onDismiss(t.id)}
              className="text-muted-foreground hover:text-foreground"
            >
              <Icon name="x" size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

// Vertical CSS bar chart. data: [{ label, value }]
export function BarChart({ data, tone = "bg-primary", suffix = "" }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="flex h-48 items-end gap-2 sm:gap-4">
      {data.map((d) => (
        <div
          key={d.label}
          className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
        >
          <span className="text-xs font-bold text-navy">
            {d.value}
            {suffix}
          </span>
          <div
            className={`w-full max-w-12 rounded-t-lg transition-all ${tone}`}
            style={{ height: `${Math.max(3, (d.value / max) * 78)}%` }}
          />
          <span className="w-full truncate text-center text-xs text-muted-foreground">
            {d.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// Horizontal progress list. data: [{ label, value, display }]
export function BarList({ data, tone = "bg-primary", max, empty = "No data for this selection." }) {
  const top = max ?? Math.max(1, ...data.map((d) => d.value));
  if (!data.length)
    return <p className="py-6 text-center text-sm text-muted-foreground">{empty}</p>;
  return (
    <ul className="space-y-4">
      {data.map((d) => (
        <li key={d.label}>
          <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
            <span className="min-w-0 truncate font-medium text-foreground">{d.label}</span>
            <span className="shrink-0 font-bold text-navy">{d.display ?? d.value}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full ${tone}`}
              style={{ width: `${Math.min(100, (d.value / top) * 100)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function DemoNote({ children }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-foreground">
      <Icon name="alert" size={18} className="mt-0.5 text-warning" />
      <p className="min-w-0">
        <span className="font-bold">Demo Mode. </span>
        {children}
      </p>
    </div>
  );
}

/** Compact horizontal progress bar for course capacity or learning progress. */
export function ProgressBar({ value, max = 100, tone = "bg-primary", className = "" }) {
  const pct = max ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;
  return (
    <div
      className={`h-2 w-full overflow-hidden rounded-full bg-muted ${className}`}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={`h-full rounded-full transition-all ${tone}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

/** Lightweight inline SVG circular progress indicator for CME and learning goals. */
export function ProgressRing({
  value,
  max = 100,
  size = 60,
  stroke = 6,
  tone = "text-primary",
  centerText,
}) {
  const pct = max ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (pct / 100) * circ;
  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          className={tone}
        />
      </svg>
      <span className="absolute text-xs font-extrabold text-navy">{centerText ?? `${pct}%`}</span>
    </div>
  );
}

/** Editorial section heading used across Doctor Academy shelves and catalogs. */
export function SectionHeading({ title, subtitle, action, className = "" }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-3 ${className}`}>
      <div className="min-w-0">
        <h2 className="text-lg font-extrabold tracking-tight text-navy sm:text-xl">{title}</h2>
        {subtitle && <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
