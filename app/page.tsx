import RiveCanvas from "./components/RiveCanvas";
import ContactSection from "./components/ContactSection";

const stack = [
  { name: "Figma", src: "/Figma.svg" },
  { name: "Next.js", src: "/nextjs.svg" },
  { name: "Rive", src: "/Rive.svg" },
  { name: "Claude", src: "/claude.svg" },
];

const socials = [
  {
    name: "X / Twitter",
    href: "https://x.com/luizafurdui",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M18.244 2H21.5l-7.5 8.57L23 22h-6.81l-5.34-6.98L4.7 22H1.44l8.02-9.16L1 2h6.95l4.84 6.4L18.24 2Zm-1.19 18h1.83L7.04 4H5.1l11.96 16Z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: "https://t.me/luizafurdui",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M9.78 16.27 9.6 19.9c.27 0 .39-.12.53-.26l1.27-1.21 2.63 1.93c.48.27.83.13.96-.45l1.74-8.14c.16-.74-.27-1.03-.74-.86L4.7 14.5c-.71.28-.7.68-.12.86l2.74.85 6.36-4c.3-.18.57-.08.35.11l-4.25 3.95Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/furdui-luiza/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75ZM10 9.75h3.83v1.54h.05c.53-1 1.84-2.05 3.79-2.05 4.06 0 4.81 2.67 4.81 6.14V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.75Z" />
      </svg>
    ),
  },
  {
    name: "luizafrd.com",
    href: "https://luizafrd.com",
    icon: null,
  },
];

export default function Home() {
  return (
    <>
      <div className="flex min-h-screen flex-col bg-white text-zinc-900 lg:flex-row">
        {/* Left bar */}
      <aside className="flex w-full flex-col justify-between gap-10 border-b border-zinc-200 px-8 py-10 lg:sticky lg:top-0 lg:h-screen lg:w-lg lg:min-w-md lg:border-b-0 lg:border-r lg:px-10 lg:py-12">
        {/* Profile */}
        <div className="flex items-center gap-3 rounded-full border border-zinc-200/80 bg-white/55 p-1 pr-1 shadow-[0_1px_0_0_rgba(255,255,255,0.6)_inset,0_8px_24px_-16px_rgba(15,23,42,0.12)] backdrop-blur-xl">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-zinc-100 ring-1 ring-black/5">
            <img
              src="/media/profile.jpeg"
              alt="Luiza Furdui"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-sm font-semibold tracking-tight text-zinc-900">
              Luiza Furdui
            </span>
            <span className="text-xs text-zinc-500">Motion Designer</span>
          </div>
          <a
            href="#contact"
            className="group relative ml-auto inline-flex h-11 items-center overflow-hidden rounded-full border border-zinc-200/80 bg-white/80 px-4 text-xs font-medium text-zinc-700 backdrop-blur-md transition-colors duration-200 ease-out hover:border-[#bee500] hover:text-zinc-900"
          >
            <span
              aria-hidden
              className="absolute inset-0 bg-[#D0FF00] [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-200 ease-out group-hover:[clip-path:inset(0_0%_0_0)]"
            />
            <span className="relative">Let&apos;s chat</span>
          </a>
        </div>

        {/* Pitch — vertically centered */}
        <div className="flex flex-col items-center gap-5 text-center">
            <h1 className="font-medium leading-[0.98] tracking-[-0.02em] text-zinc-900">
              <span className="block text-[44px]">Design &amp; development</span>
              <span className="block py-0.5 text-[20px] font-normal italic text-zinc-400">
                for
              </span>
              <span className="block text-[44px]">startups.</span>
            </h1>
            <p className="max-w-sm text-[15px] leading-relaxed text-zinc-600">
              Motion designer and frontend developer for AI and tech founders.
              One partner for design, development, and the interactive details
              that bring products to life.
            </p>
            <a
              href="#contact"
              className="group mt-1 inline-flex h-12 w-full max-w-sm items-center justify-between gap-2.5 rounded-full bg-[#D0FF00] py-1 pr-1.5 pl-6 text-sm font-medium text-zinc-900 shadow-[0_1px_0_0_rgba(255,255,255,0.6)_inset,0_8px_24px_-12px_rgba(180,210,0,0.45)] transition-colors hover:bg-[#c2ef00]"
            >
              Let&apos;s chat
              <span className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-zinc-900 text-white">
                <span
                  aria-hidden
                  className="absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-in group-hover:translate-x-full"
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="h-3.5 w-3.5"
                  >
                    <path
                      d="M3.5 8h9m0 0L8.5 4m4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 flex -translate-x-full items-center justify-center transition-transform duration-300 ease-out group-hover:translate-x-0"
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="h-3.5 w-3.5"
                  >
                    <path
                      d="M3.5 8h9m0 0L8.5 4m4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </span>
            </a>
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-zinc-300">
              <span className="h-px w-8 bg-zinc-200" />
              <span>or</span>
              <span className="h-px w-8 bg-zinc-200" />
            </div>
            <a
              href="https://t.me/luizafurdui"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 w-full max-w-sm items-center justify-center gap-2.5 rounded-full border border-zinc-200 bg-white text-sm font-medium text-zinc-900 transition-colors hover:border-[#229ED9] hover:text-[#229ED9]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6 text-[#229ED9] transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
              >
                <path d="M9.78 16.27 9.6 19.9c.27 0 .39-.12.53-.26l1.27-1.21 2.63 1.93c.48.27.83.13.96-.45l1.74-8.14c.16-.74-.27-1.03-.74-.86L4.7 14.5c-.71.28-.7.68-.12.86l2.74.85 6.36-4c.3-.18.57-.08.35.11l-4.25 3.95Z" />
              </svg>
              Message me on Telegram
            </a>
        </div>

        {/* Bottom: project delivery + socials */}
        <div className="flex flex-col gap-7">
          {/* Project delivery */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
              Project delivery
            </span>
            <div className="flex flex-wrap gap-2">
              {stack.map((item) => (
                <div
                  key={item.name}
                  title={item.name}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200/80 bg-[#F1F1F1] shadow-[0_1px_2px_0_rgba(15,23,42,0.04),0_1px_0_0_rgba(255,255,255,0.6)_inset]"
                >
                  <img
                    src={item.src}
                    alt={item.name}
                    width={20}
                    height={20}
                    className="h-5 w-5"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div className="flex flex-col gap-3 border-t border-zinc-100 pt-5">
            <div className="flex flex-wrap items-center gap-1">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center rounded-full px-2.5 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                >
                  {s.name}
                </a>
              ))}
            </div>
            <span className="text-[11px] text-zinc-400">
              © Luiza Furdui · 2026
            </span>
          </div>
        </div>
      </aside>

      {/* Main: project showcase */}
      <main className="flex flex-1 flex-col gap-5 p-6 lg:p-8">
        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <video
            src="/media/buildings.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="block aspect-video w-full rounded-lg object-cover"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <RiveCanvas
            src="/rive/blackwhite.riv"
            artboard="Desktop - 1"
            className="block aspect-video w-full rounded-lg"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <img
            src="/media/haven%20-%20hero.png"
            alt="Haven — hero"
            className="block h-auto w-full rounded-lg"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <img
            src="/media/haven%20-%20s2.png"
            alt="Haven — section 2"
            className="block h-auto w-full rounded-lg"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <img
            src="/media/haven%20-%20s3.png"
            alt="Haven — section 3"
            className="block h-auto w-full rounded-lg"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <video
            src="/media/billing.MP4"
            autoPlay
            loop
            muted
            playsInline
            className="block h-auto w-full rounded-lg"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <img
            src="/media/leaknix1.png?v=2"
            alt="Leaknix"
            className="block h-auto w-full rounded-lg"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <img
            src="/media/leaknix2.png?v=2"
            alt="Leaknix"
            className="block h-auto w-full rounded-lg"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <video
            src="/media/anim4.mov"
            autoPlay
            loop
            muted
            playsInline
            className="block aspect-video w-full rounded-lg object-cover"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <video
            src="/media/pentx.mov"
            autoPlay
            loop
            muted
            playsInline
            className="block h-auto w-full rounded-lg"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <img
            src="/media/dashboard.png"
            alt="Dashboard"
            className="block aspect-video w-full rounded-lg object-cover"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <img
            src="/media/financedashboard.png"
            alt="Finance dashboard"
            className="block aspect-video w-full rounded-lg object-cover"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <img
            src="/media/tasks.png"
            alt="Tasks"
            className="block h-auto w-full rounded-lg"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <img
            src="/media/FAQ.png"
            alt="FAQ"
            className="block h-auto w-full rounded-lg"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <img
            src="/media/grid.png"
            alt="Grid"
            className="block h-auto w-full rounded-lg"
          />
        </figure>

        <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
          <img
            src="/media/landscape.png"
            alt="Landscape"
            className="block h-auto w-full rounded-lg"
          />
        </figure>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <figure className="overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
            <img
              src="/media/bentoLeakNix.png"
              alt="Leaknix bento"
              className="block h-auto w-full rounded-lg"
            />
          </figure>

          <figure className="flex items-center justify-center overflow-hidden rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-sm">
            <img
              src="/media/agentsIllustration.png"
              alt="Agents illustration"
              className="block h-auto w-full rounded-lg"
            />
          </figure>
        </div>
      </main>
      </div>
      <ContactSection />
    </>
  );
}
