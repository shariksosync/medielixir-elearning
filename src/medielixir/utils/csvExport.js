const escape = (v) => {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export const downloadFile = (filename, content, type) => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

// columns: [{ label, value: (row) => any }]
export const toCSV = (columns, rows) =>
  [columns.map((c) => escape(c.label)).join(","), ...rows.map((r) => columns.map((c) => escape(c.value(r))).join(","))].join("\n");

export const downloadCSV = (filename, columns, rows) =>
  downloadFile(filename, "\uFEFF" + toCSV(columns, rows), "text/csv;charset=utf-8;");
