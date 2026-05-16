import ProjectShowcaseSection from "./ProjectShowcaseSection";
import BuildingsScene from "./projects/BuildingsScene";
import BlackwhiteScene from "./projects/BlackwhiteScene";

export default function ProjectsShowcase() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-24">
      <div className="mb-12">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Selected Work
        </p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950">
          Interactive pieces, rendered live.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600">
          A collection of Rive scenes and product surfaces shown directly on the
          page — the same components that ship to their dedicated routes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <ProjectShowcaseSection
          title="Keystone — Vendor follow-up agent"
          description="A full product surface for an AI agent that chases vendor quotes and confirmations on behalf of property management teams."
          label="Product Surface · Rive"
          size="medium"
          height={520}
          scale={1}
          designWidth={1440}
          designHeight={900}
        >
          <BuildingsScene />
        </ProjectShowcaseSection>

        <ProjectShowcaseSection
          title="Studio — Brand & Identity"
          description="A quieter, considered identity system. Logo, type, motion, and the rules that hold them together."
          label="Brand · Rive"
          size="medium"
          height={520}
          scale={1}
          designWidth={1440}
          designHeight={900}
        >
          <BlackwhiteScene />
        </ProjectShowcaseSection>
      </div>
    </section>
  );
}
