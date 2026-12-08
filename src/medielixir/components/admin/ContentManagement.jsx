import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { buildContent } from "../../data/content.js";
import { fmtDate } from "../../utils/helpers.js";
import Icon from "../common/Icon.jsx";
import { Button, Card, PageHeader, StatusBadge, Toggle, inputClass } from "../common/ui.jsx";

export default function ContentManagement() {
  const { content, setContent, sessions, recordings, patch, log, toast } = useApp();
  const [form, setForm] = useState(content);
  const [errors, setErrors] = useState({});

  const update = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.welcomeBanner.trim()) errs.welcomeBanner = "Welcome banner is required.";
    if (!form.heading.trim()) errs.heading = "Homepage heading is required.";
    if (!form.description.trim()) errs.description = "Homepage description is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail.trim()))
      errs.contactEmail = "Enter a valid contact email.";
    if (!form.footer.trim()) errs.footer = "Footer text is required.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setContent(form);
    log("Updated Doctor Portal website content and banners");
    toast("Website content updated. Changes are now live in the Doctor Portal.");
  };

  const resetDefaults = () => {
    const defaults = buildContent();
    setForm(defaults);
    setContent(defaults);
    log("Restored default Doctor Portal website content");
    toast("Content reset to defaults.", "info");
  };

  return (
    <div>
      <PageHeader
        title="Website / Content Management"
        subtitle="Control banners, headings, featured showcases and contact details shown across the Doctor Portal."
      >
        <Button variant="outline" icon="refresh" onClick={resetDefaults}>
          Reset Defaults
        </Button>
        <Button type="submit" form="content-form" icon="check">
          Publish Changes
        </Button>
      </PageHeader>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <form id="content-form" onSubmit={handleSave} className="space-y-6" noValidate>
          <Card title="Doctor Portal Hero & Banner">
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="c-banner"
                  className="mb-1.5 block text-sm font-semibold text-foreground"
                >
                  Welcome Banner
                </label>
                <input
                  id="c-banner"
                  className={inputClass}
                  value={form.welcomeBanner}
                  onChange={(e) => update("welcomeBanner", e.target.value)}
                />
                {errors.welcomeBanner && (
                  <p className="mt-1 text-xs font-medium text-destructive">
                    {errors.welcomeBanner}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="c-heading"
                  className="mb-1.5 block text-sm font-semibold text-foreground"
                >
                  Homepage Heading
                </label>
                <input
                  id="c-heading"
                  className={inputClass}
                  value={form.heading}
                  onChange={(e) => update("heading", e.target.value)}
                />
                {errors.heading && (
                  <p className="mt-1 text-xs font-medium text-destructive">{errors.heading}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="c-desc"
                  className="mb-1.5 block text-sm font-semibold text-foreground"
                >
                  Homepage Description
                </label>
                <textarea
                  id="c-desc"
                  rows={3}
                  className={inputClass}
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                />
                {errors.description && (
                  <p className="mt-1 text-xs font-medium text-destructive">{errors.description}</p>
                )}
              </div>
            </div>
          </Card>

          <Card title="Announcement Banner">
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="text-sm font-semibold text-foreground">Show Announcement Bar</p>
                <p className="text-xs text-muted-foreground">
                  Displays a top highlight notice on the Doctor Portal dashboard.
                </p>
              </div>
              <Toggle
                checked={form.announcementEnabled}
                onChange={(val) => update("announcementEnabled", val)}
                label="Show announcement banner"
              />
            </div>
            <div className="mt-4">
              <label htmlFor="c-ann" className="mb-1.5 block text-sm font-semibold text-foreground">
                Announcement Message
              </label>
              <textarea
                id="c-ann"
                rows={2}
                className={inputClass}
                value={form.announcement}
                onChange={(e) => update("announcement", e.target.value)}
              />
            </div>
          </Card>

          <Card title="Contact Information & Footer">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="c-email"
                  className="mb-1.5 block text-sm font-semibold text-foreground"
                >
                  Support Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  className={inputClass}
                  value={form.contactEmail}
                  onChange={(e) => update("contactEmail", e.target.value)}
                />
                {errors.contactEmail && (
                  <p className="mt-1 text-xs font-medium text-destructive">{errors.contactEmail}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="c-phone"
                  className="mb-1.5 block text-sm font-semibold text-foreground"
                >
                  Contact Number
                </label>
                <input
                  id="c-phone"
                  className={inputClass}
                  value={form.contactPhone}
                  onChange={(e) => update("contactPhone", e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="c-addr"
                  className="mb-1.5 block text-sm font-semibold text-foreground"
                >
                  Location / Address
                </label>
                <input
                  id="c-addr"
                  className={inputClass}
                  value={form.contactAddress}
                  onChange={(e) => update("contactAddress", e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="c-footer"
                  className="mb-1.5 block text-sm font-semibold text-foreground"
                >
                  Footer Content
                </label>
                <input
                  id="c-footer"
                  className={inputClass}
                  value={form.footer}
                  onChange={(e) => update("footer", e.target.value)}
                />
                {errors.footer && (
                  <p className="mt-1 text-xs font-medium text-destructive">{errors.footer}</p>
                )}
              </div>
            </div>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card title="Featured Sessions" padded={false}>
              <ul className="max-h-80 divide-y divide-border overflow-y-auto">
                {sessions
                  .filter((s) => s.status !== "Cancelled")
                  .map((s) => (
                    <li key={s.id} className="flex items-center justify-between gap-3 px-5 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">{s.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {s.specialty} · {fmtDate(s.date)}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <StatusBadge status={s.status} />
                        <Toggle
                          checked={Boolean(s.featured)}
                          label={`Feature ${s.title}`}
                          onChange={(val) => {
                            patch("sessions", s.id, { featured: val });
                            toast(
                              val ? "Session added to Featured." : "Session removed from Featured.",
                              "info",
                            );
                          }}
                        />
                      </div>
                    </li>
                  ))}
              </ul>
            </Card>

            <Card title="Featured Recordings" padded={false}>
              <ul className="max-h-80 divide-y divide-border overflow-y-auto">
                {recordings.map((r) => (
                  <li key={r.id} className="flex items-center justify-between gap-3 px-5 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">{r.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {r.specialty} · {r.speaker}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <StatusBadge status={r.status} />
                      <Toggle
                        checked={Boolean(r.featured)}
                        label={`Feature ${r.title}`}
                        onChange={(val) => {
                          patch("recordings", r.id, { featured: val });
                          toast(
                            val
                              ? "Recording added to Featured."
                              : "Recording removed from Featured.",
                            "info",
                          );
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </form>

        {/* Live Portal Preview */}
        <div className="min-w-0 space-y-4">
          <Card title="Live Doctor Portal Preview">
            <div className="space-y-4">
              {form.announcementEnabled && form.announcement && (
                <div className="flex items-start gap-2 rounded-xl border border-primary/25 bg-primary/10 px-3.5 py-2.5 text-xs font-medium text-navy">
                  <Icon name="bell" size={15} className="mt-0.5 text-primary" />
                  <span className="min-w-0 break-words">{form.announcement}</span>
                </div>
              )}

              <div className="overflow-hidden rounded-2xl bg-navy p-5 text-navy-foreground">
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald">
                  <Icon name="graduationCap" size={14} />
                  <span className="min-w-0 break-words">
                    {form.welcomeBanner || "Welcome banner"}
                  </span>
                </span>
                <h3 className="mt-3 text-lg font-extrabold leading-snug break-words">
                  {form.heading || "Homepage Heading"}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-navy-foreground/80 break-words">
                  {form.description}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-muted/40 p-4 text-xs">
                <p className="font-bold text-navy uppercase">Featured Showcase Counts</p>
                <div className="mt-2 flex items-center justify-between text-muted-foreground">
                  <span>Featured Sessions</span>
                  <span className="font-bold text-foreground">
                    {sessions.filter((s) => s.featured).length}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between text-muted-foreground">
                  <span>Featured Recordings</span>
                  <span className="font-bold text-foreground">
                    {recordings.filter((r) => r.featured).length}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-border p-4 text-xs text-muted-foreground">
                <p className="font-semibold text-foreground">{form.contactAddress}</p>
                <p className="mt-1">
                  {form.contactEmail} · {form.contactPhone}
                </p>
                <p className="mt-3 border-t border-border pt-2">{form.footer}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
