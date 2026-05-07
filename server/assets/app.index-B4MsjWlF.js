import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-Bmj1bpLc.js";
import { u as useAuth, d as db, B as Button, L as Link, C as CalendarClock, U as Users, F as FileText } from "./router-CqkJgqeF.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-B3Zmr4Ab.js";
import { B as Badge } from "./badge-BQtwoYWA.js";
import { A as Activity } from "./activity-D_G7Hmil.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function Stat({
  icon: Icon,
  label,
  value,
  hint
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 font-serif text-4xl", children: value }),
    hint && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: hint })
  ] }) });
}
function Dashboard() {
  const {
    user
  } = useAuth();
  const data = reactExports.useMemo(() => {
    const patients = db.patients.all();
    const appts = db.appointments.all();
    const recs = db.records.all();
    const users = db.users.all();
    const today = (/* @__PURE__ */ new Date()).toDateString();
    const todays = appts.filter((a) => new Date(a.date).toDateString() === today);
    const upcoming = appts.filter((a) => new Date(a.date) > /* @__PURE__ */ new Date() && a.status === "scheduled").sort((a, b) => +new Date(a.date) - +new Date(b.date)).slice(0, 5);
    return {
      patients,
      appts,
      recs,
      users,
      todays,
      upcoming
    };
  }, []);
  const patientName = (id) => data.patients.find((p) => p.id === id)?.name || "—";
  const doctorName = (id) => data.users.find((u) => u.id === id)?.name || "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-accent", children: "Welcome back" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-serif text-4xl mt-1", children: [
          "Hello, ",
          user?.name.split(" ")[0],
          "."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-1 capitalize", children: [
          "Signed in as ",
          user?.role
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/appointments", children: "New appointment" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: CalendarClock, label: "Today", value: data.todays.length, hint: "appointments scheduled" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Users, label: "Patients", value: data.patients.length, hint: "total registered" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: FileText, label: "Records", value: data.recs.length, hint: "medical entries" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Activity, label: "Active staff", value: data.users.filter((u) => u.role !== "patient").length, hint: "users with access" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "flex flex-row items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-serif text-2xl", children: "Upcoming appointments" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "sm", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/appointments", children: "View all" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: data.upcoming.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground py-8 text-center", children: "No upcoming appointments." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y", children: data.upcoming.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "py-3 flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium truncate", children: patientName(a.patientId) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
              a.reason,
              " · ",
              doctorName(a.doctorId)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: new Date(a.date).toLocaleDateString() }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: new Date(a.date).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit"
            }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "capitalize", children: a.status })
        ] }, a.id)) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-serif text-2xl", children: "Recent records" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: data.recs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground py-8 text-center", children: "No records yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-4", children: data.recs.slice(0, 5).map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: r.diagnosis }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            patientName(r.patientId),
            " · ",
            new Date(r.date).toLocaleDateString()
          ] })
        ] }, r.id)) }) })
      ] })
    ] })
  ] });
}
export {
  Dashboard as component
};
