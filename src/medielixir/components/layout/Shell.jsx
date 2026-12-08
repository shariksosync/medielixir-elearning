import { useEffect, useRef, useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { matches } from "../../utils/helpers.js";
import Icon from "../common/Icon.jsx";
import { Avatar, Logo } from "../common/ui.jsx";

function useOutsideClose(open, onClose) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const handler = (e) => ref.current && !ref.current.contains(e.target) && onClose();
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, onClose]);
  return ref;
}

// nav: [{ id, label, icon, badge, group }], searchIndex: [{ label, sub, view, params }],
// bell: { count, items: [{ title, sub, onClick }], footer: { label, onClick } }
// variant: "admin" (dark navy ops sidebar) | "academy" (light medical academy rail)
export default function Shell({
  nav,
  portalLabel,
  profile,
  profileMenu,
  searchIndex,
  searchPlaceholder,
  bell,
  children,
  footer,
  variant = "admin",
  sidebarWidget,
}) {
  const { view, navigate, logout, confirm } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const searchRef = useOutsideClose(searchOpen, () => setSearchOpen(false));
  const bellRef = useOutsideClose(bellOpen, () => setBellOpen(false));
  const profileRef = useOutsideClose(profileOpen, () => setProfileOpen(false));

  const isAcademy = variant === "academy";
  const results = query.trim()
    ? searchIndex.filter((i) => matches(query, i.label, i.sub)).slice(0, 8)
    : [];
  const askLogout = () =>
    confirm({
      title: "Log out of Medielixir?",
      message:
        "You will return to the login page. Demo changes made in this visit stay until the page is refreshed.",
      confirmLabel: "Log out",
      onConfirm: logout,
    });

  const go = (id) => {
    setDrawer(false);
    if (id === "logout") askLogout();
    else navigate(id);
  };

  const sidebar = (mobile) => (
    <nav
      className={`flex h-full flex-col ${isAcademy ? "border-r border-border bg-card text-foreground" : "bg-sidebar text-sidebar-foreground"}`}
      aria-label={`${portalLabel} navigation`}
    >
      <div
        className={`flex h-16 shrink-0 items-center justify-between gap-2 border-b px-4 ${isAcademy ? "border-border" : "border-sidebar-border"}`}
      >
        <Logo light={!isAcademy} compact={collapsed && !mobile} />
        {mobile && (
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setDrawer(false)}
            className={`rounded-lg p-2 ${isAcademy ? "hover:bg-muted" : "hover:bg-sidebar-accent"}`}
          >
            <Icon name="x" />
          </button>
        )}
      </div>
      {(!collapsed || mobile) && (
        <p
          className={`px-5 pt-5 pb-2 text-[11px] font-bold tracking-widest uppercase ${isAcademy ? "text-primary" : "text-sidebar-foreground/50"}`}
        >
          {portalLabel}
        </p>
      )}
      <ul
        className={`flex-1 space-y-1 overflow-y-auto px-3 pb-4 ${collapsed && !mobile ? "pt-4" : ""}`}
      >
        {nav.map((item, idx) => {
          const active = view === item.id;
          const prevGroup = idx > 0 ? nav[idx - 1]?.group : null;
          const showGroup =
            isAcademy && (!collapsed || mobile) && item.group && item.group !== prevGroup;
          const activeClasses = isAcademy
            ? "bg-primary/10 text-primary font-bold"
            : "bg-sidebar-primary text-sidebar-primary-foreground";
          const idleClasses = isAcademy
            ? "text-muted-foreground hover:bg-muted hover:text-navy"
            : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground";
          return (
            <li key={item.id}>
              {showGroup && (
                <p className="mt-4 mb-1 px-3 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                  {item.group}
                </p>
              )}
              <button
                type="button"
                onClick={() => go(item.id)}
                title={collapsed && !mobile ? item.label : undefined}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary/30 ${active ? activeClasses : idleClasses} ${collapsed && !mobile ? "justify-center" : ""}`}
              >
                <Icon name={item.icon} size={18} />
                {(!collapsed || mobile) && (
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                )}
                {(!collapsed || mobile) && item.badge ? (
                  <span className="rounded-full bg-emerald px-2 py-0.5 text-xs font-bold text-accent-foreground">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
      {(!collapsed || mobile) && sidebarWidget && (
        <div className="shrink-0 border-t border-border p-3">{sidebarWidget}</div>
      )}
    </nav>
  );

  return (
    <div className="min-h-screen bg-background">
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden transition-[width] duration-200 lg:block ${collapsed ? "w-20" : "w-64"}`}
      >
        {sidebar(false)}
      </aside>

      {drawer && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-navy/50"
            onClick={() => setDrawer(false)}
            aria-hidden="true"
          />
          <aside className="animate-in-up absolute inset-y-0 left-0 w-72 max-w-[85vw]">
            {sidebar(true)}
          </aside>
        </div>
      )}

      <div
        className={`flex min-w-0 min-h-screen flex-col transition-[padding] duration-200 ${collapsed ? "lg:pl-20" : "lg:pl-64"}`}
      >
        <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-border bg-card/95 px-3 backdrop-blur-sm sm:gap-3 sm:px-6">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setDrawer(true)}
            className="rounded-lg p-2.5 text-navy hover:bg-muted lg:hidden"
          >
            <Icon name="menu" size={20} />
          </button>
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed(!collapsed)}
            className="hidden rounded-lg p-2.5 text-navy hover:bg-muted lg:block"
          >
            <Icon name="sidebar" size={20} />
          </button>

          <div ref={searchRef} className="relative min-w-0 flex-1 sm:max-w-md">
            <Icon
              name="search"
              size={16}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              aria-label={searchPlaceholder}
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              className="h-10 w-full rounded-lg border border-border bg-background pr-3 pl-9 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-primary/15"
            />
            {searchOpen && query.trim() && (
              <div className="absolute top-12 right-0 left-0 z-30 overflow-hidden rounded-xl border border-border bg-card shadow-card">
                {results.length ? (
                  results.map((r, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        navigate(r.view, r.params || {});
                        setQuery("");
                        setSearchOpen(false);
                      }}
                      className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm hover:bg-muted"
                    >
                      <span className="min-w-0 truncate font-medium text-foreground">
                        {r.label}
                      </span>
                      <span className="shrink-0 text-xs text-muted-foreground">{r.sub}</span>
                    </button>
                  ))
                ) : (
                  <p className="px-4 py-3 text-sm text-muted-foreground">
                    No results for “{query}”.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <div ref={bellRef} className="relative">
              <button
                type="button"
                aria-label={`Notifications${bell.count ? `, ${bell.count} new` : ""}`}
                onClick={() => setBellOpen(!bellOpen)}
                className="relative rounded-lg p-2.5 text-navy hover:bg-muted"
              >
                <Icon name="bell" size={20} />
                {bell.count > 0 && (
                  <span className="absolute top-1 right-1 flex min-w-4.5 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                    {bell.count}
                  </span>
                )}
              </button>
              {bellOpen && (
                <div className="absolute right-0 z-30 mt-2 w-80 max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-xl border border-border bg-card shadow-card">
                  <p className="border-b border-border px-4 py-3 text-sm font-bold text-navy">
                    {bell.title}
                  </p>
                  <div className="max-h-72 overflow-y-auto">
                    {bell.items.length ? (
                      bell.items.map((item, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            setBellOpen(false);
                            item.onClick();
                          }}
                          className="block w-full border-b border-border px-4 py-3 text-left last:border-0 hover:bg-muted"
                        >
                          <span className="block truncate text-sm font-semibold text-foreground">
                            {item.title}
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {item.sub}
                          </span>
                        </button>
                      ))
                    ) : (
                      <p className="px-4 py-6 text-center text-sm text-muted-foreground">
                        You're all caught up.
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBellOpen(false);
                      bell.footer.onClick();
                    }}
                    className="block w-full border-t border-border px-4 py-3 text-center text-sm font-semibold text-primary hover:bg-muted"
                  >
                    {bell.footer.label}
                  </button>
                </div>
              )}
            </div>

            <div ref={profileRef} className="relative">
              <button
                type="button"
                aria-label="Account menu"
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-muted"
              >
                <Avatar name={profile.name} src={profile.image} size="sm" />
                <span className="hidden min-w-0 text-left md:block">
                  <span className="block max-w-36 truncate text-sm font-bold text-navy">
                    {profile.name}
                  </span>
                  <span className="block max-w-36 truncate text-xs text-muted-foreground">
                    {profile.sub}
                  </span>
                </span>
                <Icon
                  name="chevronDown"
                  size={16}
                  className="hidden text-muted-foreground md:block"
                />
              </button>
              {profileOpen && (
                <div className="absolute right-0 z-30 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-card py-1 shadow-card">
                  {profileMenu.map((m) => (
                    <button
                      key={m.label}
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate(m.view);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-medium text-foreground hover:bg-muted"
                    >
                      <Icon name={m.icon} size={16} className="text-muted-foreground" />
                      {m.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      askLogout();
                    }}
                    className="flex w-full items-center gap-3 border-t border-border px-4 py-2.5 text-left text-sm font-medium text-destructive hover:bg-destructive/5"
                  >
                    <Icon name="logout" size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
          {children}
        </main>
        {footer}
      </div>
    </div>
  );
}
