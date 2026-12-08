import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { MATERIAL_CATEGORIES, fmtDate, matches } from "../../utils/helpers.js";
import { hasSessionAccess } from "../../utils/rules.js";
import { useLookups } from "../../utils/useLookups.js";
import Icon from "../common/Icon.jsx";
import { Badge, Button, Card, EmptyState, PageHeader, SearchInput, Select } from "../common/ui.jsx";
import { materialUrl } from "../admin/Materials.jsx";
import SessionDetailModal from "./SessionDetailModal.jsx";

const CATEGORY_ACCENT = {
  "Medical Guideline": "border-t-primary",
  "Presentation Slides": "border-t-navy",
  "Research Paper": "border-t-warning",
  "Study Notes": "border-t-emerald",
  "PDF Document": "border-t-primary",
  "Other Resource": "border-t-muted-foreground",
};

export default function DoctorMaterials() {
  const { currentDoctor, materials, sessions, registrations, downloads, markDownloaded, toast } =
    useApp();
  const look = useLookups();

  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [sessionId, setSessionId] = useState("All");
  const [detailSession, setDetailSession] = useState(null);

  if (!currentDoctor) return null;

  const published = materials.filter((m) => m.status === "Published");

  const rows = published
    .filter(
      (m) =>
        matches(q, m.title, m.description, m.category, look.session[m.sessionId]?.title) &&
        (category === "All" || m.category === category) &&
        (sessionId === "All" || m.sessionId === sessionId),
    )
    .sort((a, b) => b.publishDate.localeCompare(a.publishDate));

  const handleOpen = (m) => {
    if (!hasSessionAccess(m, registrations, currentDoctor.id)) {
      toast("Approved registration for the linked session is required to open this file.", "info");
      const ses = look.session[m.sessionId];
      if (ses) setDetailSession(ses);
      return;
    }
    markDownloaded(currentDoctor.id, m.id);
    const url = materialUrl(m);
    if (m.fileUrl && m.fileName) {
      const a = document.createElement("a");
      a.href = url;
      a.download = m.fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } else {
      window.open(url, "_blank", "noopener");
    }
    toast(`Opened “${m.title}”.`, "info");
  };

  return (
    <div>
      <PageHeader
        title="Learning Materials"
        subtitle="Clinical guidelines, lecture slides, research papers and practice study notes."
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {MATERIAL_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(category === c ? "All" : c)}
            aria-pressed={category === c}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
              category === c
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-muted"
            }`}
          >
            <Icon name="fileText" size={13} />
            {c} ({published.filter((m) => m.category === c).length})
          </button>
        ))}
      </div>

      <Card className="mb-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <SearchInput
            value={q}
            onChange={setQ}
            placeholder="Search guidelines, slides or papers"
          />
          <Select
            label="Filter by category"
            value={category}
            onChange={setCategory}
            options={[{ value: "All", label: "All categories" }, ...MATERIAL_CATEGORIES]}
          />
          <Select
            label="Filter by related session"
            value={sessionId}
            onChange={setSessionId}
            options={[
              { value: "All", label: "All sessions" },
              ...sessions.map((s) => ({ value: s.id, label: s.title })),
            ]}
          />
        </div>
      </Card>

      {rows.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((m) => {
            const unlocked = hasSessionAccess(m, registrations, currentDoctor.id);
            const accessed = downloads.some(
              (d) => d.doctorId === currentDoctor.id && d.materialId === m.id,
            );
            const ses = look.session[m.sessionId];
            const accent = CATEGORY_ACCENT[m.category] || "border-t-primary";

            return (
              <Card key={m.id} className={`flex flex-col border-t-4 ${accent}`}>
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xs font-extrabold text-primary">
                    {m.fileType}
                  </span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    <Badge tone="navy" dot={false}>
                      {m.category}
                    </Badge>
                    {accessed && <Badge tone="success">Accessed</Badge>}
                    {!unlocked && <Badge tone="warning">Registrants Only</Badge>}
                  </div>
                </div>

                <h3 className="mt-4 text-base font-bold text-navy">{m.title}</h3>
                <p className="mt-1.5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {m.description}
                </p>

                <div className="mt-4 space-y-1.5 rounded-xl bg-muted/50 p-3 text-xs text-muted-foreground">
                  <p className="truncate">
                    <span className="font-semibold text-foreground">Course: </span>
                    {ses ? ses.title : "General Clinical Reference"}
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Published: </span>
                    {fmtDate(m.publishDate)}
                  </p>
                </div>

                <Button
                  className="mt-4 w-full"
                  variant={unlocked ? "primary" : "outline"}
                  icon={unlocked ? "download" : "lock"}
                  onClick={() => handleOpen(m)}
                >
                  {unlocked ? "View / Download" : "View Linked Session"}
                </Button>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <EmptyState
            icon="book"
            title="No learning materials found"
            text="Try another search term or clear your category filter."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setQ("");
                  setCategory("All");
                  setSessionId("All");
                }}
              >
                Reset filters
              </Button>
            }
          />
        </Card>
      )}

      {detailSession && (
        <SessionDetailModal session={detailSession} onClose={() => setDetailSession(null)} />
      )}
    </div>
  );
}
