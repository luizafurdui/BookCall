import HeroPage from "../HeroPage";

const nav = [
  { label: "Agents", href: "/" },
  { label: "Buildings", href: "/buildings" },
  { label: "Studio", href: "/blackwhite", active: true },
];

export default function BlackwhiteScene() {
  return (
    <HeroPage
      eyebrow="Freelance · Brand & Identity"
      name="Luiza Furdui"
      headline="Quiet, considered identity systems."
      description="Logo, type, motion, and the rules that hold them together. Brand work for teams who want to look like they mean it."
      details={[
        { label: "Specialty", value: "Brand & Identity" },
        { label: "Deliverables", value: "Logo · Type · Guidelines" },
        { label: "Timezone", value: "GMT+2 · Bucharest" },
        { label: "Starting", value: "From €5k / 3 weeks" },
      ]}
      ctaLabel="Book a call with me"
      ctaHref="https://cal.com"
      riveSrc="/rive/blackwhite.riv"
      riveFit="cover"
      riveAlignment="topCenter"
      accent="bg-white text-black"
      nav={nav}
    />
  );
}
