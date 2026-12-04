"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, ArrowRight } from "lucide-react";
import { hospital } from "@/data/hospital";
import { track } from "@/lib/analytics";
import { validateContact } from "@/lib/contact";
import {nav} from "@/data/navigation";
export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => {
    if (path !== "/") track("research_page");
  }, [path]);
  return (
    <header>
      <Link href="/" className="brand" aria-label="MCA Healthcare home">
        MCA
        <span>
          HEALTHCARE
          <br />
          SIGNAL BRIEFING
        </span>
      </Link>
      <button
        className="menu"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "open" : ""} aria-label="Main navigation">
        {nav.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>
      <CTA small />
    </header>
  );
}
export function CTA({ small = false }: { small?: boolean }) {
  return (
    <Link
      onClick={() => track("primary_cta")}
      className={`button ${small ? "small" : ""}`}
      href="/#contact"
    >
      Request a Signal Survey
      <ArrowUpRight size={18} />
    </Link>
  );
}
export function ContactForm({ configured }: { configured: boolean }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const started = useRef(false);
  return (
    <form
      onFocus={() => {
        if (!started.current) {
          track("form_started");
          started.current = true;
        }
      }}
      onSubmit={async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        if (!validateContact(data)) {
          setStatus(
            "Please enter your name, organization and valid work email.",
          );
          return;
        }
        setBusy(true);
        try {
          const r = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          const result = await r.json();
          if (r.ok && result.ok) {
            setStatus("Your request has been received.");
            track("form_succeeded");
          } else setStatus(result.error || "Delivery could not be confirmed.");
        } catch {
          setStatus("Could not connect. Your request has not been confirmed.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <input type="hidden" name="intent" value="assessment" />
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
          />
        </label>
        <label>
          Hospital / company
          <input
            name="company"
            required
            minLength={2}
            maxLength={180}
            defaultValue={hospital.name}
            autoComplete="organization"
          />
        </label>
      </div>
      <label>
        Work email
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
        />
      </label>
      <label>
        Anything we should know? <span>(optional)</span>
        <textarea name="message" maxLength={2000} rows={3} />
      </label>
      <div className="honeypot" aria-hidden="true">
        <label>
          Leave empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="form-note">
        {configured
          ? "We use these details to respond to your request. Please do not include patient information."
          : "Online requests are not connected yet, so this form cannot send. Please contact your MCA representative directly."}
      </p>
      <button className="button" disabled={!configured || busy}>
        {busy
          ? "Sending…"
          : configured
            ? "Send request"
            : "Online requests not yet available"}
        <ArrowRight size={18} />
      </button>
      <p role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
