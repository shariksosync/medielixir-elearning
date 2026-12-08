import { useEffect, useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { SPECIALTIES, fmtDate, fmtDuration } from "../../utils/helpers.js";
import { doctorLearningStats } from "../../utils/rules.js";
import { useLookups } from "../../utils/useLookups.js";
import {
  Avatar,
  BarList,
  Button,
  Card,
  PageHeader,
  ProgressRing,
  Select,
  StatCard,
  StatusBadge,
  inputClass,
} from "../common/ui.jsx";

export default function DoctorProfilePage() {
  const {
    currentDoctor,
    doctors,
    sessions,
    registrations,
    attendance,
    watched,
    downloads,
    recordings,
    materials,
    save,
    toast,
  } = useApp();
  const look = useLookups();
  const [form, setForm] = useState(currentDoctor || {});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (currentDoctor) setForm(currentDoctor);
  }, [currentDoctor]);

  if (!currentDoctor) return null;

  const stats = doctorLearningStats(currentDoctor.id, {
    sessions,
    registrations,
    attendance,
    recordings,
    watched,
    downloads,
  });

  const specialtyBreakdown = Object.entries(
    [
      ...stats.attended.map((a) => ({
        sp: look.session[a.sessionId]?.specialty,
        mins: look.session[a.sessionId]?.duration || 0,
      })),
      ...stats.myWatched.map((w) => {
        const rec = recordings.find((v) => v.id === w.recordingId);
        return { sp: rec?.specialty, mins: rec?.duration || 0 };
      }),
    ].reduce((acc, item) => {
      if (item.sp) acc[item.sp] = (acc[item.sp] || 0) + item.mins;
      return acc;
    }, {}),
  )
    .map(([label, value]) => ({ label, value, display: fmtDuration(value) }))
    .sort((a, b) => b.value - a.value);

  const update = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name?.trim()) errs.name = "Doctor name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((form.email || "").trim()))
      errs.email = "Enter a valid email address.";
    else if (
      doctors.some(
        (d) =>
          d.id !== currentDoctor.id && d.email.toLowerCase() === form.email.trim().toLowerCase(),
      )
    ) {
      errs.email = "This email is already used by another doctor.";
    }
    if (String(form.phone || "").replace(/\D/g, "").length < 10)
      errs.phone = "Enter a valid phone number.";
    if (!form.regNo?.trim()) errs.regNo = "Medical registration number is required.";
    if (!form.specialization) errs.specialization = "Specialization is required.";
    if (!form.city?.trim()) errs.city = "City is required.";
    if (form.avatar?.trim() && !/^https?:\/\/\S+$/i.test(form.avatar.trim())) {
      errs.avatar = "Enter a full URL starting with http:// or https://";
    }

    setErrors(errs);
    if (Object.keys(errs).length) return;

    save("doctors", { ...currentDoctor, ...form }, "d");
    toast("Your profile has been updated.");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Profile"
        subtitle="Manage your medical credentials and review your continuing medical education transcript."
      />

      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Avatar name={currentDoctor.name} src={currentDoctor.avatar} size="xl" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-extrabold tracking-tight text-navy">
                {currentDoctor.name}
              </h2>
              <StatusBadge status={currentDoctor.status} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {currentDoctor.specialization} · {currentDoctor.qualification || "Physician"} ·{" "}
              {currentDoctor.hospital || currentDoctor.city}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Medical Reg. No:{" "}
              <span className="font-semibold text-foreground">{currentDoctor.regNo}</span> · Member
              since {fmtDate(currentDoctor.registrationDate)}
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-muted/40 px-4 py-3">
            <ProgressRing
              value={stats.hoursLearned}
              max={10}
              size={56}
              stroke={5}
              centerText={`${stats.hoursLearned}h`}
            />
            <div>
              <p className="text-xs font-bold text-navy uppercase">CME Goal</p>
              <p className="text-xs text-muted-foreground">{stats.hoursLearned} / 10 hrs</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon="checkCircle"
          label="Sessions Attended"
          value={stats.attended.length}
          tone="emerald"
        />
        <StatCard
          icon="clock"
          label="Hours Learned"
          value={`${stats.hoursLearned} hrs`}
          hint={fmtDuration(stats.totalMinutes)}
        />
        <StatCard
          icon="playCircle"
          label="Recordings Watched"
          value={stats.myWatched.length}
          tone="navy"
        />
        <StatCard
          icon="book"
          label="Resources Accessed"
          value={stats.myDownloads.length}
          tone="warning"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Card title="Edit Profile Details">
          <form onSubmit={handleSave} className="grid grid-cols-1 gap-4 sm:grid-cols-2" noValidate>
            <div>
              <label htmlFor="p-name" className="mb-1.5 block text-sm font-semibold">
                Doctor Name
              </label>
              <input
                id="p-name"
                className={inputClass}
                value={form.name || ""}
                onChange={(e) => update("name", e.target.value)}
              />
              {errors.name && (
                <p className="mt-1 text-xs font-medium text-destructive">{errors.name}</p>
              )}
            </div>
            <div>
              <label htmlFor="p-email" className="mb-1.5 block text-sm font-semibold">
                Email
              </label>
              <input
                id="p-email"
                type="email"
                className={inputClass}
                value={form.email || ""}
                onChange={(e) => update("email", e.target.value)}
              />
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-destructive">{errors.email}</p>
              )}
            </div>
            <div>
              <label htmlFor="p-phone" className="mb-1.5 block text-sm font-semibold">
                Phone
              </label>
              <input
                id="p-phone"
                className={inputClass}
                value={form.phone || ""}
                onChange={(e) => update("phone", e.target.value)}
              />
              {errors.phone && (
                <p className="mt-1 text-xs font-medium text-destructive">{errors.phone}</p>
              )}
            </div>
            <div>
              <label htmlFor="p-reg" className="mb-1.5 block text-sm font-semibold">
                Medical Registration Number
              </label>
              <input
                id="p-reg"
                className={inputClass}
                value={form.regNo || ""}
                onChange={(e) => update("regNo", e.target.value)}
              />
              {errors.regNo && (
                <p className="mt-1 text-xs font-medium text-destructive">{errors.regNo}</p>
              )}
            </div>
            <div>
              <label htmlFor="p-spec" className="mb-1.5 block text-sm font-semibold">
                Specialization
              </label>
              <Select
                label="Specialization"
                value={form.specialization || ""}
                onChange={(val) => update("specialization", val)}
                options={SPECIALTIES}
              />
              {errors.specialization && (
                <p className="mt-1 text-xs font-medium text-destructive">{errors.specialization}</p>
              )}
            </div>
            <div>
              <label htmlFor="p-city" className="mb-1.5 block text-sm font-semibold">
                City
              </label>
              <input
                id="p-city"
                className={inputClass}
                value={form.city || ""}
                onChange={(e) => update("city", e.target.value)}
              />
              {errors.city && (
                <p className="mt-1 text-xs font-medium text-destructive">{errors.city}</p>
              )}
            </div>
            <div>
              <label htmlFor="p-hosp" className="mb-1.5 block text-sm font-semibold">
                Hospital / Clinic
              </label>
              <input
                id="p-hosp"
                className={inputClass}
                value={form.hospital || ""}
                onChange={(e) => update("hospital", e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="p-qual" className="mb-1.5 block text-sm font-semibold">
                Qualification
              </label>
              <input
                id="p-qual"
                className={inputClass}
                value={form.qualification || ""}
                onChange={(e) => update("qualification", e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="p-avatar" className="mb-1.5 block text-sm font-semibold">
                Profile Image URL
              </label>
              <input
                id="p-avatar"
                type="url"
                className={inputClass}
                value={form.avatar || ""}
                onChange={(e) => update("avatar", e.target.value)}
                placeholder="https://…"
              />
              {errors.avatar && (
                <p className="mt-1 text-xs font-medium text-destructive">{errors.avatar}</p>
              )}
            </div>
            <div className="flex justify-end sm:col-span-2">
              <Button type="submit" icon="check">
                Save Profile Changes
              </Button>
            </div>
          </form>
        </Card>

        <div className="min-w-0 space-y-6">
          <Card title="Learning by Medical Specialty">
            <BarList
              data={specialtyBreakdown}
              empty="Complete a session or lecture to view specialty hours."
            />
          </Card>

          <Card title="Recent Attended Sessions" padded={false}>
            {stats.attended.length ? (
              <ul className="divide-y divide-border">
                {stats.attended.map((a) => (
                  <li key={a.id} className="px-5 py-3">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {look.session[a.sessionId]?.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {fmtDate(look.session[a.sessionId]?.date)} · {a.source}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-5 py-6 text-center text-sm text-muted-foreground">
                No attended sessions yet.
              </p>
            )}
          </Card>

          <Card title="Watched & Accessed History" padded={false}>
            {stats.myWatched.length || stats.myDownloads.length ? (
              <ul className="divide-y divide-border">
                {stats.myWatched.slice(0, 4).map((w) => (
                  <li key={w.id} className="px-5 py-3">
                    <p className="truncate text-sm font-semibold text-foreground">
                      Watched: {recordings.find((v) => v.id === w.recordingId)?.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{fmtDate(w.date)}</p>
                  </li>
                ))}
                {stats.myDownloads.slice(0, 4).map((d) => (
                  <li key={d.id} className="px-5 py-3">
                    <p className="truncate text-sm font-semibold text-foreground">
                      Opened: {materials.find((m) => m.id === d.materialId)?.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{fmtDate(d.date)}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-5 py-6 text-center text-sm text-muted-foreground">
                No recordings or materials accessed yet.
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
