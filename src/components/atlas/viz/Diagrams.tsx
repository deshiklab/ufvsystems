import { cn } from "@/lib/utils";

/* ==========================================================================
   Vector diagrams for the Atlas version
   --------------------------------------------------------------------------
   All drawn as inline SVG — no image requests, crisp at any density, and
   colour-driven by the theme tokens so they follow the atlas palette. Each
   figure carries a proper role/title so assistive tech reads a description
   rather than a pile of paths.
   ========================================================================== */

const ACCENT = "var(--color-cobalt)";
const MUTED = "var(--color-muted)";
const LINE = "var(--color-border-strong)";

/* -------------------------------------------------------------------------- */
/*  Airframe plan view — used on the home hero and platform pages             */
/* -------------------------------------------------------------------------- */

export function AirframePlan({
  rotors = 4,
  kind = "rotor",
  compact = false,
  className,
  label = "Airframe plan view showing motor positions and payload bay",
}: {
  rotors?: number;
  /** vtol draws a fixed-wing plan with four lift rotors and a pusher. */
  kind?: "rotor" | "vtol";
  /**
   * Drop the reference rings, crosshair and callouts. At catalogue-card size
   * those read as noise rather than instrumentation, and the micro-type is
   * unreadable — the silhouette has to do all the work.
   */
  compact?: boolean;
  className?: string;
  label?: string;
}) {
  // Motor positions on a ring, starting at twelve o'clock.
  const positions = Array.from({ length: rotors }, (_, i) => {
    const angle = (i / rotors) * Math.PI * 2 - Math.PI / 2;
    return { x: 150 + Math.cos(angle) * 96, y: 150 + Math.sin(angle) * 96, i };
  });

  return (
    <svg
      viewBox="0 0 300 300"
      className={cn("size-full", className)}
      role="img"
      aria-label={label}
    >
      <title>{label}</title>

      {!compact && (
        <>
          {/* Reference rings */}
          <circle cx="150" cy="150" r="128" fill="none" stroke={LINE} strokeWidth="0.75" strokeDasharray="2 6" />
          <circle cx="150" cy="150" r="96" fill="none" stroke={LINE} strokeWidth="0.75" />
          <circle cx="150" cy="150" r="42" fill="none" stroke={LINE} strokeWidth="0.75" />

          {/* Crosshair */}
          <line x1="150" y1="6" x2="150" y2="294" stroke={LINE} strokeWidth="0.5" strokeDasharray="3 5" />
          <line x1="6" y1="150" x2="294" y2="150" stroke={LINE} strokeWidth="0.5" strokeDasharray="3 5" />
        </>
      )}

      {/* Arms */}
      {positions.map((p) => (
        <line
          key={`arm-${p.i}`}
          x1="150"
          y1="150"
          x2={p.x}
          y2={p.y}
          stroke={MUTED}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      ))}

      {/* Rotor discs */}
      {positions.map((p) => (
        <g key={`rotor-${p.i}`}>
          <circle cx={p.x} cy={p.y} r="26" fill={ACCENT} fillOpacity="0.07" stroke={ACCENT} strokeWidth="0.9" />
          <circle cx={p.x} cy={p.y} r="3.5" fill={ACCENT} />
        </g>
      ))}

      {/* Fuselage */}
      <rect x="132" y="122" width="36" height="56" rx="10" fill={ACCENT} fillOpacity="0.12" stroke={ACCENT} strokeWidth="1.2" />
      <rect x="140" y="132" width="20" height="26" rx="4" fill="none" stroke={ACCENT} strokeWidth="0.8" opacity="0.7" />

      {kind === "vtol" && (
        <g>
          {/* Wing */}
          <path
            d="M26 158 L120 142 L180 142 L274 158 L274 166 L180 152 L120 152 L26 166 Z"
            fill={ACCENT}
            fillOpacity="0.12"
            stroke={ACCENT}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Fuselage */}
          <path
            d="M116 150 C116 132 130 124 150 124 C172 124 188 134 196 146 L197 158 C186 168 170 174 150 174 C130 174 116 166 116 156 Z"
            fill={ACCENT}
            fillOpacity="0.16"
            stroke={ACCENT}
            strokeWidth="1.3"
          />
          {/* V-tail */}
          <path d="M188 140 L226 118 L230 123 L194 146 Z" fill="none" stroke={ACCENT} strokeWidth="1.1" />
          <path d="M188 160 L226 182 L230 177 L194 156 Z" fill="none" stroke={ACCENT} strokeWidth="1.1" />
          {/* Pusher */}
          <line x1="228" y1="150" x2="248" y2="150" stroke={MUTED} strokeWidth="2" strokeLinecap="round" />
          {/* Lift rotors on booms */}
          {[
            { x: 108, y: 138 },
            { x: 108, y: 162 },
            { x: 178, y: 138 },
            { x: 178, y: 162 },
          ].map((p) => (
            <g key={`lift-${p.x}-${p.y}`}>
              <circle cx={p.x} cy={p.y} r="15" fill={ACCENT} fillOpacity="0.07" stroke={ACCENT} strokeWidth="0.9" />
              <circle cx={p.x} cy={p.y} r="2.6" fill={ACCENT} />
            </g>
          ))}
          {/* Sensor turret */}
          <circle cx="140" cy="152" r="7" fill="none" stroke={ACCENT} strokeWidth="1" opacity="0.8" />
        </g>
      )}

      {/* Heading marker — meaningless without the crosshair */}
      {!compact && <path d="M150 96 l6 10 h-12 z" fill={ACCENT} />}

      {/* Callouts */}
      {!compact && (
        <g fill={MUTED} fontSize="7" fontFamily="var(--font-mono, monospace)" letterSpacing="1">
          <text x="150" y="292" textAnchor="middle">PLAN · 1:20</text>
          <text x="12" y="20">MTOW</text>
          <text x="288" y="20" textAnchor="end">Ø 2.4 M</text>
        </g>
      )}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Radar / range sweep                                                       */
/* -------------------------------------------------------------------------- */

export function RangeRadar({
  rangeKm,
  className,
  label,
}: {
  rangeKm: number;
  className?: string;
  label?: string;
}) {
  const rings = [0.25, 0.5, 0.75, 1];
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("size-full", className)}
      role="img"
      aria-label={label ?? `Operating radius diagram, ${rangeKm} kilometre maximum`}
    >
      <title>{label ?? `Operating radius, ${rangeKm} km`}</title>
      <defs>
        <radialGradient id="radarFade" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.22" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="100" cy="100" r="88" fill="url(#radarFade)" />
      {rings.map((r) => (
        <circle
          key={r}
          cx="100"
          cy="100"
          r={88 * r}
          fill="none"
          stroke={LINE}
          strokeWidth="0.7"
          strokeDasharray={r === 1 ? undefined : "2 4"}
        />
      ))}
      <line x1="12" y1="100" x2="188" y2="100" stroke={LINE} strokeWidth="0.5" />
      <line x1="100" y1="12" x2="100" y2="188" stroke={LINE} strokeWidth="0.5" />

      {/* Sweep wedge */}
      <path d="M100 100 L100 12 A88 88 0 0 1 162 38 Z" fill={ACCENT} fillOpacity="0.1" />

      {/* Aircraft tracks */}
      {[0, 1, 2].map((i) => {
        const angle = (-40 + i * 34) * (Math.PI / 180);
        const r = 88 * (0.45 + i * 0.22);
        return (
          <circle
            key={i}
            cx={100 + Math.cos(angle) * r}
            cy={100 + Math.sin(angle) * r}
            r="2.4"
            fill={ACCENT}
          />
        );
      })}

      <circle cx="100" cy="100" r="4" fill={ACCENT} />
      <text
        x="100"
        y="196"
        textAnchor="middle"
        fill={MUTED}
        fontSize="8"
        fontFamily="var(--font-mono, monospace)"
        letterSpacing="1.4"
      >
        {rangeKm} KM
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Mass / utilisation bar                                                    */
/* -------------------------------------------------------------------------- */

export function MassEnvelope({
  massG,
  mtowG,
  payloadG,
  className,
}: {
  massG: number;
  mtowG: number;
  payloadG: number;
  className?: string;
}) {
  const pct = Math.min(100, (massG / mtowG) * 100);
  const payloadPct = Math.min(100, (payloadG / mtowG) * 100);
  const over = massG > mtowG;

  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[9px] tracking-[0.16em] text-muted uppercase">All-up mass</span>
        <span
          className={cn(
            "font-mono text-[10px] tabular-nums",
            over ? "text-red-400" : "text-ink",
          )}
        >
          {(massG / 1000).toFixed(1)} / {(mtowG / 1000).toFixed(1)} kg
        </span>
      </div>

      <div
        className="relative mt-2 h-2 w-full overflow-hidden border border-border-strong bg-stone"
        role="img"
        aria-label={`Mass utilisation ${Math.round(pct)} percent of maximum take-off mass`}
      >
        {/* Payload portion */}
        <div
          className="absolute inset-y-0 left-0 bg-cobalt/25"
          style={{ width: `${payloadPct}%` }}
        />
        {/* All-up mass */}
        <div
          className={cn("absolute inset-y-0 left-0", over ? "bg-red-400/70" : "bg-cobalt")}
          style={{ width: `${pct}%` }}
        />
        {/* Ceiling ticks */}
        {[25, 50, 75].map((t) => (
          <span
            key={t}
            className="absolute inset-y-0 w-px bg-paper/60"
            style={{ left: `${t}%` }}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="mt-1.5 flex justify-between font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
        <span>0</span>
        <span>{Math.round(pct)}% of ceiling</span>
        <span>{(mtowG / 1000).toFixed(0)} kg</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Flight-path diagram with animation                                        */
/* -------------------------------------------------------------------------- */

export function FlightPath({
  className,
  label = "Mission profile: vertical take-off, transition to cruise, survey legs and recovery",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 640 220"
      className={cn("w-full", className)}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
    >
      <title>{label}</title>

      {/* Altitude grid */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <line
            x1="40"
            y1={40 + i * 45}
            x2="620"
            y2={40 + i * 45}
            stroke={LINE}
            strokeWidth="0.5"
            strokeDasharray="2 6"
          />
          <text
            x="34"
            y={44 + i * 45}
            textAnchor="end"
            fill={MUTED}
            fontSize="7"
            fontFamily="var(--font-mono, monospace)"
          >
            {(120 - i * 40).toString()}m
          </text>
        </g>
      ))}

      {/* Ground line */}
      <line x1="40" y1="180" x2="620" y2="180" stroke={MUTED} strokeWidth="1" />

      {/* The profile */}
      <path
        d="M70 180 L70 120 L150 92 L300 84 L360 96 L440 88 L540 96 L560 150 L560 180"
        fill="none"
        stroke={ACCENT}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="1400"
        strokeDashoffset="1400"
        data-revealed="false"
        className="path-draw"
        style={{ strokeDashoffset: undefined }}
      />

      {/* Waypoints */}
      {[
        [70, 120],
        [150, 92],
        [300, 84],
        [440, 88],
        [540, 96],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3" fill="var(--color-paper)" stroke={ACCENT} strokeWidth="1.6" />
      ))}

      {/* Phase labels */}
      <g fill={MUTED} fontSize="7" fontFamily="var(--font-mono, monospace)" letterSpacing="1">
        <text x="70" y="196" textAnchor="middle">VTOL</text>
        <text x="150" y="196" textAnchor="middle">TRANS</text>
        <text x="300" y="196" textAnchor="middle">CRUISE</text>
        <text x="440" y="196" textAnchor="middle">SURVEY</text>
        <text x="560" y="196" textAnchor="middle">RECOVER</text>
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Concentric compliance rings                                               */
/* -------------------------------------------------------------------------- */

export function ClearanceRings({
  authorities,
  className,
}: {
  authorities: { code: string; status: string }[];
  className?: string;
}) {
  const rings = authorities.slice(0, 4);
  return (
    <svg
      viewBox="0 0 260 260"
      className={cn("size-full", className)}
      role="img"
      aria-label={`Clearance chain: ${rings.map((r) => r.code).join(", ")}`}
    >
      <title>Clearance chain</title>
      {rings.map((auth, i) => {
        const r = 118 - i * 26;
        return (
          <g key={auth.code}>
            <circle
              cx="130"
              cy="130"
              r={r}
              fill="none"
              stroke={ACCENT}
              strokeOpacity={0.18 + i * 0.16}
              strokeWidth="1.4"
              strokeDasharray={i % 2 ? "4 6" : undefined}
            />
            <text
              x="130"
              y={130 - r - 5}
              textAnchor="middle"
              fill={MUTED}
              fontSize="8"
              fontFamily="var(--font-mono, monospace)"
              letterSpacing="1.6"
            >
              {auth.code}
            </text>
          </g>
        );
      })}
      <circle cx="130" cy="130" r="20" fill={ACCENT} fillOpacity="0.12" stroke={ACCENT} strokeWidth="1" />
      <text
        x="130"
        y="133"
        textAnchor="middle"
        fill={ACCENT}
        fontSize="8"
        fontFamily="var(--font-mono, monospace)"
        letterSpacing="1"
      >
        UFV
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Radial capacity ring (academy / partners)                                 */
/* -------------------------------------------------------------------------- */

export function RadialMeter({
  value,
  max = 100,
  label,
  caption,
  className,
}: {
  value: number;
  max?: number;
  label: string;
  caption?: string;
  className?: string;
}) {
  const pct = Math.min(1, value / max);
  const circumference = 2 * Math.PI * 42;
  const dash = circumference * pct;

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <svg viewBox="0 0 100 100" className="size-24" role="img" aria-label={`${label}: ${value}`}>
        <title>{`${label}: ${value}`}</title>
        <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-border)" strokeWidth="4" />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={ACCENT}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          transform="rotate(-90 50 50)"
        />
        <text
          x="50"
          y="54"
          textAnchor="middle"
          fill="var(--color-ink)"
          fontSize="18"
          fontWeight="600"
          fontFamily="var(--font-display, sans-serif)"
        >
          {value}
        </text>
      </svg>
      <p className="mt-2 text-center font-mono text-[9px] tracking-[0.16em] text-muted uppercase">
        {label}
      </p>
      {caption && <p className="mt-1 text-center text-[10.5px] text-muted/80">{caption}</p>}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Turbine / timeline spine (partners process)                               */
/* -------------------------------------------------------------------------- */

export function ProcessSpine({
  steps,
  className,
}: {
  steps: { title: string; description: string }[];
  className?: string;
}) {
  return (
    <ol className={cn("relative list-none", className)}>
      <span
        className="absolute top-2 bottom-2 left-[11px] w-px bg-border"
        aria-hidden="true"
      />
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex gap-5 pb-7 last:pb-0">
          <span className="relative z-10 mt-1 grid size-[23px] shrink-0 place-items-center rounded-full border border-cobalt/50 bg-paper font-mono text-[9px] text-cobalt-ink">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="font-display text-[13px] font-medium text-ink">{step.title}</p>
            <p className="mt-1 max-w-md text-[12px] leading-[1.6] text-muted">
              {step.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sector bar chart (applications)                                           */
/* -------------------------------------------------------------------------- */

export function SectorBars({
  data,
  className,
}: {
  data: { label: string; value: number; unit?: string }[];
  className?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={cn("space-y-3", className)}>
      {data.map((d) => (
        <div key={d.label}>
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
              {d.label}
            </span>
            <span className="font-mono text-[10px] text-ink tabular-nums">
              {d.value}
              {d.unit ?? ""}
            </span>
          </div>
          <div className="mt-1.5 h-1 w-full bg-stone">
            <div
              className="h-full bg-cobalt/70"
              style={{ width: `${(d.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
