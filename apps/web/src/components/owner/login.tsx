"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { FormError, StudioIcon } from "./shared";

export function OwnerLogin({ onSignedIn, message }: { onSignedIn: () => void; message: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function login(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const response = await fetch("/api/users/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email.trim(), password }) });
      if (!response.ok) throw new Error(response.status === 429 || response.status === 403 ? "Too many sign-in attempts. Wait a little before trying again." : "That email and password didn't match. Please try again.");
      setPassword(""); onSignedIn();
    } catch (error) { setError((error as Error).message); }
    finally { setBusy(false); }
  }
  return <main className="studio-login lit-slate">
    <form className="studio-login-card studio-stack" onSubmit={login}>
      <span className="studio-brand"><Image src="/art/ohana-mark.webp" width={48} height={48} alt="" /><span>Ohana <small>Owner Studio</small></span></span>
      <div><h1>Owner sign in</h1><p className="studio-muted">Open your schedule and book appointments.</p></div>
      {message && <p role="status" className="studio-muted">{message}</p>}
      <label className="studio-label">Email<input type="email" className="studio-input" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
      <label className="studio-label">Password<input type="password" className="studio-input" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
      <FormError message={error} />
      <button type="submit" className="studio-button primary" disabled={busy}>{busy ? "Signing you in..." : "Open my shop"}<StudioIcon name="arrow" /></button>
      <p className="studio-muted studio-small">This is your private owner workspace. Customers use <a href="/account">My Ohana</a> to manage their visits.</p>
    </form>
  </main>;
}
