import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { copyText, fmtDate, fmtTime } from "../../utils/helpers.js";
import { connectGoogleAccount, createMeetLink, disconnectGoogleAccount } from "../../utils/googleMeet.js";
import Icon from "../common/Icon.jsx";
import { Button, Card, DemoNote, EmptyState, IconButton, PageHeader, Select, StatusBadge } from "../common/ui.jsx";

export default function Meet() {
  const { meet, setMeet, sessions, patch, toast, log } = useApp();
  const [busy, setBusy] = useState("");
  const [sessionId, setSessionId] = useState("");

  const connect = async () => {
    setBusy("connect");
    const res = meet.connected ? await disconnectGoogleAccount() : await connectGoogleAccount();
    setMeet((m) => ({ ...m, ...res }));
    setBusy("");
    toast(res.connected ? "Google account connected (demo)." : "Google account disconnected.", "info");
  };
  const generate = async () => {
    setBusy("link");
    const lastLink = await createMeetLink();
    setMeet((m) => ({ ...m, lastLink }));
    setBusy("");
    toast("Demo meeting link created.", "info");
  };
  const copy = async (url) => toast((await copyText(url)) ? "Meeting link copied." : "Could not copy the link.", "info");
  const linkToSession = () => {
    const s = sessions.find((x) => x.id === sessionId);
    if (!s) return;
    patch("sessions", s.id, { meetUrl: meet.lastLink });
    log(`Linked a demo Google Meet link to “${s.title}”`);
    toast("Meeting link added to the session.");
    setSessionId("");
  };
  const linked = sessions.filter((s) => s.meetUrl);

  return (
    <div>
      <PageHeader title="Google Meet Integration" subtitle="Create meeting links and attach them to live sessions." />
      <DemoNote>
        This page simulates Google Meet. No Google account is contacted and no real meetings are created — links are samples in Google Meet's format. The screens are laid out so a real Google Workspace connection can be added later.
      </DemoNote>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Google Workspace Connection">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon name="video" size={22} /></span>
              <div className="min-w-0">
                <p className="font-bold text-navy">Google Workspace</p>
                <p className="truncate text-sm text-muted-foreground">{meet.connected ? meet.account : "No account connected"}</p>
              </div>
            </div>
            <StatusBadge status={meet.connected ? "Connected" : "Not connected"} />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button variant={meet.connected ? "outline" : "primary"} icon={meet.connected ? "x" : "link"} disabled={busy === "connect"} onClick={connect}>
              {busy === "connect" ? "Please wait…" : meet.connected ? "Disconnect Google Account" : "Connect Google Account"}
            </Button>
            {meet.connected && <span className="text-xs text-muted-foreground">Connected {fmtDate(meet.connectedAt.slice(0, 10))} (simulated)</span>}
          </div>
        </Card>

        <Card title="Create a Meeting Link">
          {!meet.connected ? (
            <EmptyState icon="lock" title="Connect a Google account first" text="Use the Connect button to simulate linking your Google Workspace account." />
          ) : (
            <div className="space-y-4">
              <Button icon="plus" disabled={busy === "link"} onClick={generate}>{busy === "link" ? "Creating…" : "Create Google Meet Link"}</Button>
              {meet.lastLink && (
                <>
                  <div>
                    <p className="mb-1.5 text-sm font-semibold text-foreground">Meeting URL <span className="font-normal text-muted-foreground">(demonstration link)</span></p>
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/50 py-1 pr-1 pl-3">
                      <span className="min-w-0 flex-1 truncate text-sm font-medium text-navy">{meet.lastLink}</span>
                      <IconButton icon="copy" label="Copy Meeting URL" tone="primary" onClick={() => copy(meet.lastLink)} />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" icon="copy" onClick={() => copy(meet.lastLink)}>Copy Meeting URL</Button>
                    <Button variant="navy" icon="external" onClick={() => window.open(meet.lastLink, "_blank", "noopener")}>Launch Meeting</Button>
                  </div>
                  <div className="border-t border-border pt-4">
                    <p className="mb-1.5 text-sm font-semibold text-foreground">Link Meeting to Session</p>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <Select label="Choose a session" value={sessionId} onChange={setSessionId} options={[{ value: "", label: "Choose a session…" }, ...sessions.filter((s) => !["Completed", "Cancelled"].includes(s.status)).map((s) => ({ value: s.id, label: s.title }))]} />
                      <Button icon="link" disabled={!sessionId} onClick={linkToSession}>Link</Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </Card>
      </div>

      <Card title="Sessions with Meeting Links" className="mt-6" padded={false}>
        {linked.length ? (
          <ul>
            {linked.map((s) => (
              <li key={s.id} className="flex flex-col gap-3 border-b border-border px-5 py-4 last:border-0 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-foreground">{s.title}</p>
                  <p className="truncate text-sm text-muted-foreground">{fmtDate(s.date)} · {fmtTime(s.startTime)} · {s.meetUrl}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <StatusBadge status={s.status} />
                  <IconButton icon="copy" label={`Copy link for ${s.title}`} onClick={() => copy(s.meetUrl)} />
                  <IconButton icon="external" label={`Launch meeting for ${s.title}`} tone="primary" onClick={() => window.open(s.meetUrl, "_blank", "noopener")} />
                  <IconButton icon="x" tone="danger" label={`Remove link from ${s.title}`} onClick={() => { patch("sessions", s.id, { meetUrl: "" }); toast("Meeting link removed from the session.", "info"); }} />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState icon="link" title="No sessions have a meeting link" text="Create a link above and attach it to a session." />
        )}
      </Card>
    </div>
  );
}
