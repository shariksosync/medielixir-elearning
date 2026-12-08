import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { SPECIALTIES, matches } from "../../utils/helpers.js";
import Icon from "../common/Icon.jsx";
import { Avatar, Badge, Button, Card, EmptyState, IconButton, PageHeader, SearchInput, Select } from "../common/ui.jsx";
import FormModal from "../modals/FormModal.jsx";

const FIELDS = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "designation", label: "Designation", required: true },
  { name: "specialization", label: "Medical Specialization", type: "select", options: SPECIALTIES, required: true },
  { name: "qualification", label: "Qualification", required: true },
  { name: "experience", label: "Experience", placeholder: "e.g. 15 years", required: true },
  { name: "image", label: "Profile Image URL", type: "url", full: true, placeholder: "https://…" },
  { name: "bio", label: "Biography", type: "textarea", required: true },
];
const EMPTY = { name: "", email: "", designation: "", specialization: "", qualification: "", experience: "", image: "", bio: "" };

export default function Educators() {
  const { educators, sessions, save, remove, confirm, toast, log } = useApp();
  const [form, setForm] = useState(null);
  const [q, setQ] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const rows = educators.filter((e) => matches(q, e.name, e.designation, e.email) && (specialty === "All" || e.specialization === specialty));

  return (
    <div>
      <PageHeader title="Educator Management" subtitle="Speakers and faculty who teach on Medielixir.">
        <Button icon="plus" onClick={() => setForm(EMPTY)}>Add Educator</Button>
      </PageHeader>
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:max-w-2xl">
        <SearchInput value={q} onChange={setQ} placeholder="Search educators" />
        <Select label="Filter by specialization" value={specialty} onChange={setSpecialty} options={[{ value: "All", label: "All specializations" }, ...SPECIALTIES]} />
      </div>
      {rows.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((e) => (
            <Card key={e.id}>
              <div className="flex items-start gap-4">
                <Avatar name={e.name} src={e.image} size="lg" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-bold text-navy">{e.name}</p>
                  <p className="text-sm text-muted-foreground">{e.designation}</p>
                  <div className="mt-2"><Badge tone="primary" dot={false}>{e.specialization}</Badge></div>
                </div>
              </div>
              <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{e.bio}</p>
              <dl className="mt-4 space-y-1.5 text-sm">
                <div className="flex items-center gap-2"><Icon name="award" size={15} className="text-primary" /><dd className="min-w-0 truncate">{e.qualification} · {e.experience}</dd></div>
                <div className="flex items-center gap-2"><Icon name="mail" size={15} className="text-primary" /><dd className="min-w-0 truncate">{e.email}</dd></div>
                <div className="flex items-center gap-2"><Icon name="video" size={15} className="text-primary" /><dd>{sessions.filter((s) => s.educatorId === e.id).length} sessions</dd></div>
              </dl>
              <div className="mt-4 flex items-center justify-end gap-1 border-t border-border pt-3">
                <Button variant="outline" size="sm" icon="edit" onClick={() => setForm(e)}>Edit</Button>
                <IconButton icon="trash" tone="danger" label={`Delete ${e.name}`} onClick={() => confirm({ title: "Delete this educator?", danger: true, confirmLabel: "Delete educator", message: `${e.name} will be removed from the educator list. Their sessions keep the speaker name.`, onConfirm: () => { remove("educators", e.id); log(`Deleted educator ${e.name}`); toast("Educator deleted."); } })} />
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card><EmptyState icon="award" title="No educators found" text="Add an educator or change the search." /></Card>
      )}
      {form && (
        <FormModal
          title={form.id ? "Edit Educator" : "Add Educator"} fields={FIELDS} initial={form}
          submitLabel={form.id ? "Save changes" : "Add Educator"} onClose={() => setForm(null)}
          onSubmit={(v) => {
            save("educators", v, "e");
            log(`${v.id ? "Updated" : "Added"} educator ${v.name}`);
            toast(v.id ? "Educator updated." : "Educator added.");
            setForm(null);
          }}
        />
      )}
    </div>
  );
}
