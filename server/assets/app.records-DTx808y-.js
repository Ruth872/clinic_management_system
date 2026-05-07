import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-Bmj1bpLc.js";
import { u as useAuth, d as db, B as Button, I as Input, F as FileText, t as toast, a as uid } from "./router-CqkJgqeF.js";
import { L as Label } from "./label-LlTsn0K2.js";
import { T as Textarea } from "./textarea-h5LH2UyS.js";
import { D as Dialog, a as DialogTrigger, P as Plus, b as DialogContent, c as DialogHeader, d as DialogTitle, S as Select, e as SelectTrigger, f as SelectValue, g as SelectContent, h as SelectItem, i as DialogFooter, T as Trash2 } from "./select-BsHPlvbr.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-B3Zmr4Ab.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function RecordsPage() {
  const {
    user,
    hasRole
  } = useAuth();
  const canEdit = hasRole("admin", "doctor");
  const [list, setList] = reactExports.useState(() => db.records.all());
  const patients = db.patients.all();
  const doctors = db.users.all().filter((u) => u.role === "doctor");
  const visible = reactExports.useMemo(() => {
    let v = list;
    if (user?.role === "patient") {
      const me = patients.find((p) => p.email?.toLowerCase() === user.email.toLowerCase());
      v = me ? v.filter((r) => r.patientId === me.id) : [];
    } else if (user?.role === "doctor") {
      v = v.filter((r) => r.doctorId === user.id);
    }
    return v.sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }, [list, user, patients]);
  const [open, setOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    patientId: "",
    doctorId: user?.role === "doctor" ? user.id : doctors[0]?.id || "",
    date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
    diagnosis: "",
    treatment: "",
    prescription: "",
    notes: ""
  });
  const persist = (n) => {
    db.records.save(n);
    setList(n);
  };
  const openNew = () => {
    setForm({
      patientId: patients[0]?.id || "",
      doctorId: user?.role === "doctor" ? user.id : doctors[0]?.id || "",
      date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
      diagnosis: "",
      treatment: "",
      prescription: "",
      notes: ""
    });
    setOpen(true);
  };
  const submit = (e) => {
    e.preventDefault();
    if (!form.patientId || !form.diagnosis || !form.treatment) return toast.error("Patient, diagnosis and treatment are required");
    persist([{
      id: uid(),
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      ...form,
      date: new Date(form.date).toISOString()
    }, ...list]);
    toast.success("Record added");
    setOpen(false);
  };
  const remove = (id) => {
    if (!confirm("Delete this record?")) return;
    persist(list.filter((r) => r.id !== id));
  };
  const pName = (id) => patients.find((p) => p.id === id)?.name || "—";
  const dName = (id) => doctors.find((d) => d.id === id)?.name || "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-accent", children: "Charts" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-4xl mt-1", children: "Medical Records" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-1", children: [
          visible.length,
          " record",
          visible.length === 1 ? "" : "s"
        ] })
      ] }),
      canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: openNew, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
          " New record"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-serif text-2xl", children: "New medical record" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Patient" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.patientId, onValueChange: (v) => setForm({
                  ...form,
                  patientId: v
                }), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Patient" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: patients.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p.id, children: p.name }, p.id)) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "date", value: form.date, onChange: (e) => setForm({
                  ...form,
                  date: e.target.value
                }), required: true })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Diagnosis *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: form.diagnosis, onChange: (e) => setForm({
                ...form,
                diagnosis: e.target.value
              }), required: true })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Treatment *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { value: form.treatment, onChange: (e) => setForm({
                ...form,
                treatment: e.target.value
              }), required: true })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Prescription" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: form.prescription, onChange: (e) => setForm({
                ...form,
                prescription: e.target.value
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Notes" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { value: form.notes, onChange: (e) => setForm({
                ...form,
                notes: e.target.value
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "ghost", onClick: () => setOpen(false), children: "Cancel" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", children: "Save record" })
            ] })
          ] })
        ] })
      ] })
    ] }),
    visible.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-12 text-center text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-10 w-10 mx-auto mb-3 opacity-50" }),
      "No medical records yet."
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 md:grid-cols-2", children: visible.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "hover:shadow-[var(--shadow-card)] transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "flex flex-row items-start justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-serif text-2xl", children: r.diagnosis }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
            pName(r.patientId),
            " · ",
            dName(r.doctorId)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: new Date(r.date).toLocaleDateString() }),
          canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", className: "mt-1", onClick: () => remove(r.id), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4 text-destructive" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: "Treatment" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: r.treatment })
        ] }),
        r.prescription && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: "Prescription" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: r.prescription })
        ] }),
        r.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: "Notes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: r.notes })
        ] })
      ] })
    ] }, r.id)) })
  ] });
}
export {
  RecordsPage as component
};
