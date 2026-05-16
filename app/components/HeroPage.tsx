import Link from "next/link";
import RiveCanvas from "./RiveCanvas";

type Detail = { label: string; value: string };

type RiveFit = "contain" | "cover" | "fill" | "fitWidth" | "fitHeight" | "none" | "scaleDown";
type RiveAlignment =
  | "center"
  | "topCenter"
  | "bottomCenter"
  | "centerLeft"
  | "centerRight"
  | "topLeft"
  | "topRight"
  | "bottomLeft"
  | "bottomRight";

type Props = {
  eyebrow: string;
  name: string;
  headline: string;
  description: string;
  details: Detail[];
  ctaLabel: string;
  ctaHref: string;
  riveSrc: string;
  riveFit?: RiveFit;
  riveAlignment?: RiveAlignment;
  accent: string; // tailwind color class, e.g. "bg-lime-300 text-black"
  nav: { label: string; href: string; active?: boolean }[];
};

export default function HeroPage({
  eyebrow,
  name,
  headline,
  description,
  details,
  ctaLabel,
  ctaHref,
  riveSrc,
  riveFit,
  riveAlignment,
  accent,
  nav,
}: Props) {
  return (
    <div className="flex flex-1 flex-col bg-black text-zinc-100 lg:flex-row">
      {/* Left sidebar */}
      <aside className="flex w-full flex-col justify-between border-b border-white/10 px-8 py-10 lg:w-[440px] lg:min-w-[380px] lg:border-b-0 lg:border-r lg:px-12 lg:py-14">
        <div className="flex flex-col gap-10">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium tracking-tight text-zinc-100">
              {name}
            </span>
            <span className="flex items-center gap-2 text-xs text-zinc-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available
            </span>
          </div>

          <div className="flex flex-col gap-5">
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              {eyebrow}
            </span>
            <h1 className="text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-5xl">
              {headline}
            </h1>
            <p className="max-w-md text-base leading-relaxed text-zinc-400">
              {description}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-8">
            {details.map((d) => (
              <div key={d.label} className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-wider text-zinc-500">
                  {d.label}
                </dt>
                <dd className="text-sm text-zinc-200">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-12 flex flex-col gap-6">
          <a
            href={ctaHref}
            className={`group inline-flex h-12 items-center justify-between rounded-full px-6 text-sm font-medium transition-all hover:opacity-90 ${accent}`}
          >
            {ctaLabel}
            <span className="ml-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/10 transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </a>

          <nav className="flex items-center gap-1 text-xs text-zinc-500">
            {nav.map((item, i) => (
              <span key={item.href} className="flex items-center gap-1">
                <Link
                  href={item.href}
                  className={`rounded-full px-3 py-1.5 transition-colors ${
                    item.active
                      ? "bg-white/10 text-white"
                      : "hover:bg-white/5 hover:text-zinc-200"
                  }`}
                >
                  {item.label}
                </Link>
                {i < nav.length - 1 && (
                  <span className="text-zinc-700">/</span>
                )}
              </span>
            ))}
          </nav>
        </div>
      </aside>

      {/* Right Rive area */}
      <main className="relative flex flex-1 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.06),transparent_70%)]" />
        <RiveCanvas
          src={riveSrc}
          fit={riveFit}
          alignment={riveAlignment}
          className="relative h-full w-full min-h-[420px]"
        />
      </main>
    </div>
  );
}
