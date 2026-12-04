import {
  siClaude,
  siCloudflare,
  siDocker,
  siFastapi,
  siFigma,
  siGithub,
  siMongodb,
  siNeon,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siSpringboot,
  siSupabase,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
} from "simple-icons";

interface TechItem {
  name: string;
  path: string;
  hex: string;
  viewBox?: string;
}

const OPENAI_PATH =
  "M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z";

const AWS_PATH =
  "M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zM3.459 11.4c.264 0 .535-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.639c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.515 5.453a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.064.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.055.2l-1.924 6.195c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.263-.151.32-.064.055-.176.08-.32.08zm10.275.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.822-.415.311-.096.64-.136.982-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.335.144.112.064.192.128.232.192.04.064.064.144.064.247v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.533-.303c-.455 0-.814.071-1.061.223-.248.152-.376.383-.376.702 0 .224.08.416.24.567.16.152.455.304.878.44l1.134.359c.574.183.99.439 1.245.766.255.327.375.702.375 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.735.167-1.142.167zm1.589 3.743c-2.618 1.932-6.418 2.961-9.687 2.961-4.582 0-8.71-1.692-11.825-4.51-.248-.224-.024-.527.272-.352 3.368 1.956 7.535 3.137 11.833 3.137 2.905 0 6.098-.6 9.035-1.844.447-.192.815.295.372.608zm1.093-1.245c-.335-.431-2.211-.2-3.057-.104-.256.032-.296-.191-.064-.359 1.493-1.053 3.944-.75 4.23-.399.288.359-.08 2.818-1.484 3.991-.216.183-.423.088-.327-.152.31-.774 1.013-2.546.702-2.977z";

const ROW_ONE: TechItem[] = [
  { name: "Figma", path: siFigma.path, hex: `#${siFigma.hex}` },
  { name: "React", path: siReact.path, hex: `#${siReact.hex}` },
  { name: "Next.js", path: siNextdotjs.path, hex: `#${siNextdotjs.hex}` },
  { name: "TypeScript", path: siTypescript.path, hex: `#${siTypescript.hex}` },
  { name: "Tailwind CSS", path: siTailwindcss.path, hex: `#${siTailwindcss.hex}` },
  { name: "Three.js", path: siThreedotjs.path, hex: `#${siThreedotjs.hex}` },
  { name: "Node.js", path: siNodedotjs.path, hex: `#${siNodedotjs.hex}` },
  { name: "Python", path: siPython.path, hex: `#${siPython.hex}` },
  { name: "FastAPI", path: siFastapi.path, hex: `#${siFastapi.hex}` },
  { name: "Java", path: siOpenjdk.path, hex: `#${siOpenjdk.hex}` },
  { name: "Spring Boot", path: siSpringboot.path, hex: `#${siSpringboot.hex}` },
  { name: "NestJS", path: siNestjs.path, hex: `#${siNestjs.hex}` },
];

const ROW_TWO: TechItem[] = [
  { name: "PostgreSQL", path: siPostgresql.path, hex: `#${siPostgresql.hex}` },
  { name: "Neon", path: siNeon.path, hex: `#${siNeon.hex}` },
  { name: "Supabase", path: siSupabase.path, hex: `#${siSupabase.hex}` },
  { name: "MongoDB", path: siMongodb.path, hex: `#${siMongodb.hex}` },
  { name: "OpenAI", path: OPENAI_PATH, hex: "#10A37F" },
  { name: "Claude", path: siClaude.path, hex: `#${siClaude.hex}` },
  { name: "GitHub", path: siGithub.path, hex: `#${siGithub.hex}` },
  { name: "Docker", path: siDocker.path, hex: `#${siDocker.hex}` },
  { name: "AWS", path: AWS_PATH, hex: "#FF9900" },
  { name: "Cloudflare", path: siCloudflare.path, hex: `#${siCloudflare.hex}` },
  { name: "Vercel", path: siVercel.path, hex: `#${siVercel.hex}` },
  { name: "Redis", path: siRedis.path, hex: `#${siRedis.hex}` },
];

function MarqueeRow({
  items,
  direction,
  label,
}: {
  items: TechItem[];
  direction: "left" | "right";
  label: string;
}) {
  const animClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div
      aria-label={label}
      className="group relative flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <div
        className={`flex w-max shrink-0 items-center ${animClass} group-hover:[animation-play-state:paused]`}
      >
        {[0, 1].map((dupIdx) => (
          <ul
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            className="flex shrink-0 items-center gap-10 pr-10 sm:gap-16 sm:pr-16"
          >
            {items.map((tech) => (
              <li
                key={`${dupIdx}-${tech.name}`}
                className="flex shrink-0 items-center gap-2.5 sm:gap-3"
              >
                <svg
                  role="img"
                  viewBox={tech.viewBox ?? "0 0 24 24"}
                  aria-hidden="true"
                  style={{ fill: tech.hex }}
                  className="h-5 w-5 shrink-0 sm:h-6 sm:w-6"
                >
                  <path d={tech.path} />
                </svg>
                <span className="whitespace-nowrap text-[15px] font-medium text-midnight-teal sm:text-[16px]">
                  {tech.name}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function TechStackMarquee() {
  return (
    <section
      aria-label="Technology stack"
      className="w-full bg-white py-8 text-midnight-teal sm:py-10"
    >
      <div className="space-y-6 sm:space-y-8">
        <MarqueeRow
          items={ROW_ONE}
          direction="left"
          label="Design and engineering technologies"
        />
        <MarqueeRow
          items={ROW_TWO}
          direction="right"
          label="Data, AI, and deployment technologies"
        />
      </div>
    </section>
  );
}
