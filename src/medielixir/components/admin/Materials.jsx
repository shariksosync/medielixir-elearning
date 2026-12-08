import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { ACCESS_LEVELS, MATERIAL_CATEGORIES, fmtDate, matches, today } from "../../utils/helpers.js";
import { useLookups } from "../../utils/useLookups.js";
import DataTable from "../common/DataTable.jsx";
import Icon from "../common/Icon.jsx";
import { Button, Card, DemoNote, IconButton, PageHeader, SearchInput, Select, StatusBadge } from "../common/ui.jsx";
import FormModal from "../modals/FormModal.jsx";

const EMPTY = { title: "", description: "", category: "", fileName: "", fileUrl: "", fileType: "PDF", externalUrl: "", sessionId: "", publishDate: today(), access: "All Doctors", status: "Draft", downloads: 0 };
export const materialUrl = (m) => m.fileUrl || m.externalUrl;

export default function Materials() {
  const { materials, sessions, downloads, save, patch, remove, confirm, toast, log } = useApp();
  const look = useLookups();
  const [form, setForm] = useState(null);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  const fields = [
    { name: "title", label: "Resource Title", required: true, full: true },
    { name: "description", label: "Description", type: "textarea", required: true },
    { name: "category", label: "Category", type: "select", options: MATERIAL_CATEGORIES, required: true },
    { name: "sessionId", label: "Related Session", type: "select", options: sessions.map((s) => ({ value: s.id, label: s.title })), placeholder: "None" },
    { name: "fileName", label: "Upload File", type: "file" },
    { name: "externalUrl", label: "External Resource URL", type: "url", full: true, placeholder: "https://…", validate: (v, all) => (!v && !all.fileName ? "Choose a file or add a link to the resource." : "") },
    { name: "publishDate", label: "Publish Date", type: "date", required: true },
    { name: "access", label: "Access Permission", type: "select", options: ACCESS_LEVELS, required: true },
    { name: "status", label: "Status", type: "select", options: ["Published", "Draft"], required: true },
  ];
  const rows = materials.filter((m) => matches(q, m.title, m.description) && (category === "All" || m.category === category) && (status === "All" || m.status === status));
  const uses = (m) => m.downloads + downloads.filter((d) => d.materialId === m.id).length;

  const columns = [
    {
      key: "title", label: "Resource", sort: (m) => m.title,
      render: (m) => (
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-[10px] font-extrabold text-primary">{m.fileType}</span>
          <div className="min-w-0">
            <p className="max-w-72 truncate font-semibold text-foreground">{m.title}</p>
            <p className="max-w-72 truncate text-xs text-muted-foreground">{m.fileName || "External link"}</p>
          </div>
        </div>
      ),
    },
    { key: "category", label: "Category", sort: (m) => m.category, render: (m) => <span className="whitespace-nowrap">{m.category}</span> },
    { key: "session", label: "Related Session", render: (m) => <span className="block max-w-48 truncate">{look.session[m.sessionId]?.title || "—"}</span> },
    { key: "publishDate", label: "Publish Date", sort: (m) => m.publishDate, render: (m) => <span className="whitespace-nowrap">{fmtDate(m.publishDate)}</span> },
    { key: "uses", label: "Opens", sort: uses, render: uses },
    { key: "access", label: "Access", render: (m) => <span className="whitespace-nowrap">{m.access}</span> },
    { key: "status", label: "Status", sort: (m) => m.status, render: (m) => <StatusBadge status={m.status} /> },
    {
      key: "actions", label: "Actions",
      render: (m) => (
        <div className="flex items-center">
          <IconButton icon="external" tone="primary" label={`Open ${m.title}`} onClick={() => window.open(materialUrl(m), "_blank", "noopener")} />
          <IconButton icon="edit" label={`Edit ${m.title}`} onClick={() => setForm(m)} />
          <IconButton
            icon={m.status === "Published" ? "eyeOff" : "eye"} label={m.status === "Published" ? `Unpublish ${m.title}` : `Publish ${m.title}`}
            onClick={() => {
              const next = m.status === "Published" ? "Draft" : "Published";
              patch("materials", m.id, { status: next });
              log(`${next === "Published" ? "Published" : "Unpublished"} the learning material “${m.title}”`);
              toast(next === "Published" ? "Resource published for doctors." : "Resource unpublished.");
            }}
          />
          <IconButton icon="trash" tone="danger" label={`Delete ${m.title}`} onClick={() => confirm({ title: "Delete this resource?", danger: true, confirmLabel: "Delete resource", message: `“${m.title}” will be removed from Learning Materials.`, onConfirm: () => { remove("materials", m.id); log(`Deleted the learning material “${m.title}”`); toast("Resource deleted."); } })} />
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Learning Materials" subtitle="Guidelines, slides, papers and notes shared with doctors.">
        <Button icon="plus" onClick={() => setForm(EMPTY)}>Add Resource</Button>
      </PageHeader>
      <div className="mb-4 flex flex-wrap gap-2">
        {MATERIAL_CATEGORIES.map((c) => (
          <button key={c} type="button" onClick={() => setCategory(category === c ? "All" : c)} aria-pressed={category === c} className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors ${category === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`}>
            <Icon name="file" size={14} />
            {c} ({materials.filter((m) => m.category === c).length})
          </button>
        ))}
      </div>
      <Card padded={false}>
        <div className="grid gap-3 border-b border-border p-4 sm:grid-cols-3">
          <SearchInput value={q} onChange={setQ} placeholder="Search resources" />
          <Select label="Filter by category" value={category} onChange={setCategory} options={[{ value: "All", label: "All categories" }, ...MATERIAL_CATEGORIES]} />
          <Select label="Filter by status" value={status} onChange={setStatus} options={[{ value: "All", label: "All statuses" }, "Published", "Draft"]} />
        </div>
        <DataTable key={`${q}${category}${status}`} columns={columns} rows={rows} minWidth="min-w-[1080px]" empty={{ icon: "book", title: "No resources found", text: "Add a resource or change the filters." }} />
      </Card>
      {form && (
        <FormModal
          title={form.id ? "Edit Resource" : "Add Resource"} size="lg" fields={fields} initial={form}
          note={<DemoNote>File upload is simulated. The file you choose stays in this browser and is not sent to any server.</DemoNote>}
          submitLabel={form.id ? "Save changes" : "Add Resource"} onClose={() => setForm(null)}
          onSubmit={(v) => {
            save("materials", v, "m");
            log(`${v.id ? "Updated" : "Added"} the learning material “${v.title}”`);
            toast(v.id ? "Resource updated." : "Resource added.");
            setForm(null);
          }}
        />
      )}
    </div>
  );
}
