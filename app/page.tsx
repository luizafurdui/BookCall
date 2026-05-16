import RiveCanvas from "./components/RiveCanvas";
import ProjectsShowcase from "./components/ProjectsShowcase";

const services = [
  "Product & web design",
  "Frontend development",
  "Brand identity",
  "AI agent UX",
];

const tools = ["Rive", "Next.js", "Figma", "Paper"];

export default function Home() {
  return (
    <>
      <div className="flex min-h-screen flex-col bg-white text-zinc-900 lg:flex-row">
        {/* Left bar */}
      <aside className="flex w-full flex-col gap-6 border-b border-zinc-200 px-8 py-8 lg:sticky lg:top-0 lg:h-screen lg:w-lg lg:min-w-md lg:border-b-0 lg:border-r lg:px-10 lg:py-8">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold tracking-tight">
            Luiza Furdui
          </span>
          <span className="flex items-center gap-2 text-xs text-zinc-500">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            Freelance · 2026
          </span>
          <h1 className="text-3xl font-medium leading-[1.05] tracking-tight">
            Design & development
            <br />
            for AI-native products.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            I help founders and product teams ship interfaces that feel calm,
            considered, and a little bit alive.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-[#F5F6F7]">
          <RiveCanvas
            src="/rive/agents.riv"
            className="block aspect-2/1 w-full"
          />
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-2">
          <div>
            <div className="mb-2 text-xs uppercase tracking-[0.18em] text-zinc-500">
              Services
            </div>
            <ul className="flex flex-col gap-1 text-sm text-zinc-800">
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-2 text-xs uppercase tracking-[0.18em] text-zinc-500">
              Tools
            </div>
            <ul className="flex flex-col gap-1 text-sm text-zinc-800">
              {tools.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#0800FF]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <a
          href="https://cal.com"
          className="group mt-auto inline-flex h-11 items-center justify-between gap-2 rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition-all hover:bg-zinc-800"
        >
          Book a call with me
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </a>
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
      <ProjectsShowcase />
    </>
  );
}
