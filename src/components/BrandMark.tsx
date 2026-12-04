import { useId } from "react";

export function BrandMark({ className = "h-7 w-7" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradMain = `archex-main-${uid}`;
  const gradArch = `archex-arch-${uid}`;
  const gradTri = `archex-tri-${uid}`;

  return (
    <svg
      viewBox="0 0 100 84"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradMain} x1="10" y1="8" x2="68" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EADCE4" />
        </linearGradient>
        <linearGradient id={gradArch} x1="29" y1="42" x2="90" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FFD3C8" />
          <stop offset="100%" stopColor="#FF5A3D" />
        </linearGradient>
        <linearGradient id={gradTri} x1="59" y1="54" x2="59" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7A59" />
          <stop offset="100%" stopColor="#D93848" />
        </linearGradient>
      </defs>

      {/* Outer left-to-apex chevron */}
      <path
        d="M10 74L50 8L68 37.7H54.5L50 30.2L23.5 74H10Z"
        fill={`url(#${gradMain})`}
      />

      {/* Inner sweeping arch + right leg */}
      <path
        d="M29 74L44.2 48.8C46.8 44.5 50.6 42.5 55.8 42.5H70.9L90 74H76.5L63.5 52.5H54.2C52.1 52.5 50.6 53.4 49.4 55.4L42 74H29Z"
        fill={`url(#${gradArch})`}
      />

      {/* Nested center triangle */}
      <path d="M47 74L59 54.5L71 74H47Z" fill={`url(#${gradTri})`} />
    </svg>
  );
}
