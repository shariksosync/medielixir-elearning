import { useEffect, useMemo, useState } from "react";

import Icon from "./Icon.jsx";
import { Button, EmptyState } from "./ui.jsx";

// columns: [{ key, label, render(row), sort(row), className }]
export default function DataTable({ columns, rows, pageSize = 8, empty, minWidth = "min-w-[720px]" }) {
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState(null);

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sort) return rows;
    return [...rows].sort((a, b) => {
      const x = col.sort(a);
      const y = col.sort(b);
      const r = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
      return sort.dir === "asc" ? r : -r;
    });
  }, [rows, sort, columns]);

  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  useEffect(() => {
    if (page > pages) setPage(pages);
  }, [page, pages]);
  const visible = sorted.slice((page - 1) * pageSize, page * pageSize);

  if (!rows.length) return <EmptyState {...(empty || { title: "Nothing to show yet" })} />;

  return (
    <div>
      <div className="overflow-x-auto">
        <table className={`w-full text-left text-sm ${minWidth}`}>
          <thead>
            <tr className="border-b border-border bg-muted/60 text-xs tracking-wide text-muted-foreground uppercase">
              {columns.map((c) => (
                <th key={c.key} scope="col" className={`px-4 py-3 font-semibold whitespace-nowrap ${c.className || ""}`}>
                  {c.sort ? (
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 uppercase hover:text-foreground"
                      onClick={() => setSort((s) => (s?.key === c.key ? { key: c.key, dir: s.dir === "asc" ? "desc" : "asc" } : { key: c.key, dir: "asc" }))}
                    >
                      {c.label}
                      <Icon name="sort" size={12} className={sort?.key === c.key ? "text-primary" : ""} />
                    </button>
                  ) : (
                    c.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.id} className="border-b border-border last:border-0 hover:bg-muted/40">
                {columns.map((c) => (
                  <td key={c.key} className={`px-4 py-3 align-middle ${c.className || ""}`}>
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-sm text-muted-foreground">
        <span>
          Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, sorted.length)} of {sorted.length}
        </span>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" icon="chevronLeft" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</Button>
          <span className="px-1 font-semibold text-foreground">Page {page} of {pages}</span>
          <Button variant="outline" size="sm" disabled={page === pages} onClick={() => setPage(page + 1)}>Next<Icon name="chevronRight" size={16} /></Button>
        </div>
      </div>
    </div>
  );
}
