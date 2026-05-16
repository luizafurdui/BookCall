import RiveCanvas from "../RiveCanvas";

const productNav = [
  { label: "Product", href: "#" },
  { label: "Agents", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Customers", href: "#" },
];

const proofPoints = [
  "Chases vendor quotes and confirmations 24/7",
  "Drafts follow-ups in your tone, with your data",
  "Closes the loop in your PMS — no copy-paste",
];

export default function BuildingsScene() {
  return (
    <div className="flex flex-1 flex-col bg-[#F5F6F7] text-zinc-900 lg:flex-row">
      <aside className="flex w-full flex-col justify-between border-b border-black/5 px-8 py-8 lg:w-120 lg:min-w-105 lg:border-b-0 lg:border-r lg:px-12 lg:py-10">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0800FF] text-sm font-semibold text-white">
              ◣
            </span>
            <span className="text-sm font-semibold tracking-tight text-zinc-900">
              Keystone
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-zinc-500 md:flex">
            {productNav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-zinc-900"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="my-12 flex flex-col gap-7 lg:my-0">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-black/5 bg-white px-3 py-1 text-xs text-zinc-600">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0800FF]" />
            New · Vendor follow-up agent
          </span>

          <h1 className="text-4xl font-medium leading-[1.05] tracking-tight text-zinc-900 sm:text-5xl">
            Delegate vendor
            <br />
            follow ups to AI.
          </h1>

          <p className="max-w-md text-base leading-relaxed text-zinc-600">
            AI agents that give property management teams superpowers. quotes,
            work orders, and approvals never stall in a thread again.
          </p>

          <ul className="flex flex-col gap-3 pt-2">
            {proofPoints.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 text-sm text-zinc-700"
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0800FF]/15 text-[10px] text-[#0800FF]">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center">
            <a
              href="#book-a-demo"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0800FF] px-6 text-sm font-medium text-white transition-all hover:bg-[#2a20ff]"
            >
              Book a demo
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <a
              href="#how-it-works"
              className="inline-flex h-11 items-center justify-center px-2 text-sm text-zinc-600 transition-colors hover:text-zinc-900"
            >
              See how it works →
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-black/5 pt-6">
          <span className="text-xs uppercase tracking-[0.18em] text-zinc-500">
            Trusted by property teams managing
          </span>
          <div className="flex items-baseline gap-6">
            <div>
              <div className="text-2xl font-medium text-zinc-900">12k+</div>
              <div className="text-xs text-zinc-500">units</div>
            </div>
            <div>
              <div className="text-2xl font-medium text-zinc-900">3,200</div>
              <div className="text-xs text-zinc-500">vendors</div>
            </div>
            <div>
              <div className="text-2xl font-medium text-zinc-900">92%</div>
              <div className="text-xs text-zinc-500">reply rate</div>
            </div>
          </div>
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
