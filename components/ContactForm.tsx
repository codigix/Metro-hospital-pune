"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { DEPARTMENTS } from "@/lib/departments";
import { EmergencyNotice } from "./Cards";

type State = "idle" | "sending" | "done" | "error";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(null);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (!/^[6-9]\d{9}$/.test(String(data.phone).replace(/[\s+-]|^91/g, ""))) {
      setErr("Please enter a valid 10-digit mobile number.");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      setState("done");
      form.reset();
    } catch {
      setState("error");
    }
  }

  if (state === "done")
    return (
      <div className="card grid place-items-center p-10 text-center" role="status">
        <CheckCircle2 className="h-14 w-14 text-blue-600" aria-hidden />
        <h3 className="mt-4 text-2xl">Thank you – we have your request</h3>
        <p className="mt-2 max-w-sm">Our team will contact you to confirm department and timing. For urgent symptoms, please do not wait for a reply.</p>
        <button className="btn btn-ghost mt-6" onClick={() => setState("idle")}>Send another request</button>
      </div>
    );

  const input = "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15";
  return (
    <form onSubmit={onSubmit} className="card space-y-5 p-6 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-bold text-ink">Full name *
          <input name="name" required autoComplete="name" className={input} placeholder="Your name" />
        </label>
        <label className="block text-sm font-bold text-ink">Mobile number *
          <input name="phone" required type="tel" inputMode="tel" autoComplete="tel" className={input} placeholder="10-digit mobile" />
        </label>
        <label className="block text-sm font-bold text-ink">Email (optional)
          <input name="email" type="email" autoComplete="email" className={input} placeholder="you@example.com" />
        </label>
        <label className="block text-sm font-bold text-ink">Department
          <select name="department" className={input} defaultValue="">
            <option value="">Not sure / General enquiry</option>
            {DEPARTMENTS.map((d) => <option key={d.slug} value={d.name}>{d.name}</option>)}
          </select>
        </label>
        <label className="block text-sm font-bold text-ink sm:col-span-2">Preferred consultation date
          <input name="date" type="date" className={input} />
        </label>
        <label className="block text-sm font-bold text-ink sm:col-span-2">Message
          <textarea name="message" rows={4} maxLength={600} className={input} placeholder="Briefly describe your enquiry. Please do not include detailed medical history or reports here." />
        </label>
      </div>
      <EmergencyNotice compact />
      {err && <p role="alert" className="text-sm font-semibold text-red-600">{err}</p>}
      {state === "error" && <p role="alert" className="text-sm font-semibold text-red-600">Something went wrong. Please try again or contact reception directly.</p>}
      <button type="submit" disabled={state === "sending"} className="btn btn-primary w-full disabled:opacity-70 sm:w-auto">
        {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Submit request
      </button>
      <p className="text-xs">This form is for general enquiries and appointment-related requests. Details are used only to respond to your request.</p>
    </form>
  );
}
