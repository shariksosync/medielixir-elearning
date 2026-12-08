import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { buildSettings } from "../../data/content.js";
import Icon from "../common/Icon.jsx";
import {
  Button,
  Card,
  DemoNote,
  PageHeader,
  Select,
  StatusBadge,
  Toggle,
  inputClass,
} from "../common/ui.jsx";

export default function Settings() {
  const { settings, setSettings, meet, navigate, log, toast } = useApp();
  const [form, setForm] = useState(settings);
  const [errors, setErrors] = useState({});

  const update = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const saveAll = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.businessName.trim()) errs.businessName = "Business name is required.";
    if (!form.adminName.trim()) errs.adminName = "Admin name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim()))
      errs.businessEmail = "Enter a valid business email.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.adminEmail.trim()))
      errs.adminEmail = "Enter a valid admin email.";
    if (Number(form.defaultDuration) < 5)
      errs.defaultDuration = "Duration must be at least 5 minutes.";
    if (Number(form.defaultMaxParticipants) < 1)
      errs.defaultMaxParticipants = "Must allow at least 1 participant.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSettings({
      ...form,
      defaultDuration: Number(form.defaultDuration),
      defaultMaxParticipants: Number(form.defaultMaxParticipants),
      deadlineDays: Number(form.deadlineDays),
    });
    log("Updated Medielixir platform settings");
    toast("Settings saved.");
  };

  const resetDefaults = () => {
    const defaults = buildSettings();
    setForm(defaults);
    setSettings(defaults);
    log("Restored default platform settings");
    toast("Settings restored to defaults.", "info");
  };

  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Configure Medielixir business, branding, session, registration and integration defaults."
      >
        <Button variant="outline" icon="refresh" onClick={resetDefaults}>
          Reset Defaults
        </Button>
        <Button type="submit" form="settings-form" icon="check">
          Save Settings
        </Button>
      </PageHeader>

      <form id="settings-form" onSubmit={saveAll} className="space-y-6" noValidate>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Business Information">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="s-bname" className="mb-1.5 block text-sm font-semibold">
                  Business Name
                </label>
                <input
                  id="s-bname"
                  className={inputClass}
                  value={form.businessName}
                  onChange={(e) => update("businessName", e.target.value)}
                />
                {errors.businessName && (
                  <p className="mt-1 text-xs font-medium text-destructive">{errors.businessName}</p>
                )}
              </div>
              <div>
                <label htmlFor="s-oname" className="mb-1.5 block text-sm font-semibold">
                  Client / Owner Name
                </label>
                <input
                  id="s-oname"
                  className={inputClass}
                  value={form.ownerName}
                  onChange={(e) => update("ownerName", e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="s-bemail" className="mb-1.5 block text-sm font-semibold">
                  Business Email
                </label>
                <input
                  id="s-bemail"
                  type="email"
                  className={inputClass}
                  value={form.businessEmail}
                  onChange={(e) => update("businessEmail", e.target.value)}
                />
                {errors.businessEmail && (
                  <p className="mt-1 text-xs font-medium text-destructive">
                    {errors.businessEmail}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="s-bphone" className="mb-1.5 block text-sm font-semibold">
                  Contact Number
                </label>
                <input
                  id="s-bphone"
                  className={inputClass}
                  value={form.businessPhone}
                  onChange={(e) => update("businessPhone", e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="s-bloc" className="mb-1.5 block text-sm font-semibold">
                  Location
                </label>
                <input
                  id="s-bloc"
                  className={inputClass}
                  value={form.businessLocation}
                  onChange={(e) => update("businessLocation", e.target.value)}
                />
              </div>
            </div>
          </Card>

          <Card title="Brand Information">
            <div className="space-y-4">
              <div>
                <label htmlFor="s-tagline" className="mb-1.5 block text-sm font-semibold">
                  Brand Tagline
                </label>
                <input
                  id="s-tagline"
                  className={inputClass}
                  value={form.brandTagline}
                  onChange={(e) => update("brandTagline", e.target.value)}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { key: "brandPrimary", label: "Primary Teal" },
                  { key: "brandSecondary", label: "Secondary Navy" },
                  { key: "brandAccent", label: "Accent Emerald" },
                ].map((c) => (
                  <div key={c.key} className="rounded-xl border border-border p-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="size-6 shrink-0 rounded-md border border-border"
                        style={{ backgroundColor: form[c.key] }}
                      />
                      <span className="text-xs font-semibold text-foreground">{c.label}</span>
                    </div>
                    <input
                      aria-label={c.label}
                      className="mt-2 w-full rounded-md border border-border px-2 py-1 text-xs font-mono text-foreground"
                      value={form[c.key]}
                      onChange={(e) => update(c.key, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card title="Admin Profile">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="s-aname" className="mb-1.5 block text-sm font-semibold">
                  Administrator Name
                </label>
                <input
                  id="s-aname"
                  className={inputClass}
                  value={form.adminName}
                  onChange={(e) => update("adminName", e.target.value)}
                />
                {errors.adminName && (
                  <p className="mt-1 text-xs font-medium text-destructive">{errors.adminName}</p>
                )}
              </div>
              <div>
                <label htmlFor="s-aemail" className="mb-1.5 block text-sm font-semibold">
                  Admin Email
                </label>
                <input
                  id="s-aemail"
                  type="email"
                  className={inputClass}
                  value={form.adminEmail}
                  onChange={(e) => update("adminEmail", e.target.value)}
                />
                {errors.adminEmail && (
                  <p className="mt-1 text-xs font-medium text-destructive">{errors.adminEmail}</p>
                )}
              </div>
              <div>
                <label htmlFor="s-arole" className="mb-1.5 block text-sm font-semibold">
                  Role Title
                </label>
                <input
                  id="s-arole"
                  className={inputClass}
                  value={form.adminRole}
                  onChange={(e) => update("adminRole", e.target.value)}
                />
              </div>
            </div>
          </Card>

          <Card title="Session Settings">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="s-dur" className="mb-1.5 block text-sm font-semibold">
                  Default Duration (minutes)
                </label>
                <input
                  id="s-dur"
                  type="number"
                  min={5}
                  className={inputClass}
                  value={form.defaultDuration}
                  onChange={(e) => update("defaultDuration", e.target.value)}
                />
                {errors.defaultDuration && (
                  <p className="mt-1 text-xs font-medium text-destructive">
                    {errors.defaultDuration}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="s-max" className="mb-1.5 block text-sm font-semibold">
                  Default Max Participants
                </label>
                <input
                  id="s-max"
                  type="number"
                  min={1}
                  className={inputClass}
                  value={form.defaultMaxParticipants}
                  onChange={(e) => update("defaultMaxParticipants", e.target.value)}
                />
                {errors.defaultMaxParticipants && (
                  <p className="mt-1 text-xs font-medium text-destructive">
                    {errors.defaultMaxParticipants}
                  </p>
                )}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="s-tz" className="mb-1.5 block text-sm font-semibold">
                  Default Timezone
                </label>
                <Select
                  label="Timezone"
                  value={form.timezone}
                  onChange={(val) => update("timezone", val)}
                  options={[
                    "Asia/Kolkata (IST)",
                    "UTC",
                    "Asia/Dubai (GST)",
                    "Asia/Singapore (SGT)",
                  ]}
                />
              </div>
            </div>
          </Card>

          <Card title="Registration Settings">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Auto-Approve Registrations
                  </p>
                  <p className="text-xs text-muted-foreground">
                    When on, doctors registering from the Doctor Portal are approved immediately.
                  </p>
                </div>
                <Toggle
                  checked={form.autoApprove}
                  onChange={(val) => update("autoApprove", val)}
                  label="Auto-approve registrations"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">Allow Self-Cancellation</p>
                  <p className="text-xs text-muted-foreground">
                    Allows doctors to cancel upcoming session registrations from My Registrations.
                  </p>
                </div>
                <Toggle
                  checked={form.allowCancellation}
                  onChange={(val) => update("allowCancellation", val)}
                  label="Allow registration cancellation"
                />
              </div>
              <div>
                <label htmlFor="s-dld" className="mb-1.5 block text-sm font-semibold">
                  Default Registration Cutoff (days before session)
                </label>
                <input
                  id="s-dld"
                  type="number"
                  min={0}
                  className={inputClass}
                  value={form.deadlineDays}
                  onChange={(e) => update("deadlineDays", e.target.value)}
                />
              </div>
            </div>
          </Card>

          <Card title="Notification Preferences">
            <div className="space-y-4">
              {[
                {
                  key: "notifyNewRegistration",
                  title: "New Doctor Registration Alerts",
                  desc: "Highlight pending session approvals in the top notification bell.",
                },
                {
                  key: "notifySessionReminder",
                  title: "Upcoming Session Reminders",
                  desc: "Display pre-session reminders for registered doctors.",
                },
                {
                  key: "notifyNewRecording",
                  title: "New Recording Announcements",
                  desc: "Notify doctors when new video lectures are published.",
                },
                {
                  key: "notifyWeeklyDigest",
                  title: "Weekly Summary Digest (Demo)",
                  desc: "Include weekly LMS activity digest in admin preferences.",
                },
              ].map((pref) => (
                <div
                  key={pref.key}
                  className="flex items-center justify-between gap-4 border-b border-border pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">{pref.title}</p>
                    <p className="text-xs text-muted-foreground">{pref.desc}</p>
                  </div>
                  <Toggle
                    checked={Boolean(form[pref.key])}
                    onChange={(val) => update(pref.key, val)}
                    label={pref.title}
                  />
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card title="Integration Settings">
          <DemoNote>
            Integrations run in Demo Mode. Google Workspace OAuth and Calendar/Meet provisioning are
            simulated locally.
          </DemoNote>
          <div className="mt-4 flex flex-col gap-4 rounded-xl border border-border p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon name="video" size={20} />
              </span>
              <div>
                <p className="font-bold text-navy">Google Meet & Workspace</p>
                <p className="text-xs text-muted-foreground">
                  {meet.connected
                    ? `Connected as ${meet.account}`
                    : "Not connected — connect in Demo Mode to generate sample links."}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={meet.connected ? "Connected" : "Not connected"} />
              <Button variant="outline" size="sm" icon="link" onClick={() => navigate("meet")}>
                Manage Google Meet
              </Button>
            </div>
          </div>
        </Card>
      </form>
    </div>
  );
}
