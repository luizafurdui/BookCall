"use client";

import { useActionState, useState } from "react";
import {
  sendContactMessage,
  type ContactState,
} from "../actions/contact";

const projectScopes = ["Landing page", "Full website"] as const;
const services = [
  "Design",
  "Design + development",
  "Design + development + motion",
] as const;
type ProjectScope = (typeof projectScopes)[number];
type Service = (typeof services)[number];

const initialState: ContactState = { status: "idle", message: "" };

export default function ContactSection() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [projectScope, setProjectScope] = useState<ProjectScope | null>(null);
  const [service, setService] = useState<Service | null>(null);
  const [email, setEmail] = useState("");

  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState,
  );

  const isSuccess = state.status === "success";
  const buttonStage: "idle" | "pending" | "success" = isSuccess
    ? "success"
    : pending
      ? "pending"
      : "idle";

  return (
    <footer
      id="contact"
      className="scroll-mt-8 border-t border-zinc-200 bg-white px-6 py-20 font-mono sm:px-12 lg:py-28"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <h2 className="text-[28px] font-normal tracking-tight text-zinc-900 sm:text-[32px]">
          Contact
        </h2>

        <form
          action={formAction}
          className="mt-12 flex w-full flex-col items-center gap-6 text-[15px] leading-relaxed text-zinc-400 sm:text-base"
        >
          <p>
            <span>My name is </span>
            <InlineInput
              name="name"
              value={name}
              onChange={setName}
              placeholder="your name"
              ariaLabel="Your name"
              minCh={9}
              disabled={isSuccess}
            />
            <span> from </span>
            <InlineInput
              name="company"
              value={company}
              onChange={setCompany}
              placeholder="company"
              ariaLabel="Company"
              minCh={8}
              disabled={isSuccess}
            />
            <span>.</span>
          </p>

          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3">
            <span>I&apos;m looking for a</span>
            <input
              type="hidden"
              name="projectScope"
              value={projectScope ?? ""}
            />
            <PillGroup
              options={projectScopes}
              value={projectScope}
              onChange={setProjectScope}
              disabled={isSuccess}
            />
          </p>

          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3">
            <span>with</span>
            <input type="hidden" name="service" value={service ?? ""} />
            <PillGroup
              options={services}
              value={service}
              onChange={setService}
              disabled={isSuccess}
            />
          </p>

          <p>
            <span>You can reach me at </span>
            <InlineInput
              name="email"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="you@email.com"
              ariaLabel="Your email"
              minCh={14}
              disabled={isSuccess}
            />
            <span>.</span>
          </p>

          <div className="mt-4 flex flex-col items-center gap-4">
            <button
              type="submit"
              disabled={pending || isSuccess}
              className="group inline-flex h-12 items-center justify-between gap-2.5 rounded-full bg-[#D0FF00] py-1 pr-1.5 pl-6 text-sm font-normal text-zinc-900 shadow-[0_1px_0_0_rgba(255,255,255,0.6)_inset,0_8px_24px_-12px_rgba(180,210,0,0.45)] transition-colors hover:bg-[#c2ef00] disabled:cursor-not-allowed disabled:hover:bg-[#D0FF00]"
            >
              <span className="relative inline-block h-5 overflow-hidden">
                <span aria-hidden className="invisible block whitespace-nowrap">
                  Message sent
                </span>
                <Label active={buttonStage === "idle"}>Send message</Label>
                <Label active={buttonStage === "pending"}>Sending…</Label>
                <Label active={buttonStage === "success"}>Message sent</Label>
              </span>
              <span className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-zinc-900 text-white">
                <IconSwap stage={buttonStage} />
              </span>
            </button>

            <p
              aria-live="polite"
              className={`max-w-md text-[14px] leading-relaxed text-zinc-500 transition-all duration-500 ease-out ${
                isSuccess
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-1 opacity-0"
              }`}
            >
              {state.message}
            </p>

            {state.status === "error" && (
              <p role="alert" className="text-[13px] text-red-500">
                {state.message}
              </p>
            )}
          </div>
        </form>

        <div className="mt-10 flex items-center gap-3 text-[12px] uppercase tracking-[0.18em] text-zinc-300">
          <span className="h-px w-10 bg-zinc-200" />
          <span>or</span>
          <span className="h-px w-10 bg-zinc-200" />
        </div>

        <a
          href="https://t.me/luizafurdui"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 inline-flex h-11 items-center gap-2.5 rounded-full border border-zinc-200 bg-white px-5 text-sm text-zinc-900 transition-colors hover:border-[#229ED9] hover:text-[#229ED9]"
        >
          <TelegramIcon className="h-6 w-6 text-[#229ED9] transition-transform duration-200 ease-out group-hover:-translate-y-0.5" />
          Message me on Telegram
        </a>
      </div>
    </footer>
  );
}

function PillGroup<T extends string>({
  options,
  value,
  onChange,
  disabled,
}: {
  options: readonly T[];
  value: T | null;
  onChange: (v: T | null) => void;
  disabled?: boolean;
}) {
  return (
    <span className="inline-flex flex-wrap items-baseline justify-center gap-1.5 align-baseline">
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => !disabled && onChange(active ? null : opt)}
            disabled={disabled}
            className={`inline-flex items-center rounded-full border px-3 py-0.5 text-[13px] tracking-tight transition-colors duration-150 ease-out disabled:cursor-not-allowed sm:text-sm ${
              active
                ? "border-[#D0FF00] bg-[#D0FF00] text-zinc-900"
                : "border-zinc-200 bg-white text-zinc-900 hover:border-[#bee500] hover:bg-[#f4ffb8]"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </span>
  );
}

function Label({
  active,
  children,
}: {
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      aria-hidden={!active}
      className={`absolute inset-0 flex items-center justify-center whitespace-nowrap transition-all duration-300 ease-out ${
        active
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      {children}
    </span>
  );
}

function IconSwap({ stage }: { stage: "idle" | "pending" | "success" }) {
  return (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
          stage === "success"
            ? "-translate-y-full opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        <Arrow />
      </span>
      <span
        aria-hidden
        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
          stage === "success"
            ? "translate-y-0 opacity-100"
            : "translate-y-full opacity-0"
        }`}
      >
        <Check />
      </span>
    </>
  );
}

function InlineInput({
  name,
  value,
  onChange,
  placeholder,
  ariaLabel,
  type = "text",
  minCh,
  disabled,
}: {
  name: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  ariaLabel: string;
  type?: "text" | "email";
  minCh: number;
  disabled?: boolean;
}) {
  const ch = Math.max(minCh, value.length || placeholder.length);
  return (
    <input
      name={name}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={ariaLabel}
      disabled={disabled}
      style={{ width: `${ch}ch` }}
      className="inline-block min-w-0 border-b border-zinc-300 bg-transparent pb-0.5 text-center align-baseline text-zinc-900 placeholder:text-zinc-300 focus:border-zinc-900 focus:outline-none disabled:cursor-not-allowed"
    />
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
      <path
        d="M3.5 8h9m0 0L8.5 4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
      <path
        d="M3.5 8.5 7 12l5.5-7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M9.78 16.27 9.6 19.9c.27 0 .39-.12.53-.26l1.27-1.21 2.63 1.93c.48.27.83.13.96-.45l1.74-8.14c.16-.74-.27-1.03-.74-.86L4.7 14.5c-.71.28-.7.68-.12.86l2.74.85 6.36-4c.3-.18.57-.08.35.11l-4.25 3.95Z" />
    </svg>
  );
}
