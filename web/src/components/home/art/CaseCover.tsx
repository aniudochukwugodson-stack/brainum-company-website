import type { CaseStudy } from "@/content/work";
import { cn } from "@/lib/cn";

const shot =
  "absolute rounded-xl shadow-[0_30px_60px_-20px_rgb(0_0_0/.45)] transition-transform duration-800 ease-out-expo group-hover:-translate-y-2";

function Browser({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn(shot, "overflow-hidden bg-white text-[10px] text-ink", className)}>
      <div className="flex h-[26px] items-center gap-[5px] border-b border-[#eef0f4] px-2.5">
        {[0, 1, 2].map((i) => (
          <i key={i} className="size-[7px] rounded-full bg-line" />
        ))}
      </div>
      <div className="grid gap-2.5 p-3.5">{children}</div>
    </div>
  );
}

function Kpis({ items }: { items: [string, string][] }) {
  return (
    <div className="flex gap-2.5">
      {items.map(([label, value]) => (
        <div key={label} className="flex-1 rounded-lg border border-[#eef0f4] p-2.5">
          <small className="font-mono text-[9px] text-muted">{label}</small>
          <b className="block text-lg tracking-[-0.03em]">{value}</b>
        </div>
      ))}
    </div>
  );
}

function Bars({
  heights,
  hi,
  tone = "blue",
  className,
}: {
  heights: number[];
  hi: number;
  tone?: "blue" | "amber";
  className?: string;
}) {
  return (
    <div className={cn("flex h-[90px] items-end gap-1.5 rounded-lg border border-[#eef0f4] p-2.5", className)}>
      {heights.map((h, i) => (
        <i
          key={i}
          style={{ height: `${h}%` }}
          className={cn(
            "flex-1 rounded-t-[3px]",
            tone === "blue" ? (i === hi ? "bg-brand" : "bg-brand-100") : i === hi ? "bg-warn" : "bg-[#ffe2bf]",
          )}
        />
      ))}
    </div>
  );
}

function PhoneShot({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn(shot, "aspect-[9/19] rounded-[22px] bg-ink p-1.5", className)}>
      <div className="flex h-full flex-col gap-2 rounded-[17px] bg-white px-2.5 py-3.5">{children}</div>
    </div>
  );
}

/** Illustrative cover art for a case study card. Swap for real screenshots via next/image when available. */
export function CaseCover({ cover }: { cover: CaseStudy["cover"] }) {
  if (cover === "fleet") {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_100%_0%,#2e5bff_0%,#0b1e4a_55%,#070d22_100%)]">
        <Browser className="top-[16%] left-[7%] w-[52%]">
          <Kpis
            items={[
              ["DELIVERIES", "1,284"],
              ["ON-TIME", "97.2%"],
              ["DRIVERS", "86"],
            ]}
          />
          <Bars heights={[40, 55, 48, 70, 62, 88, 76]} hi={5} />
        </Browser>
        <PhoneShot className="top-[12%] right-[9%] w-[17%]">
          <i className="block h-2 w-[55%] rounded bg-ink" />
          <i className="block flex-1 rounded-lg bg-[repeating-linear-gradient(45deg,#e8eeff_0_6px,#f3f6ff_6px_12px)]" />
          <i className="block h-[26px] rounded-lg bg-brand" />
        </PhoneShot>
      </div>
    );
  }
  if (cover === "kora") {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_0%_100%,#d9f99d_0%,#eaf7e1_40%,#f5f7f2_100%)]">
        <PhoneShot className="top-[12%] left-[35%] w-[30%]">
          <i className="block h-[9px] w-1/2 rounded bg-ink" />
          <i className="block h-[60px] rounded-[10px] bg-linear-135 from-[#16a34a] to-[#84cc16]" />
          {[0, 1, 2].map((i) => (
            <i key={i} className="block h-5 rounded-lg bg-[#f1f5ee]" />
          ))}
        </PhoneShot>
      </div>
    );
  }
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_100%_100%,#ffd9a8_0%,#fff1de_45%,#fbf7f1_100%)]">
      <Browser className="top-[16%] left-[10%] w-[80%]">
        <Kpis
          items={[
            ["COLLECTED", "₦48.6M"],
            ["OVERDUE", "₦2.1M"],
          ]}
        />
        <Bars heights={[30, 45, 52, 66, 80]} hi={4} tone="amber" className="h-[70px]" />
      </Browser>
    </div>
  );
}
