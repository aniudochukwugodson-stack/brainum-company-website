import { DeployTerminal } from "./DeployTerminal";

/** 01 — system architecture schematic */
export function ArchitectureArt() {
  const nodes = [
    { x: 20, y: 35, w: 100, h: 30, label: "web.client", tx: 32, ty: 54 },
    { x: 200, y: 35, w: 100, h: 30, label: "mobile.app", tx: 211, ty: 54 },
    { x: 110, y: 110, w: 100, h: 34, label: "api.gateway", tx: 128, ty: 131 },
    { x: 20, y: 205, w: 100, h: 30, label: "postgres", tx: 40, ty: 224 },
    { x: 200, y: 205, w: 100, h: 30, label: "queue.jobs", tx: 214, ty: 224 },
  ];
  const wires = [
    { d: "M70 60 V 120 H 160", hot: false },
    { d: "M250 60 V 120 H 160", hot: true },
    { d: "M160 145 V 190", hot: false },
    { d: "M160 190 H 70 V 205", hot: true },
    { d: "M160 190 H 250 V 205", hot: false },
  ];
  return (
    <div
      aria-hidden="true"
      className="relative h-full min-h-60 overflow-hidden rounded-inner bg-bp [background-image:linear-gradient(rgb(140_170_255/.12)_1px,transparent_1px),linear-gradient(90deg,rgb(140_170_255/.12)_1px,transparent_1px)] [background-size:24px_24px]"
    >
      <svg viewBox="0 0 320 260" className="absolute inset-0 size-full">
        {wires.map((w) => (
          <path
            key={w.d}
            d={w.d}
            className={`animate-flow fill-none [stroke-width:1] [stroke-dasharray:3_4] ${w.hot ? "stroke-signal" : "stroke-[rgb(190_208_255/.55)]"}`}
          />
        ))}
        {nodes.map((n) => (
          <g key={n.label}>
            <rect
              x={n.x}
              y={n.y}
              width={n.w}
              height={n.h}
              rx="6"
              className="fill-[rgb(30_75_255/.18)] stroke-[rgb(190_208_255/.8)]"
            />
            <text x={n.tx} y={n.ty} className="fill-[#dce6ff] font-mono text-[10px]">
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function Phone({ dark }: { dark?: boolean }) {
  const block = dark ? "bg-ink-3" : "bg-paper";
  return (
    <div
      className={`aspect-[9/19] w-[46%] max-w-[150px] rounded-[22px] bg-ink p-1.5 shadow-soft ${dark ? "-translate-y-[18px] -rotate-4 opacity-90" : ""}`}
    >
      <div
        className={`flex h-full flex-col gap-[7px] overflow-hidden rounded-[17px] px-2.5 py-3.5 ${dark ? "bg-ink-2" : "bg-white"}`}
      >
        <i className={`block h-2.5 w-3/5 rounded-md ${dark ? "bg-white" : "bg-ink"}`} />
        <i
          className={`block h-[46px] rounded-md ${dark ? "bg-linear-135 from-signal to-[#7bd389]" : "bg-linear-135 from-brand to-[#6c8bff]"}`}
        />
        {Array.from({ length: dark ? 2 : 3 }, (_, i) => (
          <i key={i} className={`block h-[22px] rounded-md ${block}`} />
        ))}
      </div>
    </div>
  );
}

/** 02 — two phones */
export function PhoneArt() {
  return (
    <div aria-hidden="true" className="flex items-end justify-center gap-3">
      <Phone dark />
      <Phone />
    </div>
  );
}

/** 03 — design tokens */
export function DesignArt() {
  const swatches = [
    { name: "ink", cls: "bg-ink" },
    { name: "blue", cls: "bg-brand" },
    { name: "bp", cls: "bg-bp" },
    { name: "signal", cls: "bg-signal", dark: true },
  ];
  return (
    <div aria-hidden="true" className="grid grid-cols-4 gap-2">
      {swatches.map((s) => (
        <div key={s.name} className={`relative aspect-square rounded-[10px] ${s.cls}`}>
          <span
            className={`absolute bottom-[5px] left-1.5 font-mono text-[9px] ${s.dark ? "text-ink" : "text-white/80"}`}
          >
            {s.name}
          </span>
        </div>
      ))}
      <div className="col-span-4 mt-1 flex items-baseline justify-between rounded-[10px] border border-line px-3.5 py-2.5">
        <b className="text-[34px] font-semibold tracking-[-0.04em]">Aa</b>
        <small className="font-mono text-[10.5px] text-muted">Geist · 600 · −3.5%</small>
      </div>
    </div>
  );
}

/** 04 — deploy log */
export function CloudArt() {
  return <DeployTerminal />;
}
