import { useState } from "react";

import Icon from "../common/Icon.jsx";
import { Button, Modal, Toggle, inputClass } from "../common/ui.jsx";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_RE = /^https?:\/\/\S+$/i;

// fields: [{ name, label, type, options, required, full, placeholder, hint, showIf, min }]
// types: text | email | url | number | date | time | textarea | select | toggle | file | multiselect
export default function FormModal({ title, fields, initial, onSubmit, onClose, submitLabel = "Save", derive, size = "md", note }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);

  const set = (name, value) => {
    setValues((v) => {
      const next = { ...v, [name]: value };
      return derive ? derive(next, name) : next;
    });
    setErrors((e) => ({ ...e, [name]: undefined }));
  };
  const shown = fields.filter((f) => !f.showIf || f.showIf(values));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    shown.forEach((f) => {
      const v = values[f.name];
      const emptyValue = v === undefined || v === null || String(v).trim() === "" || (Array.isArray(v) && !v.length);
      if (f.required && emptyValue) errs[f.name] = `${f.label} is required.`;
      else if (!emptyValue && f.type === "email" && !EMAIL.test(v)) errs[f.name] = "Enter a valid email address.";
      else if (!emptyValue && f.type === "url" && !URL_RE.test(v)) errs[f.name] = "Enter a full link starting with http:// or https://";
      else if (!emptyValue && f.type === "number" && Number(v) < (f.min ?? 0)) errs[f.name] = `Must be at least ${f.min ?? 0}.`;
      else if (f.validate) {
        const msg = f.validate(v, values);
        if (msg) errs[f.name] = msg;
      }
    });
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit(values);
  };

  const onFile = (f, file) => {
    if (!file) return;
    setUploading(true);
    // Simulated upload: the file stays in the browser and is never sent to a server.
    setTimeout(() => {
      setValues((v) => ({
        ...v,
        [f.name]: file.name,
        fileUrl: URL.createObjectURL(file),
        fileType: (file.name.split(".").pop() || "FILE").toUpperCase().slice(0, 4),
      }));
      setUploading(false);
    }, 900);
  };

  const control = (f) => {
    const id = `f-${f.name}`;
    const v = values[f.name] ?? "";
    const common = { id, "aria-invalid": Boolean(errors[f.name]), className: `${inputClass} ${errors[f.name] ? "border-destructive" : ""}` };
    switch (f.type) {
      case "textarea":
        return <textarea {...common} rows={3} value={v} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />;
      case "select":
        return (
          <select {...common} value={v} onChange={(e) => set(f.name, e.target.value)}>
            {!f.required || v === "" ? <option value="">{f.placeholder || "Select…"}</option> : null}
            {f.options.map((o) => {
              const opt = typeof o === "string" ? { value: o, label: o } : o;
              return <option key={opt.value} value={opt.value}>{opt.label}</option>;
            })}
          </select>
        );
      case "toggle":
        return (
          <div className="flex h-11 items-center gap-3">
            <Toggle checked={Boolean(values[f.name])} onChange={(val) => set(f.name, val)} label={f.label} />
            <span className="text-sm text-muted-foreground">{values[f.name] ? "On" : "Off"}</span>
          </div>
        );
      case "file":
        return (
          <div>
            <label htmlFor={id} className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-border bg-muted/50 px-4 py-4 text-sm hover:border-primary">
              <Icon name="upload" size={18} className="text-primary" />
              <span className="min-w-0 flex-1 truncate text-foreground">
                {uploading ? "Uploading (simulated)…" : v || "Choose a file from your device"}
              </span>
              <span className="shrink-0 font-semibold text-primary">Browse</span>
            </label>
            <input id={id} type="file" className="sr-only" onChange={(e) => onFile(f, e.target.files?.[0])} />
            {uploading && (
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-2/3 animate-pulse rounded-full bg-primary" />
              </div>
            )}
          </div>
        );
      case "multiselect":
        return (
          <div className="max-h-44 space-y-1 overflow-y-auto rounded-lg border border-border p-2">
            {f.options.map((o) => {
              const checked = (values[f.name] || []).includes(o.value);
              return (
                <label key={o.value} className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm hover:bg-muted">
                  <input
                    type="checkbox"
                    className="size-4 accent-primary"
                    checked={checked}
                    onChange={() => set(f.name, checked ? values[f.name].filter((x) => x !== o.value) : [...(values[f.name] || []), o.value])}
                  />
                  <span className="min-w-0 truncate">{o.label}</span>
                </label>
              );
            })}
          </div>
        );
      default:
        return <input {...common} type={f.type || "text"} value={v} min={f.min} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />;
    }
  };

  return (
    <Modal
      title={title}
      size={size}
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="mx-form" disabled={uploading}>{submitLabel}</Button>
        </>
      }
    >
      <form id="mx-form" onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        {note && <div className="sm:col-span-2">{note}</div>}
        {shown.map((f) => (
          <div key={f.name} className={f.full || f.type === "textarea" || f.type === "multiselect" || f.type === "file" ? "sm:col-span-2" : ""}>
            <label htmlFor={`f-${f.name}`} className="mb-1.5 block text-sm font-semibold text-foreground">
              {f.label}
              {f.required && <span className="text-destructive"> *</span>}
            </label>
            {control(f)}
            {f.hint && !errors[f.name] && <p className="mt-1 text-xs text-muted-foreground">{f.hint}</p>}
            {errors[f.name] && <p className="mt-1 text-xs font-medium text-destructive" role="alert">{errors[f.name]}</p>}
          </div>
        ))}
      </form>
    </Modal>
  );
}
