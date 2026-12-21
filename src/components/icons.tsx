import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { title?: string };

function Frame({ children, title, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

const stroke = {
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconTechnology(props: IconProps) {
  return (
    <Frame {...props}>
      <rect x="5" y="7" width="14" height="10" rx="1.5" {...stroke} />
      <path d="M9 21h18M12 17v4M22 11h5v10h-5" {...stroke} />
      <path d="M8 11h8" {...stroke} />
    </Frame>
  );
}

export function IconDiscovery(props: IconProps) {
  return (
    <Frame {...props}>
      <circle cx="14" cy="14" r="7" {...stroke} />
      <path d="M19.2 19.2 26 26" {...stroke} />
      <path d="M11 14h6M14 11v6" {...stroke} />
    </Frame>
  );
}

export function IconVendors(props: IconProps) {
  return (
    <Frame {...props}>
      <circle cx="8" cy="10" r="3" {...stroke} />
      <circle cx="24" cy="10" r="3" {...stroke} />
      <circle cx="16" cy="23" r="3" {...stroke} />
      <path d="M10.6 12.2 14 20.2M21.4 12.2 18 20.2M11 10h10" {...stroke} />
    </Frame>
  );
}

export function IconAssessments(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M16 5v4M16 23v4M5 16h4M23 16h4" {...stroke} />
      <circle cx="16" cy="16" r="8" {...stroke} />
      <path d="M16 16 20 12" {...stroke} />
    </Frame>
  );
}

export function IconProgram(props: IconProps) {
  return (
    <Frame {...props}>
      <rect x="6" y="6" width="20" height="20" rx="2" {...stroke} />
      <path d="M10 12h12M10 16h8M10 20h10" {...stroke} />
    </Frame>
  );
}

export function IconDesign(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M16 5 27 16 16 27 5 16Z" {...stroke} />
      <circle cx="16" cy="16" r="3.2" {...stroke} />
    </Frame>
  );
}

export function IconGrc(props: IconProps) {
  return (
    <Frame {...props}>
      <circle cx="12" cy="16" r="6.5" {...stroke} />
      <circle cx="20" cy="16" r="6.5" {...stroke} />
    </Frame>
  );
}

export function IconReporting(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M6 24h20" {...stroke} />
      <path d="M9 24V16M15 24V11M21 24V14M27 24V8" {...stroke} />
    </Frame>
  );
}

export function IconTraining(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M5 10c4-2 8-2 11 0 3-2 7-2 11 0v13c-4-2-8-2-11 0-3-2-7-2-11 0V10Z" {...stroke} />
      <path d="M16 10v13" {...stroke} />
    </Frame>
  );
}

export function IconAi(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M16 5 26 11v10L16 27 6 21V11L16 5Z" {...stroke} />
      <circle cx="16" cy="16" r="2.4" {...stroke} />
      <path d="M16 8.5v3M16 20.5v3M9.5 12.5l2.4 1.4M20.1 18.1l2.4 1.4M9.5 19.5l2.4-1.4M20.1 13.9l2.4-1.4" {...stroke} />
    </Frame>
  );
}

export function IconIntegrity(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M16 5 26 9v7c0 6-4.2 9.4-10 11-5.8-1.6-10-5-10-11V9l10-4Z" {...stroke} />
      <path d="M12 16.2 14.8 19 20.5 13" {...stroke} />
    </Frame>
  );
}

export function IconExpertise(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M8 22 16 6l8 16" {...stroke} />
      <path d="M11 16h10" {...stroke} />
      <path d="M7 26h18" {...stroke} />
    </Frame>
  );
}

export function IconInnovation(props: IconProps) {
  return (
    <Frame {...props}>
      <circle cx="16" cy="14" r="6" {...stroke} />
      <path d="M13 22h6M14 25h4M16 4v2M6 14H4M28 14h-2M8.2 7.2 6.8 5.8M23.8 7.2l1.4-1.4" {...stroke} />
    </Frame>
  );
}

export function IconPartnership(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M8 18c0-4 2.4-7 6-7 2 0 3.4 1 4 2.2C18.6 12 20 11 22 11c3.6 0 6 3 6 7" {...stroke} />
      <path d="M6 22h20" {...stroke} />
      <circle cx="12" cy="10" r="2.2" {...stroke} />
      <circle cx="20" cy="10" r="2.2" {...stroke} />
    </Frame>
  );
}

export function IconPractical(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M7 20 14 8h4l7 12" {...stroke} />
      <path d="M11 20h10v5H11z" {...stroke} />
    </Frame>
  );
}

export function IconDeep(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M6 10h20M8 16h16M10 22h12" {...stroke} />
      <circle cx="16" cy="10" r="1.4" fill="currentColor" />
      <circle cx="16" cy="16" r="1.4" fill="currentColor" />
      <circle cx="16" cy="22" r="1.4" fill="currentColor" />
    </Frame>
  );
}

export function IconClient(props: IconProps) {
  return (
    <Frame {...props}>
      <circle cx="16" cy="11" r="4" {...stroke} />
      <path d="M8 25c1.4-4.2 4.2-6.2 8-6.2S22.6 20.8 24 25" {...stroke} />
    </Frame>
  );
}

export function IconEndToEnd(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M6 16h16" {...stroke} />
      <path d="M18 11l6 5-6 5" {...stroke} />
      <path d="M6 10v12" {...stroke} />
    </Frame>
  );
}

export function IconMeasurable(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M6 22a10 10 0 1 1 20 0" {...stroke} />
      <path d="M16 22 21 14" {...stroke} />
      <circle cx="16" cy="22" r="1.5" fill="currentColor" />
    </Frame>
  );
}

export function IconIndustry(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M5 25V13l7-4 7 4v12" {...stroke} />
      <path d="M19 25V15l8-3v13" {...stroke} />
      <path d="M9 17h3M9 21h3" {...stroke} />
    </Frame>
  );
}

export function IconGlobal(props: IconProps) {
  return (
    <Frame {...props}>
      <circle cx="16" cy="16" r="10" {...stroke} />
      <path d="M6 16h20M16 6c3 3.2 4.5 6.6 4.5 10S19 22.8 16 26c-3-3.2-4.5-6.6-4.5-10S13 9.2 16 6Z" {...stroke} />
    </Frame>
  );
}

export function IconAssess(props: IconProps) {
  return (
    <Frame {...props}>
      <rect x="7" y="5" width="18" height="22" rx="2" {...stroke} />
      <path d="M11 12h10M11 16h7M11 20h9" {...stroke} />
    </Frame>
  );
}

export function IconPlan(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M8 8h16v18H8z" {...stroke} />
      <path d="M12 8V6h8v2M12 14h8M12 18h5" {...stroke} />
    </Frame>
  );
}

export function IconImplement(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M7 17 13 23 25 9" {...stroke} />
      <path d="M7 9h8" {...stroke} />
    </Frame>
  );
}

export function IconOptimize(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M8 20c2-6 5-9 8-9s6 3 8 9" {...stroke} />
      <path d="M16 11V7M12 8l-2-2M20 8l2-2" {...stroke} />
      <path d="M7 24h18" {...stroke} />
    </Frame>
  );
}

export function IconFinance(props: IconProps) {
  return (
    <Frame {...props}>
      <rect x="5" y="12" width="22" height="13" rx="1.5" {...stroke} />
      <path d="M5 16h22M11 12V9h10v3" {...stroke} />
    </Frame>
  );
}

export function IconHealth(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M16 26s-9-5.4-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.6-9 12-9 12Z" {...stroke} />
    </Frame>
  );
}

export function IconTech(props: IconProps) {
  return (
    <Frame {...props}>
      <rect x="6" y="8" width="20" height="13" rx="1.5" {...stroke} />
      <path d="M12 25h8M16 21v4" {...stroke} />
    </Frame>
  );
}

export function IconRetail(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M7 12h18l-1.5 13H8.5L7 12Z" {...stroke} />
      <path d="M12 12V9a4 4 0 0 1 8 0v3" {...stroke} />
    </Frame>
  );
}

export function IconEducation(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M4 13 16 7l12 6-12 6L4 13Z" {...stroke} />
      <path d="M9 16.5V22c2.2 1.6 4.6 2.4 7 2.4s4.8-.8 7-2.4v-5.5" {...stroke} />
    </Frame>
  );
}

export function IconGovernment(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M5 13 16 6l11 7H5Z" {...stroke} />
      <path d="M8 13v9M13 13v9M19 13v9M24 13v9M5 25h22" {...stroke} />
    </Frame>
  );
}

export function IconNews(props: IconProps) {
  return (
    <Frame {...props}>
      <rect x="6" y="6" width="20" height="20" rx="2" {...stroke} />
      <path d="M10 12h12M10 16h12M10 20h7" {...stroke} />
    </Frame>
  );
}

export function IconSun(props: IconProps) {
  return (
    <Frame {...props}>
      <circle cx="16" cy="16" r="5" {...stroke} />
      <path d="M16 5v2.5M16 24.5V27M5 16h2.5M24.5 16H27M8.2 8.2l1.8 1.8M22 22l1.8 1.8M8.2 23.8 10 22M22 10l1.8-1.8" {...stroke} />
    </Frame>
  );
}

export function IconMoon(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M20 6.5A9.5 9.5 0 1 0 25.5 20 7.5 7.5 0 0 1 20 6.5Z" {...stroke} />
    </Frame>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M6 10h20M6 16h20M6 22h14" {...stroke} />
    </Frame>
  );
}

export function IconClose(props: IconProps) {
  return (
    <Frame {...props}>
      <path d="M8 8l16 16M24 8 8 24" {...stroke} />
    </Frame>
  );
}

const map = {
  technology: IconTechnology,
  discovery: IconDiscovery,
  vendors: IconVendors,
  assessments: IconAssessments,
  program: IconProgram,
  design: IconDesign,
  grc: IconGrc,
  reporting: IconReporting,
  training: IconTraining,
  ai: IconAi,
  integrity: IconIntegrity,
  expertise: IconExpertise,
  innovation: IconInnovation,
  partnership: IconPartnership,
  practical: IconPractical,
  deep: IconDeep,
  client: IconClient,
  "end-to-end": IconEndToEnd,
  measurable: IconMeasurable,
  industry: IconIndustry,
  global: IconGlobal,
  assess: IconAssess,
  plan: IconPlan,
  implement: IconImplement,
  optimize: IconOptimize,
  finance: IconFinance,
  health: IconHealth,
  tech: IconTech,
  retail: IconRetail,
  education: IconEducation,
  government: IconGovernment,
} as const;

export function ServiceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = map[name as keyof typeof map] ?? IconProgram;
  return <Icon className={className} />;
}
