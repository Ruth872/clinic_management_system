import { r as reactExports, U as jsxRuntimeExports } from "./worker-entry-Bmj1bpLc.js";
import { u as useAuth, d as db, B as Button, I as Input, t as toast, a as uid } from "./router-CqkJgqeF.js";
import { L as Label } from "./label-LlTsn0K2.js";
import { T as Textarea } from "./textarea-h5LH2UyS.js";
import { S as Select, e as SelectTrigger, f as SelectValue, g as SelectContent, h as SelectItem, D as Dialog, a as DialogTrigger, P as Plus, b as DialogContent, c as DialogHeader, d as DialogTitle, i as DialogFooter, T as Trash2 } from "./select-BsHPlvbr.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-D-JjzOHq.js";
import { C as Card } from "./card-B3Zmr4Ab.js";
import { B as Badge } from "./badge-BQtwoYWA.js";
import { P as Pencil } from "./pencil-8Akh-14g.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const statusVariant = {
  scheduled: "bg-accent/15 text-accent border-accent/30",
  completed: "bg-success/15 text-success border-success/30",
  cancelled: "bg-destructive/10 text-destructive border-destructive/30",
  "no-show": "bg-warning/15 text-warning-foreground border-warning/30"
};
function AppointmentsPage() {
  const {
    user,
    hasRole
  } = useAuth();
  const canEdit = hasRole("admin", "doctor", "receptionist");
  const [list, setList] = reactExports.useState(() => db.appointments.all());
  const patients = db.patients.all();
  const doctors = db.users.all().filter((u) => u.role === "doctor");
  const [filter, setFilter] = reactExports.useState("all");
  const visible = reactExports.useMemo(() => {
    let v = list;
    if (user?.role === "patient") {
      const me = patients.find((p) => p.email?.toLowerCase() === user.email.toLowerCase());
      v = me ? v.filter((a) => a.patientId === me.id) : [];
    } else if (user?.role === "doctor") {
      v = v.filter((a) => a.doctorId === user.id);
    }
    if (filter !== "all") v = v.filter((a) => a.status === filter);
    return v.sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }, [list, filter, user, patients]);
  const [open, setOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState({
    patientId: "",
    doctorId: doctors[0]?.id || "",
    date: "",
    reason: "",
    status: "scheduled",
    notes: ""
  });
  const persist = (n) => {
    db.appointments.save(n);
    setList(n);
  };
  const openNew = () => {
    setEditing(null);
    setForm({
      patientId: patients[0]?.id || "",
      doctorId: doctors[0]?.id || "",
      date: "",
      reason: "",
      status: "scheduled",
      notes: ""
    });
    setOpen(true);
  };
  const openEdit = (a) => {
    setEditing(a);
    setForm({
      ...a,
      notes: a.notes || ""
    });
    setOpen(true);
  };
  const submit = (e) => {
    e.preventDefault();
    if (!form.patientId || !form.doctorId || !form.date || !form.reason) return toast.error("All fields required");
    if (editing) {
      persist(list.map((a) => a.id === editing.id ? {
        ...editing,
        ...form
      } : a));
      toast.success("Appointment updated");
    } else {
      persist([{
        id: uid(),
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        ...form
      }, ...list]);
      toast.success("Appointment scheduled");
    }
    setOpen(false);
  };
  const setStatus = (id, status) => {
    persist(list.map((a) => a.id === id ? {
      ...a,
      status
    } : a));
    toast.success(`Marked ${status}`);
  };
  const remove = (id) => {
    if (!confirm("Delete appointment?")) return;
    persist(list.filter((a) => a.id !== id));
  };
  const pName = (id) => patients.find((p) => p.id === id)?.name || "—";
  const dName = (id) => doctors.find((d) => d.id === id)?.name || "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-accent", children: "Schedule" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-4xl mt-1", children: "Appointments" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filter, onValueChange: (v) => setFilter(v), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-44", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All statuses" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "scheduled", children: "Scheduled" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "completed", children: "Completed" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "cancelled", children: "Cancelled" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "no-show", children: "No-show" })
          ] })
        ] }),
        canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: openNew, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
            " New"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-serif text-2xl", children: editing ? "Edit appointment" : "New appointment" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Patient" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.patientId, onValueChange: (v) => setForm({
                  ...form,
                  patientId: v
                }), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Choose patient" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: patients.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p.id, children: p.name }, p.id)) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Doctor" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.doctorId, onValueChange: (v) => setForm({
                  ...form,
                  doctorId: v
                }), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Choose doctor" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: doctors.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: d.id, children: d.name }, d.id)) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Date & time" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "datetime-local", value: form.date.slice(0, 16), onChange: (e) => setForm({
                  ...form,
                  date: new Date(e.target.value).toISOString()
                }), required: true })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Reason" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: form.reason, onChange: (e) => setForm({
                  ...form,
                  reason: e.target.value
                }), required: true })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Status" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.status, onValueChange: (v) => setForm({
                  ...form,
                  status: v
                }), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "scheduled", children: "Scheduled" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "completed", children: "Completed" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "cancelled", children: "Cancelled" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "no-show", children: "No-show" })
                  ] })
                ] })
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
                /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", children: editing ? "Save" : "Schedule" })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Patient" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "hidden md:table-cell", children: "Doctor" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "When" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "hidden lg:table-cell", children: "Reason" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" }),
        canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: visible.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { colSpan: 6, className: "text-center py-12 text-muted-foreground", children: "No appointments." }) }) : visible.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium", children: pName(a.patientId) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "hidden md:table-cell text-muted-foreground", children: dName(a.doctorId) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", children: new Date(a.date).toLocaleDateString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: new Date(a.date).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "hidden lg:table-cell text-muted-foreground", children: a.reason }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: `capitalize ${statusVariant[a.status]}`, children: a.status }) }),
        canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-right", children: [
          a.status === "scheduled" && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "sm", onClick: () => setStatus(a.id, "completed"), children: "Complete" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", onClick: () => openEdit(a), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", onClick: () => remove(a.id), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4 text-destructive" }) })
        ] })
      ] }, a.id)) })
    ] }) }) })
  ] });
}
export {
  AppointmentsPage as component
};
