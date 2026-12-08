import { useApp } from "../../context/AppContext.jsx";
import { downloadICS } from "../../utils/calendarExport.js";
import { copyText, fmtDate, fmtDuration, fmtTime } from "../../utils/helpers.js";
import { canRegister, findRegistration, seatsLeft } from "../../utils/rules.js";
import Icon from "../common/Icon.jsx";
import { Avatar, Badge, Button, Modal, StatusBadge, Thumb } from "../common/ui.jsx";
import { materialUrl } from "../admin/Materials.jsx";

export default function SessionDetailModal({ session, onClose, onRegistered }) {
  const {
    currentDoctor,
    registrations,
    educators,
    materials,
    recordings,
    settings,
    registerForSession,
    setRegistrationStatus,
    markDownloaded,
    confirm,
    toast,
  } = useApp();

  if (!session || !currentDoctor) return null;

  const reg = findRegistration(registrations, currentDoctor.id, session.id);
  const seats = seatsLeft(session, registrations);
  const check = canRegister(session, registrations, currentDoctor.id);
  const educator = educators.find((e) => e.id === session.educatorId);
  const relatedMaterials = materials.filter(
    (m) =>
      m.status === "Published" &&
      m.sessionId === session.id &&
      (m.access === "All Doctors" || reg?.status === "Approved"),
  );
  const relatedRecordings = recordings.filter(
    (v) => v.status === "Published" && v.sessionId === session.id,
  );

  const handleRegister = () => {
    const res = registerForSession(currentDoctor.id, session.id);
    if (!res.ok) {
      toast(res.reason, "error");
      return;
    }
    toast(
      res.status === "Approved"
        ? "Registration confirmed! You can now join when the class starts."
        : "Registration submitted! Status is Pending admin review.",
    );
    if (onRegistered) onRegistered(session, res.status);
  };

  const handleCancel = () => {
    if (!reg) return;
    confirm({
      title: "Cancel registration?",
      danger: true,
      confirmLabel: "Cancel registration",
      message: `Your seat for “${session.title}” will be released. You can register again later if seats are open.`,
      onConfirm: () => {
        setRegistrationStatus(reg.id, "Cancelled");
        toast("Registration cancelled.", "info");
      },
    });
  };

  return (
    <Modal
      title={session.title}
      size="lg"
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button
            variant="outline"
            icon="calendarPlus"
            onClick={() => {
              downloadICS(session);
              toast("Calendar event (.ics) downloaded.", "info");
            }}
          >
            Add to Calendar
          </Button>
          {reg?.status === "Approved" && session.meetUrl && (
            <Button
              variant="success"
              icon="external"
              onClick={() => window.open(session.meetUrl, "_blank", "noopener")}
            >
              Join Google Meet (Demo)
            </Button>
          )}
          {reg &&
            (reg.status === "Pending" || reg.status === "Approved") &&
            settings.allowCancellation &&
            session.status !== "Completed" && (
              <Button variant="dangerOutline" icon="x" onClick={handleCancel}>
                Cancel Registration
              </Button>
            )}
          {check.ok && (
            <Button icon="checkCircle" onClick={handleRegister}>
              Register Now
            </Button>
          )}
        </>
      }
    >
      <div className="space-y-5">
        <div className="overflow-hidden rounded-2xl border border-border">
          <Thumb src={session.thumbnail} alt={session.title} className="h-52 w-full sm:h-64" />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="primary" dot={false}>
            {session.specialty}
          </Badge>
          <StatusBadge status={session.status} />
          {session.featured && (
            <Badge tone="warning" dot={false}>
              Featured Session
            </Badge>
          )}
          {reg && reg.status !== "Cancelled" && (
            <Badge
              tone={
                reg.status === "Approved"
                  ? "success"
                  : reg.status === "Pending"
                    ? "warning"
                    : "danger"
              }
            >
              Your Status: {reg.status}
            </Badge>
          )}
        </div>

        <p className="text-sm leading-relaxed text-foreground">{session.description}</p>

        <div className="grid gap-3 rounded-2xl border border-border bg-muted/40 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase">Date</p>
            <p className="mt-1 text-sm font-bold text-navy">{fmtDate(session.date)}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase">Time</p>
            <p className="mt-1 text-sm font-bold text-navy">
              {fmtTime(session.startTime)} – {fmtTime(session.endTime)}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase">Duration</p>
            <p className="mt-1 text-sm font-bold text-navy">{fmtDuration(session.duration)}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase">Available Seats</p>
            <p className="mt-1 text-sm font-bold text-navy">
              {seats} of {session.maxParticipants} left
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 rounded-2xl border border-border p-4">
          <Avatar name={session.speaker} src={session.speakerImage} size="lg" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase">
              Faculty / Speaker
            </p>
            <p className="mt-0.5 text-base font-bold text-navy">{session.speaker}</p>
            {session.speakerDesignation && (
              <p className="text-sm text-muted-foreground">{session.speakerDesignation}</p>
            )}
            {educator && (
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {educator.qualification} · {educator.experience} — {educator.bio}
              </p>
            )}
          </div>
        </div>

        {reg?.status === "Approved" && session.meetUrl && (
          <div className="flex flex-col gap-2 rounded-xl border border-emerald/30 bg-emerald/10 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-wide text-navy uppercase">
                Google Meet Link (Demo Mode)
              </p>
              <p className="truncate text-sm font-medium text-primary">{session.meetUrl}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button
                variant="outline"
                size="sm"
                icon="copy"
                onClick={async () => {
                  const ok = await copyText(session.meetUrl);
                  toast(ok ? "Meeting link copied." : "Could not copy link.", "info");
                }}
              >
                Copy Link
              </Button>
              <Button
                variant="success"
                size="sm"
                icon="external"
                onClick={() => window.open(session.meetUrl, "_blank", "noopener")}
              >
                Launch
              </Button>
            </div>
          </div>
        )}

        {!check.ok && (!reg || reg.status === "Cancelled") && (
          <div className="flex items-center gap-2 rounded-xl border border-border bg-muted px-4 py-3 text-sm text-muted-foreground">
            <Icon name="info" size={16} className="text-primary" />
            <span>{check.reason}</span>
          </div>
        )}

        {relatedMaterials.length > 0 && (
          <div>
            <h3 className="mb-2 text-sm font-bold text-navy">Session Learning Materials</h3>
            <ul className="divide-y divide-border rounded-xl border border-border">
              {relatedMaterials.map((m) => (
                <li key={m.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{m.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {m.category} · {m.fileType}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    icon="external"
                    onClick={() => {
                      markDownloaded(currentDoctor.id, m.id);
                      window.open(materialUrl(m), "_blank", "noopener");
                      toast(`Opened “${m.title}”.`, "info");
                    }}
                  >
                    Open
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {relatedRecordings.length > 0 && (
          <div>
            <h3 className="mb-2 text-sm font-bold text-navy">Session Recording Available</h3>
            <p className="text-xs text-muted-foreground">
              {relatedRecordings.map((v) => v.title).join(", ")} — watch it in Recorded Sessions.
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}
