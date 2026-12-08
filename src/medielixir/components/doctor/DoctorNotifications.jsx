import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { NOTIFICATION_TYPES, fmtDate, matches } from "../../utils/helpers.js";
import { notificationVisibleTo } from "../../utils/rules.js";
import Icon from "../common/Icon.jsx";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  PageHeader,
  SearchInput,
  Select,
  Tabs,
} from "../common/ui.jsx";

const TYPE_ICONS = {
  "Upcoming Session Reminder": "calendar",
  "Registration Confirmation": "checkCircle",
  "Session Cancellation": "alert",
  "New Recording Available": "playCircle",
  "New Learning Material": "book",
  "General Announcement": "bell",
};

export default function DoctorNotifications() {
  const { currentDoctor, notifications, registrations, markNotificationRead, toast } = useApp();
  const [tab, setTab] = useState("All");
  const [type, setType] = useState("All");
  const [q, setQ] = useState("");

  if (!currentDoctor) return null;

  const visible = notifications
    .filter((n) => notificationVisibleTo(n, currentDoctor, registrations))
    .sort((a, b) => b.date.localeCompare(a.date));

  const unreadIds = visible.filter((n) => !n.readBy.includes(currentDoctor.id)).map((n) => n.id);

  const rows = visible.filter((n) => {
    const isRead = n.readBy.includes(currentDoctor.id);
    if (tab === "Unread" && isRead) return false;
    if (type !== "All" && n.type !== type) return false;
    return matches(q, n.title, n.message, n.type);
  });

  return (
    <div>
      <PageHeader
        title="Notifications"
        subtitle="Announcements, reminders and updates from the Medielixir academic team."
      >
        <Button
          variant="outline"
          icon="checkCircle"
          disabled={!unreadIds.length}
          onClick={() => {
            markNotificationRead(unreadIds, currentDoctor.id);
            toast("All notifications marked as read.", "info");
          }}
        >
          Mark All as Read ({unreadIds.length})
        </Button>
      </PageHeader>

      <Card padded={false}>
        <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center lg:justify-between">
          <Tabs
            tabs={[
              { value: "All", label: `All (${visible.length})` },
              { value: "Unread", label: `Unread (${unreadIds.length})` },
            ]}
            value={tab}
            onChange={setTab}
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:w-[460px]">
            <SearchInput value={q} onChange={setQ} placeholder="Search notifications" />
            <Select
              label="Filter by notification type"
              value={type}
              onChange={setType}
              options={[{ value: "All", label: "All types" }, ...NOTIFICATION_TYPES]}
            />
          </div>
        </div>

        {rows.length ? (
          <ul className="divide-y divide-border">
            {rows.map((n) => {
              const isRead = n.readBy.includes(currentDoctor.id);
              const icon = TYPE_ICONS[n.type] || "bell";
              return (
                <li
                  key={n.id}
                  className={`flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-start ${!isRead ? "bg-primary/5" : ""}`}
                >
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${isRead ? "bg-muted text-muted-foreground" : "bg-primary/15 text-primary"}`}
                  >
                    <Icon name={icon} size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={isRead ? "neutral" : "primary"} dot={!isRead}>
                        {isRead ? "Read" : "Unread"}
                      </Badge>
                      <Badge tone="navy" dot={false}>
                        {n.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{fmtDate(n.date)}</span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-navy">{n.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {n.message}
                    </p>
                  </div>
                  {!isRead && (
                    <Button
                      size="sm"
                      variant="outline"
                      icon="check"
                      className="shrink-0"
                      onClick={() => {
                        markNotificationRead(n.id, currentDoctor.id);
                        toast("Marked as read.", "info");
                      }}
                    >
                      Mark Read
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <EmptyState
            icon="bell"
            title={tab === "Unread" ? "No unread notifications" : "No notifications match"}
            text={
              tab === "Unread"
                ? "You have read every notification."
                : "Try clearing your search or type filter."
            }
          />
        )}
      </Card>
    </div>
  );
}
