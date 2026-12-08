import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { SESSION_STATUSES, fmtDate, fmtDuration, fmtTime, parseISO, toISO, today } from "../../utils/helpers.js";
import { Button, Card, EmptyState, IconButton, PageHeader, StatusBadge, Tabs, statusTone, toneBg, toneDot } from "../common/ui.jsx";
import { SessionFormModal, emptySession } from "./Sessions.jsx";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const addDays = (iso, n) => {
  const d = parseISO(iso);
  d.setDate(d.getDate() + n);
  return toISO(d);
};

function Chip({ session, onClick }) {
  const tone = statusTone(session.status);
  return (
    <button type="button" onClick={onClick} title={`${session.title} (${session.status})`} className={`flex w-full items-center gap-1.5 rounded-md px-1.5 py-1 text-left text-[11px] font-semibold text-foreground ${toneBg(tone)}`}>
      <span className={`size-1.5 shrink-0 rounded-full ${toneDot(tone)}`} />
      <span className="truncate">{fmtTime(session.startTime)} {session.title}</span>
    </button>
  );
}

export default function Calendar() {
  const { sessions, settings } = useApp();
  const [mode, setMode] = useState("Month");
  const [cursor, setCursor] = useState(today());
  const [selected, setSelected] = useState(today());
  const [form, setForm] = useState(null);

  const byDate = sessions.reduce((acc, s) => {
    (acc[s.date] ||= []).push(s);
    return acc;
  }, {});
  Object.values(byDate).forEach((list) => list.sort((a, b) => a.startTime.localeCompare(b.startTime)));

  const cur = parseISO(cursor);
  const shift = (dir) => {
    if (mode === "Month") setCursor(toISO(new Date(cur.getFullYear(), cur.getMonth() + dir, 1)));
    else {
      const next = addDays(cursor, dir * (mode === "Week" ? 7 : 1));
      setCursor(next);
      if (mode === "Day") setSelected(next);
    }
  };
  const pick = (iso) => {
    setSelected(iso);
    setCursor(iso);
  };

  const monthStart = new Date(cur.getFullYear(), cur.getMonth(), 1);
  const gridStart = addDays(toISO(monthStart), -monthStart.getDay());
  const monthCells = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
  const weekStart = addDays(cursor, -cur.getDay());
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const heading =
    mode === "Month"
      ? cur.toLocaleDateString("en-IN", { month: "long", year: "numeric" })
      : mode === "Week"
        ? `${fmtDate(weekDays[0])} – ${fmtDate(weekDays[6])}`
        : cur.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const selectedSessions = byDate[selected] || [];
  const dayList = byDate[cursor] || [];

  return (
    <div>
      <PageHeader title="Session Calendar" subtitle="See every session by month, week or day.">
        <Button icon="plus" onClick={() => setForm(emptySession(settings, selected))}>Create session</Button>
      </PageHeader>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <Card padded={false}>
          <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-1">
              <IconButton icon="chevronLeft" label={`Previous ${mode.toLowerCase()}`} onClick={() => shift(-1)} />
              <IconButton icon="chevronRight" label={`Next ${mode.toLowerCase()}`} onClick={() => shift(1)} />
              <h2 className="ml-2 min-w-0 truncate text-base font-bold text-navy">{heading}</h2>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => pick(today())}>Today</Button>
              <Tabs tabs={["Month", "Week", "Day"]} value={mode} onChange={setMode} />
            </div>
          </div>

          {mode === "Month" && (
            <div>
              <div className="grid grid-cols-7 border-b border-border bg-muted/60 text-center text-xs font-semibold text-muted-foreground uppercase">
                {WEEKDAYS.map((d) => <div key={d} className="py-2">{d}</div>)}
              </div>
              <div className="grid grid-cols-7">
                {monthCells.map((iso) => {
                  const inMonth = parseISO(iso).getMonth() === cur.getMonth();
                  const list = byDate[iso] || [];
                  return (
                    <div key={iso} className={`min-h-16 border-r border-b border-border p-1 last:border-r-0 sm:min-h-24 sm:p-1.5 ${iso === selected ? "bg-primary/5" : ""} ${inMonth ? "" : "bg-muted/40"}`}>
                      <button
                        type="button"
                        onClick={() => setSelected(iso)}
                        aria-label={`${fmtDate(iso)}, ${list.length} session${list.length === 1 ? "" : "s"}`}
                        aria-pressed={iso === selected}
                        className={`flex size-7 items-center justify-center rounded-full text-xs font-bold ${iso === today() ? "bg-primary text-primary-foreground" : inMonth ? "text-foreground hover:bg-muted" : "text-muted-foreground"}`}
                      >
                        {Number(iso.slice(8))}
                      </button>
                      <div className="mt-1 hidden space-y-1 sm:block">
                        {list.slice(0, 2).map((s) => <Chip key={s.id} session={s} onClick={() => setSelected(iso)} />)}
                        {list.length > 2 && <p className="px-1 text-[11px] font-semibold text-muted-foreground">+{list.length - 2} more</p>}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-1 sm:hidden">
                        {list.map((s) => <span key={s.id} className={`size-2 rounded-full ${toneDot(statusTone(s.status))}`} />)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {mode === "Week" && (
            <div className="grid divide-y divide-border md:grid-cols-7 md:divide-x md:divide-y-0">
              {weekDays.map((iso) => (
                <div key={iso} className={`min-h-20 p-2 md:min-h-72 ${iso === selected ? "bg-primary/5" : ""}`}>
                  <button type="button" onClick={() => setSelected(iso)} aria-pressed={iso === selected} className="mb-2 flex w-full items-center gap-2 text-left md:flex-col md:items-start md:gap-0">
                    <span className="text-xs font-semibold text-muted-foreground uppercase">{WEEKDAYS[parseISO(iso).getDay()]}</span>
                    <span className={`flex size-7 items-center justify-center rounded-full text-sm font-bold ${iso === today() ? "bg-primary text-primary-foreground" : "text-navy"}`}>{Number(iso.slice(8))}</span>
                  </button>
                  <div className="space-y-1">
                    {(byDate[iso] || []).map((s) => <Chip key={s.id} session={s} onClick={() => setSelected(iso)} />)}
                  </div>
                </div>
              ))}
            </div>
          )}

          {mode === "Day" &&
            (dayList.length ? (
              <ul>
                {dayList.map((s) => (
                  <li key={s.id} className="flex flex-col gap-3 border-b border-border px-5 py-4 last:border-0 sm:flex-row sm:items-center">
                    <div className="w-28 shrink-0">
                      <p className="font-bold text-navy">{fmtTime(s.startTime)}</p>
                      <p className="text-xs text-muted-foreground">to {fmtTime(s.endTime)}</p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground">{s.title}</p>
                      <p className="text-sm text-muted-foreground">{s.specialty} · {s.speaker} · {fmtDuration(s.duration)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={s.status} />
                      <Button variant="outline" size="sm" icon="edit" onClick={() => setForm(s)}>Edit</Button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState icon="calendar" title="No sessions on this day" action={<Button icon="plus" onClick={() => setForm(emptySession(settings, cursor))}>Create session</Button>} />
            ))}

          <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-border px-4 py-3">
            {SESSION_STATUSES.map((st) => (
              <span key={st} className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <span className={`size-2 rounded-full ${toneDot(statusTone(st))}`} />
                {st}
              </span>
            ))}
          </div>
        </Card>

        <Card title={fmtDate(selected)} padded={false} action={<Button variant="ghost" size="sm" icon="plus" onClick={() => setForm(emptySession(settings, selected))}>Add</Button>}>
          {selectedSessions.length ? (
            <ul>
              {selectedSessions.map((s) => (
                <li key={s.id} className="border-b border-border p-5 last:border-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="min-w-0 font-semibold text-foreground">{s.title}</p>
                    <StatusBadge status={s.status} />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{fmtTime(s.startTime)} – {fmtTime(s.endTime)} · {s.specialty}</p>
                  <p className="text-sm text-muted-foreground">{s.speaker}</p>
                  <Button variant="outline" size="sm" icon="edit" className="mt-3" onClick={() => setForm(s)}>Edit session</Button>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon="calendar" title="Nothing scheduled" text="Select another date or create a session for this day." />
          )}
        </Card>
      </div>
      {form && <SessionFormModal session={form} onClose={() => setForm(null)} />}
    </div>
  );
}
