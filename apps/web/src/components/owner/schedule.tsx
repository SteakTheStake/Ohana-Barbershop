"use client";

import { DateTime } from "luxon";
import { dayLabel, dayMove, localDate, localInput, localTime, OWNER_ZONE, ownerToday, statusLabel } from "@/lib/owner-client";
import { money } from "@/lib/client-api";
import type { OwnerBlock, OwnerDay, OwnerVisit } from "@/lib/owner-types";
import { StudioIcon } from "./shared";

type Props = {
  date: string; data: OwnerDay; ready: boolean; loading: boolean; busy: boolean; now: number;
  onDate: (date: string) => void; onBlock: () => void; onRefresh: () => void;
  onVisit: (visit: OwnerVisit) => void; onEditBlock: (block: OwnerBlock) => void;
  onShop: () => void;
  onStatus: (visit: OwnerVisit, status: OwnerVisit["status"]) => void;
};

export function focusScheduleVisit(id: number) {
  const button = document.getElementById(`studio-visit-${id}`);
  if (!(button instanceof HTMLButtonElement) || button.disabled) return false;
  button.focus({ preventScroll: true });
  button.scrollIntoView({ block: "center", behavior: "instant" });
  return true;
}

export function Schedule(props: Props) {
  const { data, date } = props;
  const selected = DateTime.fromISO(date, { zone: OWNER_ZONE });
  const weekStart = selected.minus({ days: selected.weekday % 7 });
  const today = ownerToday();
  const live = data.appointments.filter((a) => a.status !== "cancelled").sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  const next = live.find((a) => a.status === "confirmed" && Date.parse(a.endsAt) > props.now);
  const done = live.filter((a) => a.status === "completed").length;
  const cancelled = data.appointments.filter((a) => a.status === "cancelled");
  const timeline = [
    ...live.map((visit) => ({ type: "visit" as const, startsAt: visit.startsAt, visit })),
    ...data.blocks.map((block) => ({ type: "block" as const, startsAt: block.startsAt, block })),
    ...(data.externalEvents ?? []).map((event) => ({ type: "external" as const, startsAt: event.startsAt, event })),
  ].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const nextLabel = date > today ? "First cut" : next && Date.parse(next.startsAt) <= props.now ? "In chair" : "Up next";
  return <div className="studio-schedule-grid">
    <header className="studio-schedule-intro">
      <p className="studio-kicker">{date === today ? "Today's schedule" : "Daily schedule"}</p>
      <h1>{dayLabel(date)}</h1>
      {props.ready && <div className="studio-day-summary"><span>{live.length} {live.length === 1 ? "cut" : "cuts"} scheduled · {done} done</span>
        {next && <button type="button" disabled={props.busy} onClick={() => focusScheduleVisit(next.id)}>{nextLabel} · {localTime(next.startsAt)} <StudioIcon name="arrow" /></button>}
      </div>}
    </header>
    <section className="studio-calendar-strip" aria-label="Choose schedule day">
      <div className="studio-week-tools">
        <label className="studio-date-jump"><StudioIcon name="calendar" /><span>{selected.toFormat("LLLL yyyy")}</span><input aria-label="Schedule date" type="date" value={date} onChange={(e) => { if (e.target.value) props.onDate(e.target.value); }} /></label>
        <button className="studio-week-today" disabled={date === today} onClick={() => props.onDate(today)}>Today</button>
        <button className="studio-icon-button previous" aria-label="Previous week" onClick={() => props.onDate(dayMove(date, -7))}><StudioIcon name="chevron" /></button>
        <button className="studio-icon-button" aria-label="Next week" onClick={() => props.onDate(dayMove(date, 7))}><StudioIcon name="chevron" /></button>
      </div>
      <div className="studio-week-days">{Array.from({ length: 7 }, (_, offset) => {
        const day = weekStart.plus({ days: offset });
        const iso = day.toISODate()!;
        return <button key={iso} type="button" aria-label={dayLabel(iso)} aria-pressed={iso === date} aria-current={iso === today ? "date" : undefined} onClick={() => props.onDate(iso)}>
          <span>{day.toFormat("ccc")}</span><strong>{day.day}</strong>
        </button>;
      })}</div>
    </section>
    <section className="studio-agenda" aria-label="Appointments and blocked time">
      <div className="studio-agenda-heading"><h2>Day agenda</h2><button className="studio-button quiet" onClick={props.onBlock} disabled={props.busy}><StudioIcon name="break" />Block time</button></div>
      {!props.ready ? <p className="studio-muted" role="status">{props.loading ? "Loading this day…" : "This day’s schedule is unavailable."}</p> : <>
      {!data.settings.weeklyHours?.some((h) => !h.closed) ? <div className="studio-notice"><strong>Let&apos;s set up your working hours.</strong><p>You can add customers and block time now. Set your open days before scheduling cuts.</p><button className="studio-text-button" onClick={props.onShop}>Set working hours</button></div> : !data.settings.bookingEnabled && <div className="studio-notice studio-pause-notice"><span><strong>Online booking paused</strong><small>You can still book cuts here.</small></span><button className="studio-text-button" onClick={props.onShop}>Booking settings</button></div>}
      <div className="studio-timeline" aria-busy={props.loading}>
        {data.calendarWarning && <div className="studio-notice" role="alert">{data.calendarWarning}</div>}
        {!timeline.length && <div className="studio-empty"><StudioIcon name="calendar" /><h2>Your day is clear.</h2><p>No appointments or blocked time.</p></div>}
        {timeline.map((item) => item.type === "external" ? (
          <article key={`g${item.event.id}`} className="studio-block-row">
            <span className="studio-time">{localTime(item.event.startsAt)}</span>
            <div className="studio-block-card"><StudioIcon name="calendar" /><span><strong>{item.event.title}</strong><small>Google Calendar / until {localTime(item.event.endsAt)}. Manage in Rosie or Google Calendar.</small></span></div>
          </article>
        ) : item.type === "block" ? (
          <article key={`b${item.block.id}`} className="studio-block-row">
            <span className="studio-time">{localInput(item.block.startsAt) === "00:00" && localInput(item.block.endsAt) === "00:00" ? "All day" : localTime(item.block.startsAt)}</span>
            <button className="studio-block-card" onClick={() => props.onEditBlock(item.block)} disabled={props.busy}><StudioIcon name="break" /><span><strong>{item.block.reason}</strong><small>{localInput(item.block.startsAt) === "00:00" && localInput(item.block.endsAt) === "00:00" ? `All day / through ${dayLabel(dayMove(localDate(item.block.endsAt), -1))}` : `Time blocked until ${localTime(item.block.endsAt)}${localDate(item.block.startsAt) !== localDate(item.block.endsAt) ? ` on ${dayLabel(localDate(item.block.endsAt))}` : ""}`}</small></span><span className="studio-edit-hint">Edit</span></button>
          </article>
        ) : <article key={`v${item.visit.id}`} className={`studio-visit-row ${item.visit.status === "completed" ? "is-done" : ""}`}>
          <span className="studio-time">{localTime(item.visit.startsAt)}</span>
          <div className={`studio-visit-card ${next?.id === item.visit.id ? "is-next" : ""}`}>
            <button id={`studio-visit-${item.visit.id}`} className="studio-visit-main" disabled={props.busy} onClick={() => props.onVisit(item.visit)}>
              <span className="studio-visit-heading"><strong>{item.visit.customer.name}</strong><span className={`studio-badge ${item.visit.status}`}>{next?.id === item.visit.id ? nextLabel : statusLabel[item.visit.status]}</span></span>
              <span className="studio-muted">{item.visit.serviceName} <span aria-hidden="true">/</span> {money(item.visit.priceCents)}</span>
              <span className="studio-small studio-muted">Until {localTime(item.visit.endsAt)}{item.visit.notes ? ` / ${item.visit.notes}` : ""}</span>
              <span className="studio-print-only">Phone: {item.visit.customer.phone}</span>
            </button>
            <div className="studio-visit-actions">
              <a className="studio-button quiet" href={`tel:${item.visit.customer.phone}`}>Call</a>
              {item.visit.status === "confirmed" && <button className="studio-button success" disabled={props.busy} onClick={() => props.onStatus(item.visit, "completed")}><StudioIcon name="check" />Done</button>}
              {item.visit.status === "completed" && <button className="studio-button quiet" disabled={props.busy} onClick={() => props.onStatus(item.visit, "confirmed")}>Undo done</button>}
              {item.visit.status === "no-show" && <button className="studio-button quiet" disabled={props.busy} onClick={() => props.onStatus(item.visit, "confirmed")}>Undo missed</button>}
            </div>
          </div>
        </article>)}
      </div>
      {!!cancelled.length && <details className="studio-cancelled"><summary>{cancelled.length} cancelled {cancelled.length === 1 ? "visit" : "visits"}</summary>{cancelled.map((a) => <div key={a.id}><span>{localTime(a.startsAt)} / {a.customer.name}</span><button className="studio-button quiet" disabled={props.busy} onClick={() => props.onVisit(a)}>View visit</button></div>)}</details>}
      <div className="studio-agenda-footer"><p className="studio-muted studio-small">Pacific time · Updated {localTime(data.updatedAt)}</p>
        <button className="studio-icon-button" aria-label="Refresh" title="Refresh" disabled={props.busy} onClick={props.onRefresh}><StudioIcon name="refresh" /></button>
        <button className="studio-icon-button studio-print-button" aria-label="Print day" title="Print day" disabled={props.busy} onClick={() => window.print()}><StudioIcon name="print" /></button>
      </div>
      </>}
    </section>
  </div>;
}
