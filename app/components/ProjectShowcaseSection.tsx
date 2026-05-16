import type { ReactNode } from "react";

type Size = "large" | "medium" | "small";

type ProjectShowcaseSectionProps = {
  title: string;
  description: string;
  label?: string;
  size?: Size;
  height?: number;
  scale?: number;
  designWidth?: number;
  designHeight?: number;
  children: ReactNode;
};

const sizeClass: Record<Size, string> = {
  large: "lg:col-span-12",
  medium: "lg:col-span-6",
  small: "lg:col-span-4",
};

export default function ProjectShowcaseSection({
  title,
  description,
  label,
  size = "large",
  height = 600,
  scale = 1,
  designWidth = 1440,
  designHeight = 900,
  children,
}: ProjectShowcaseSectionProps) {
  return (
    <article
      className={`@container flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm ${sizeClass[size]}`}
    >
      <header className="flex flex-col gap-2 px-6 pt-6 pb-5">
        {label ? (
          <span className="text-xs uppercase tracking-[0.18em] text-zinc-500">
            {label}
          </span>
        ) : null}
        <h3 className="text-xl font-medium tracking-tight text-zinc-900">
          {title}
        </h3>
        <p className="max-w-xl text-sm leading-relaxed text-zinc-600">
          {description}
        </p>
      </header>

      <div
        className="relative overflow-hidden border-t border-zinc-200 bg-[#F5F6F7]"
        style={{ height }}
      >
        <div
          className="absolute left-0 top-0 flex origin-top-left"
          style={{
            width: `${designWidth}px`,
            height: `${designHeight}px`,
            transform: `scale(calc(${scale} * 100cqw / ${designWidth}))`,
          }}
        >
          {children}
        </div>
      </div>
    </article>
  );
}
