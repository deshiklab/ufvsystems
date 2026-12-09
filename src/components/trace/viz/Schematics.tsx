import { cn } from "@/lib/utils";

/* ==========================================================================
   Blueprint diagrams for the `/trace` version
   --------------------------------------------------------------------------
   Drawn for paper: ink line-work on light stock, copper for anything that
   carries meaning, hairline construction lines for everything else. These are
   separate figures from the atlas set rather than recoloured copies — a
   white-line-on-black radar and an ink-on-paper one are different drawings.

   All inline SVG, all with role="img" and a <title>.
   ========================================================================== */

const INK = "#0d1626";
const RULE = "#b6c2d2";
const COPPER = "#c2410c";

/* -------------------------------------------------------------------------- */
/*  Airframe drawing — orthographic three-view with dimension lines            */
/* -------------------------------------------------------------------------- */

export function AirframeDrawing({
  rotors = 4,
  className,
  label = "UFV airframe orthographic plan drawing with motor positions and dimension lines",
}: {
  rotors?: number;
  className?: string;
  label?: string;
}) {
  // Rotors sit on the diagonals (X-frame), which is how a quadcopter is actually
  // laid out and which keeps the vertical band clear for the span dimension.
  const positions = Array.from({ length: rotors }, (_, i) => {
    const angle = (i / rotors) * Math.PI * 2 - Math.PI / 4;
    return { x: 160 + Math.cos(angle) * 96, y: 150 + Math.sin(angle) * 96, i };
  });

  const span = rotors > 4 ? "2.08 M" : "1.24 M";

  return (
    <svg viewBox="0 0 320 300" className={cn("size-full", className)} role="img" aria-label={label}>
      <title>{label}</title>

      <defs>
        <pattern id="traceGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0 H0 V20" fill="none" stroke={RULE} strokeWidth="0.4" />
        </pattern>
      </defs>
      <rect x="8" y="8" width="304" height="244" fill="url(#traceGrid)" opacity="0.55" />
      <rect x="8" y="8" width="304" height="244" fill="none" stroke={RULE} strokeWidth="0.8" />

      {/* Centrelines */}
      <line x1="160" y1="8" x2="160" y2="252" stroke={RULE} strokeWidth="0.5" strokeDasharray="8 3 2 3" />
      <line x1="8" y1="150" x2="312" y2="150" stroke={RULE} strokeWidth="0.5" strokeDasharray="8 3 2 3" />

      {/* Motor-to-hub lines */}
      {positions.map((p) => (
        <line key={`a${p.i}`} x1="160" y1="150" x2={p.x} y2={p.y} stroke={INK} strokeWidth="1.1" />
      ))}

      {/* Rotor discs */}
      {positions.map((p) => (
        <g key={`r${p.i}`}>
          <circle cx={p.x} cy={p.y} r="26" fill="none" stroke={INK} strokeWidth="1" opacity="0.55" />
          <circle cx={p.x} cy={p.y} r="3" fill={COPPER} />
        </g>
      ))}

      {/* Body and payload bay */}
      <rect x="142" y="120" width="36" height="60" rx="9" fill="#fff" stroke={INK} strokeWidth="1.4" />
      <rect x="150" y="132" width="20" height="28" rx="3" fill="none" stroke={INK} strokeWidth="0.8" opacity="0.6" />
      <circle cx="160" cy="150" r="4" fill="none" stroke={COPPER} strokeWidth="1.2" />

      {/* Horizontal span dimension, with witness lines off the rotor centres */}
      <g stroke={RULE} strokeWidth="0.6">
        <line x1={positions[3] ? 160 - 96 : 60} y1="258" x2={positions[3] ? 160 - 96 : 60} y2="230" />
        <line x1={positions[1] ? 160 + 96 : 260} y1="258" x2={positions[1] ? 160 + 96 : 260} y2="230" />
        <line x1={positions[3] ? 160 - 96 : 60} y1="258" x2={positions[1] ? 160 + 96 : 260} y2="258" />
      </g>
      <g fill={RULE}>
        <path d="M64 258 l6 -2.5 v5 z" />
        <path d="M256 258 l-6 -2.5 v5 z" />
      </g>

      {/* Fuselage dimension on the right. A dimension line without a figure is
          an unfinished drawing, so it carries its own value. */}
      <g stroke={RULE} strokeWidth="0.6">
        <line x1="299" y1="120" x2="288" y2="120" />
        <line x1="299" y1="180" x2="288" y2="180" />
        <line x1="294" y1="120" x2="294" y2="180" />
      </g>
      <text
        x="306"
        y="176"
        transform="rotate(-90 306 176)"
        textAnchor="middle"
        fontFamily="var(--font-mono, monospace)"
        fontSize="7.5"
        fill={RULE}
        letterSpacing="0.6"
      >
        1.84 M
      </text>

      <g fontFamily="var(--font-mono, monospace)" fontSize="10" fill={INK} letterSpacing="0.8">
        <text x="160" y="276" textAnchor="middle">{span}</text>
        <text x="160" y="290" textAnchor="middle" fill={RULE} fontSize="8.5">ROTOR SPAN</text>
      </g>
      <g fontFamily="var(--font-mono, monospace)" fontSize="9" fill={RULE} letterSpacing="0.9">
        <text x="14" y="24">PLAN</text>
        <text x="160" y="24" textAnchor="middle">SCALE 1:20</text>
        <text x="306" y="24" textAnchor="end">REV C</text>
      </g>

      {/* Copper leader callout to the payload bay */}
      <g stroke={COPPER} strokeWidth="0.7" fill="none">
        <line x1="168" y1="148" x2="234" y2="120" />
        <circle cx="168" cy="148" r="1.6" fill={COPPER} stroke="none" />
      </g>
      <text
        x="238"
        y="118"
        fontFamily="var(--font-mono, monospace)"
        fontSize="9"
        fill={COPPER}
        letterSpacing="0.8"
      >
        PAYLOAD BAY
      </text>
    </svg>
  );
}

export function RadiusPlan({
  radiusKm,
  className,
  label,
}: {
  radiusKm: number;
  className?: string;
  label?: string;
}) {
  const text = label ?? `Operating radius plan, ${radiusKm} kilometre maximum`;
  return (
    <svg viewBox="0 0 240 240" className={cn("size-full", className)} role="img" aria-label={text}>
      <title>{text}</title>

      {/* Range rings */}
      {[0.33, 0.66, 1].map((r) => (
        <circle
          key={r}
          cx="120"
          cy="120"
          r={100 * r}
          fill="none"
          stroke={RULE}
          strokeWidth="0.8"
          strokeDasharray={r === 1 ? undefined : "3 4"}
        />
      ))}

      {/* Cardinal ticks */}
      {[0, 90, 180, 270].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={120 + Math.cos(rad) * 94}
            y1={120 + Math.sin(rad) * 94}
            x2={120 + Math.cos(rad) * 106}
            y2={120 + Math.sin(rad) * 106}
            stroke={RULE}
            strokeWidth="1"
          />
        );
      })}

      {/* Compass letters */}
      <g fontFamily="var(--font-mono, monospace)" fontSize="11" fill={INK} letterSpacing="1">
        <text x="120" y="16" textAnchor="middle">N</text>
        <text x="120" y="234" textAnchor="middle">S</text>
        <text x="6" y="124">W</text>
        <text x="234" y="124" textAnchor="end">E</text>
      </g>

      {/* Operating sector, copper filled lightly */}
      <path d={`M120 120 L120 20 A100 100 0 0 1 206 70 Z`} fill={COPPER} fillOpacity="0.08" />
      <path d={`M120 120 L120 20 A100 100 0 0 1 206 70`} fill="none" stroke={COPPER} strokeWidth="1.2" />

      {/* Track */}
      <path
        d="M120 120 L120 44 L188 76 L120 120"
        fill="none"
        stroke={INK}
        strokeWidth="1"
        strokeDasharray="4 3"
      />

      {/* Home point */}
      <circle cx="120" cy="120" r="4.5" fill="#fff" stroke={INK} strokeWidth="1.4" />
      <circle cx="120" cy="120" r="1.6" fill={COPPER} />

      <text
        x="120"
        y="228"
        textAnchor="middle"
        fontFamily="var(--font-mono, monospace)"
        fontSize="12"
        fill={INK}
        letterSpacing="1.2"
      >
        R {radiusKm} KM
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Mass distribution bar                                                     */
/* -------------------------------------------------------------------------- */

export function MassDistribution({
  segments,
  totalKg,
  className,
}: {
  segments: { label: string; value: number; tone: "ink" | "copper" | "rule" }[];
  totalKg: number;
  className?: string;
}) {
  const total = segments.reduce((n, s) => n + s.value, 0) || 1;
  const fills = { ink: INK, copper: COPPER, rule: RULE };

  return (
    <div className={cn("w-full", className)}>
      <div
        className="flex h-3 w-full overflow-hidden border border-border-strong bg-white"
        role="img"
        aria-label={`Mass distribution: ${segments.map((s) => `${s.label} ${((s.value / total) * 100).toFixed(0)} percent`).join(", ")}`}
      >
        {segments.map((s) => (
          <div
            key={s.label}
            className="h-full"
            style={{ width: `${(s.value / total) * 100}%`, backgroundColor: fills[s.tone] }}
          />
        ))}
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        {segments.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-1.5">
            <span
              className="size-2 shrink-0 border border-black/10"
              style={{ backgroundColor: fills[s.tone] }}
              aria-hidden="true"
            />
            <span className="font-mono text-[8.5px] tracking-[0.1em] text-muted uppercase">
              {s.label}
            </span>
          </span>
        ))}
        <span className="font-mono text-[9px] text-ink tabular-nums">{totalKg.toFixed(1)} kg</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Dimension schedule — reads like a drawing legend                          */
/* -------------------------------------------------------------------------- */

export function DimensionSchedule({
  rows,
  className,
  caption,
}: {
  rows: { ref: string; label: string; value: string }[];
  className?: string;
  caption: string;
}) {
  return (
    <div className={cn("border border-border bg-surface", className)}>
      <p className="border-b border-border px-3 py-2 font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
        {caption}
      </p>
      <dl className="divide-y divide-border/70">
        {rows.map((row) => (
          <div key={row.ref} className="flex items-baseline gap-3 px-3 py-1.5">
            <dt className="w-9 shrink-0 font-mono text-[8px] text-cobalt-ink">{row.ref}</dt>
            <dt className="flex-1 text-[10.5px] leading-[1.4] text-muted">{row.label}</dt>
            <dd className="font-mono text-[10.5px] text-ink tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Step schematic — circled numbers joined by a construction line            */
/* -------------------------------------------------------------------------- */

export function StepSchematic({
  steps,
  className,
}: {
  steps: { title: string; body: string }[];
  className?: string;
}) {
  return (
    <ol className={cn("relative list-none", className)}>
      <span className="absolute top-3 bottom-3 left-[13px] w-px bg-border-strong" aria-hidden="true" />
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
          <span className="relative z-10 mt-0.5 grid size-[27px] shrink-0 place-items-center rounded-full border border-border-strong bg-surface font-mono text-[9px] text-ink">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="pt-0.5">
            <p className="font-display text-[12.5px] font-medium tracking-[0.01em] text-ink">
              {step.title}
            </p>
            <p className="mt-1 max-w-md text-[11.5px] leading-[1.6] text-muted">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* -------------------------------------------------------------------------- */
/*  Bar schedule — horizontal quantities, ink with copper baseline            */
/* -------------------------------------------------------------------------- */

export function BarSchedule({
  data,
  unit = "",
  className,
}: {
  data: { label: string; value: number }[];
  unit?: string;
  className?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={cn("space-y-2.5", className)}>
      {data.map((d) => (
        <div key={d.label} className="grid grid-cols-[1fr_auto] gap-x-3">
          <span className="font-mono text-[8.5px] tracking-[0.12em] text-muted uppercase">
            {d.label}
          </span>
          <span className="font-mono text-[9.5px] text-ink tabular-nums">
            {d.value}
            {unit}
          </span>
          <div className="col-span-2 mt-1 h-[3px] w-full bg-stone">
            <div
              className="h-full"
              style={{ width: `${(d.value / max) * 100}%`, backgroundColor: COPPER }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Spec table — the version's signature pattern                              */
/* -------------------------------------------------------------------------- */

/**
 * AirframeThumb — a small plan-view elevation for catalogue cards.
 *
 * Deliberately a *different* drawing from `AirframeDrawing`: no dimensions, no
 * frame annotations, no leader callouts. At card size those labels collapse
 * into noise, so this is the airframe alone on its construction grid — the
 * silhouette is what identifies the aircraft in a list.
 */
export function AirframeThumb({
  rotors = 4,
  kind = "rotor",
  className,
  label,
  "aria-hidden": ariaHidden,
}: {
  rotors?: number;
  /** rotor = multi-rotor plan, vtol = fixed-wing plan, module = payload glyph */
  kind?: "rotor" | "vtol" | "module";
  className?: string;
  label?: string;
  /** Set when the drawing repeats a heading that already names the aircraft. */
  "aria-hidden"?: boolean;
}) {
  const positions = Array.from({ length: rotors }, (_, i) => {
    const angle = (i / rotors) * Math.PI * 2 - Math.PI / 4;
    return { x: 140 + Math.cos(angle) * 58, y: 80 + Math.sin(angle) * 46, i };
  });

  return (
    <svg
      viewBox="0 0 280 160"
      className={cn("size-full", className)}
      role="img"
      aria-label={label ?? "Airframe plan view"}
      aria-hidden={ariaHidden}
      preserveAspectRatio="xMidYMid meet"
    >
      <title>{label ?? "Airframe plan view"}</title>
      <defs>
        <pattern id="thumbGrid" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M14 0 H0 V14" fill="none" stroke={RULE} strokeWidth="0.35" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="280" height="160" fill="url(#thumbGrid)" opacity="0.5" />

      {kind === "vtol" && (
        <g>
          {/* Lift booms under the wing, each carrying two lift rotors */}
          {[104, 176].map((bx) => (
            <g key={`boom${bx}`}>
              <rect x={bx - 2.5} y={88} width="5" height="26" rx="2.5" fill="none" stroke={INK} strokeWidth="0.9" />
              {[96, 108].map((ry) => (
                <g key={`lr${bx}-${ry}`}>
                  <circle cx={bx} cy={ry} r="7.5" fill="none" stroke={INK} strokeWidth="0.9" opacity="0.55" />
                  <circle cx={bx} cy={ry} r="1.8" fill={COPPER} />
                </g>
              ))}
            </g>
          ))}

          {/* Wing: tapered, with a visible chord */}
          <path
            d="M14 76 L112 68 L168 68 L266 76 L266 82 L168 78 L112 78 L14 82 Z"
            fill="#fff"
            stroke={INK}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />

          {/* Fuselage */}
          <path
            d="M112 74 C112 66 124 62 140 62 C158 62 176 66 186 72 L188 88 C176 94 158 98 140 98 C124 98 112 92 112 86 Z"
            fill="#fff"
            stroke={INK}
            strokeWidth="1.3"
          />

          {/* V-tail */}
          <path d="M180 70 L214 56 L217 59 L184 74 Z" fill="none" stroke={INK} strokeWidth="1" />
          <path d="M180 90 L214 104 L217 101 L184 86 Z" fill="none" stroke={INK} strokeWidth="1" />

          {/* Pusher propeller */}
          <line x1="216" y1="80" x2="230" y2="80" stroke={RULE} strokeWidth="1.6" />

          {/* Belly sensor */}
          <circle cx="150" cy="80" r="3.4" fill="none" stroke={COPPER} strokeWidth="1.1" />
        </g>
      )}

      {kind === "rotor" && (
        <g>
          {positions.map((p) => (
            <line key={`a${p.i}`} x1="140" y1="80" x2={p.x} y2={p.y} stroke={INK} strokeWidth="1" />
          ))}
          {positions.map((p) => (
            <g key={`r${p.i}`}>
              <circle cx={p.x} cy={p.y} r="16" fill="none" stroke={INK} strokeWidth="0.9" opacity="0.55" />
              <circle cx={p.x} cy={p.y} r="2.2" fill={COPPER} />
            </g>
          ))}
          <rect x="127" y="64" width="26" height="32" rx="6" fill="#fff" stroke={INK} strokeWidth="1.3" />
          <rect x="133" y="72" width="14" height="16" rx="2" fill="none" stroke={INK} strokeWidth="0.7" opacity="0.6" />
          <circle cx="140" cy="80" r="3" fill="none" stroke={COPPER} strokeWidth="1.1" />
        </g>
      )}

      {kind === "module" && (
        <g>
          {/* Payload / ground-station glyph: a sealed housing with lens apertures */}
          <rect x="86" y="54" width="108" height="52" rx="7" fill="#fff" stroke={INK} strokeWidth="1.4" />
          <rect x="100" y="68" width="80" height="24" rx="3" fill="none" stroke={INK} strokeWidth="0.8" opacity="0.55" />
          {[112, 127, 142, 157, 172].map((cx) => (
            <circle key={cx} cx={cx} cy={80} r="5" fill="none" stroke={INK} strokeWidth="0.9" opacity="0.7" />
          ))}
          <circle cx="140" cy="62" r="3.4" fill="none" stroke={COPPER} strokeWidth="1.1" />
          <rect x="118" y="106" width="44" height="7" rx="2" fill="none" stroke={RULE} strokeWidth="0.8" />
          <line x1="140" y1="106" x2="140" y2="112" stroke={RULE} strokeWidth="0.8" />
        </g>
      )}
    </svg>
  );
}

export function SpecSchedule({
  title,
  rows,
  className,
}: {
  title: string;
  rows: { label: string; value: string; note?: string }[];
  className?: string;
}) {
  return (
    <div className={cn("h-full border border-border bg-surface", className)}>
      <h3 className="border-b border-border px-3.5 py-2 font-mono text-[8px] tracking-[0.18em] text-cobalt-ink uppercase">
        {title}
      </h3>
      <dl className="divide-y divide-border/70">
        {rows.map((row) => (
          <div key={row.label} className="flex gap-3 px-3.5 py-[7px]">
            <dt className="w-[40%] shrink-0 text-[10.5px] leading-[1.45] text-muted">
              {row.label}
            </dt>
            <dd className="flex-1">
              <span className="font-mono text-[10.5px] leading-[1.45] text-ink">{row.value}</span>
              {row.note && (
                <span className="mt-0.5 block font-mono text-[8px] text-muted/80">{row.note}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
