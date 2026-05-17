import RiveCanvas from "../RiveCanvas";

const metrics = [
  { label: "Open", value: "12", trend: "+3" },
  { label: "Reply rate", value: "92%", trend: "+4" },
  { label: "Avg reply", value: "4.2h", trend: "−18m" },
];

const activity = [
  {
    id: "KEY-204",
    title: "Acme Plumbing",
    status: "Awaiting reply",
    time: "12m",
    dot: "bg-amber-500 shadow-[0_0_0_3px_rgba(245,158,11,0.16)]",
  },
  {
    id: "KEY-203",
    title: "BlueSky HVAC",
    status: "Quote received",
    time: "1h",
    dot: "bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.16)]",
  },
  {
    id: "KEY-201",
    title: "GreenLawn Care",
    status: "Confirmed · $1,840",
    time: "3h",
    dot: "bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.16)]",
  },
  {
    id: "KEY-198",
    title: "ColdAir Mech",
    status: "Follow-up sent",
    time: "5h",
    dot: "bg-zinc-400 shadow-[0_0_0_3px_rgba(161,161,170,0.18)]",
  },
  {
    id: "KEY-194",
    title: "Vertex Roofing",
    status: "Quote received",
    time: "1d",
    dot: "bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.16)]",
  },
];

const filters = [
  { label: "All", count: 47, active: true },
  { label: "Open", count: 12, active: false },
  { label: "Awaiting", count: 8, active: false },
  { label: "Closed", count: 27, active: false },
];

export default function BuildingsScene() {
  return (
    <div className="flex flex-1 flex-col bg-[#F5F6F7] text-zinc-900 lg:flex-row">
      <aside className="relative flex w-full flex-col gap-6 border-b border-zinc-200/80 bg-white px-6 py-6 text-zinc-900 lg:w-120 lg:min-w-105 lg:border-b-0 lg:border-r lg:px-7 lg:py-8">
        {/* Ambient gradient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(60%_120%_at_50%_0%,rgba(94,106,210,0.08),transparent_70%)]"
        />

        {/* Header */}
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <button className="flex items-center gap-2 rounded-md border border-zinc-200/80 bg-white px-2 py-1 text-sm font-medium text-zinc-900 shadow-[0_1px_0_0_rgba(15,23,42,0.02)] transition-colors hover:bg-zinc-50">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-linear-to-br from-indigo-400 to-violet-500 text-[11px] font-semibold text-white">
                K
              </span>
              Keystone
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="h-3 w-3 text-zinc-400"
                aria-hidden
              >
                <path
                  d="m4 6.5 4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <button
            aria-label="Command menu"
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200/80 bg-white px-2 py-1 text-[11px] text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-700"
          >
            <kbd className="font-sans">⌘</kbd>
            <kbd className="font-sans">K</kbd>
          </button>
        </div>

        {/* Title */}
        <div className="relative flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-2.5 py-0.5 text-[11px] text-zinc-600">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            Agent · running
          </span>
          <h1 className="text-[26px] font-medium leading-[1.1] tracking-tight text-zinc-900">
            Vendor inbox
          </h1>
          <p className="text-[13px] leading-relaxed text-zinc-500">
            Active follow-ups across 23 properties — drafted, sent, and chased
            on your behalf.
          </p>
        </div>

        {/* Metric grid */}
        <div className="relative grid grid-cols-3 gap-1.5">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-lg border border-zinc-200/70 bg-zinc-50/60 p-3"
            >
              <div className="text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-500">
                {m.label}
              </div>
              <div className="mt-1.5 flex items-baseline gap-1.5">
                <span className="text-lg font-medium tracking-tight text-zinc-900">
                  {m.value}
                </span>
                <span className="text-[10px] font-medium text-emerald-600">
                  {m.trend}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Activity feed */}
        <div className="relative flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
              Recent activity
            </span>
            <button className="text-[11px] text-zinc-500 transition-colors hover:text-zinc-900">
              View all
            </button>
          </div>
          <div className="overflow-hidden rounded-lg border border-zinc-200/70 bg-white">
            {activity.map((a, i) => (
              <div
                key={a.id}
                className={`flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-zinc-50 ${
                  i < activity.length - 1
                    ? "border-b border-zinc-200/60"
                    : ""
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${a.dot}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-[13px] font-medium text-zinc-900">
                      {a.title}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">
                      {a.id}
                    </span>
                  </div>
                  <div className="truncate text-[12px] text-zinc-500">
                    {a.status}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-zinc-500">
                  {a.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="relative mt-auto flex items-center gap-1 border-t border-zinc-200/70 pt-4">
          {filters.map((f) => (
            <button
              key={f.label}
              className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] transition-colors ${
                f.active
                  ? "bg-zinc-100 text-zinc-900"
                  : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
              }`}
            >
              {f.label}
              <span
                className={`font-mono text-[10px] ${
                  f.active ? "text-zinc-500" : "text-zinc-400"
                }`}
              >
                {f.count}
              </span>
            </button>
          ))}
        </div>
      </aside>

      <main className="relative flex flex-1 overflow-hidden p-6 lg:p-8">
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200">
          <RiveCanvas
            src="/rive/buildings.riv"
            artboard="MacBook Air - 1"
            stateMachines="State Machine 1"
            autoBind
            alignment="bottomCenter"
            className="block h-full w-full"
          />
        </div>
      </main>
    </div>
  );
}
