import { useMemo } from "react";

import { useApp } from "../context/AppContext.jsx";

export function useLookups() {
  const { doctors, sessions } = useApp();
  return useMemo(
    () => ({
      doctor: Object.fromEntries(doctors.map((d) => [d.id, d])),
      session: Object.fromEntries(sessions.map((s) => [s.id, s])),
    }),
    [doctors, sessions],
  );
}
