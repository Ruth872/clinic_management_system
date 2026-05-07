import { U as jsxRuntimeExports } from "./worker-entry-Bmj1bpLc.js";
import { L as Link, M as MedivaLogo, B as Button } from "./router-CqkJgqeF.js";
import { A as Activity } from "./activity-D_G7Hmil.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function Landing() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background text-foreground overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "absolute inset-x-0 top-0 z-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-5 backdrop-blur-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2 text-primary-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-foreground/10 shadow-[0_10px_30px_-20px_rgba(56,189,248,0.7)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MedivaLogo, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-2xl tracking-tight", children: "GRIT Clinic Management System" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden md:flex items-center gap-8 text-sm text-primary-foreground/80" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "border border-white/15 bg-primary-foreground/95 text-primary shadow-lg shadow-primary/25 hover:bg-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register", children: "Get started" }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden bg-hero-gradient text-primary-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-1/2 top-12 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(74,144,217,0.16),_transparent_55%)] blur-3xl opacity-70 animate-float-slow" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(26,74,156,0.18),_transparent_52%)] blur-3xl opacity-80" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0D2B5E]/95 to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mx-auto max-w-7xl px-6 pt-36 pb-24 md:pt-40 md:pb-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-12 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,0.35fr)] items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1 text-xs uppercase tracking-[0.3em] backdrop-blur-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "h-3.5 w-3.5" }),
            " GRIT Clinic Management System"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "max-w-3xl text-5xl font-serif leading-[0.98] md:text-7xl md:leading-[0.95]", children: "Modern clinic care with a calm, confident experience." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-2xl text-lg text-primary-foreground/80 md:text-xl", children: "GRIT Clinic Management System brings appointments, patient records, and clinical workflows together in one polished workspace, built for medical teams who value speed, clarity, and trust." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "lg", asChild: true, className: "bg-primary-foreground text-primary shadow-lg shadow-primary/20 hover:bg-primary-foreground/95", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register", children: "Create your account" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "lg", asChild: true, className: "border border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", children: "Sign in" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_35px_120px_-50px_rgba(59,130,246,0.5)] backdrop-blur-xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl bg-primary/10 p-5 text-primary-foreground shadow-inner shadow-primary/10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm uppercase tracking-[0.28em] text-primary-foreground/70", children: "Designed for clinical teams" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-3xl font-serif", children: "Built for every role." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm leading-7 text-primary-foreground/80", children: "Doctors, receptionists, administrators and patients each get a streamlined experience with the right data at the right time." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2", children: [{
            label: "Patient intake",
            value: "Fast triage & booking"
          }, {
            label: "Secure records",
            value: "Encrypted health notes"
          }, {
            label: "Smart scheduling",
            value: "Calendar sync & reminders"
          }, {
            label: "Role controls",
            value: "Permissions by user type"
          }].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl border border-white/10 bg-secondary/10 p-4 backdrop-blur transition hover:-translate-y-0.5 hover:border-white/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm uppercase tracking-[0.18em] text-primary-foreground/70", children: item.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-semibold text-primary-foreground", children: item.value })
          ] }, item.label)) })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "roles", className: "bg-secondary/30 border-y border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-24 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-widest text-accent", children: "Access control" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 font-serif text-4xl md:text-5xl", children: "Built around real clinic roles." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-muted-foreground max-w-lg leading-7", children: "Token-style sessions, route guards, and role-based access keep your clinic data secure while making workflows intuitive for every team member." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: [{
        r: "Admin",
        d: "Full system control & user management"
      }, {
        r: "Doctor",
        d: "Patients, appointments, records"
      }, {
        r: "Receptionist",
        d: "Patient intake & scheduling"
      }, {
        r: "Patient",
        d: "Own appointments & records"
      }].map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl border border-white/10 bg-background/80 p-6 shadow-[0_18px_60px_-35px_rgba(56,189,248,0.45)] transition hover:-translate-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-serif text-2xl text-primary", children: x.r }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: x.d })
      ] }, x.r)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "border-t border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " GRIT Clinic Management System"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", className: "transition hover:text-foreground", children: "Sign in" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register", className: "transition hover:text-foreground", children: "Register" })
      ] })
    ] }) })
  ] });
}
export {
  Landing as component
};
