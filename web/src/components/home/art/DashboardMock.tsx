import { cn } from "@/lib/cn";
import s from "./DashboardMock.module.css";

const shipments = [
  { id: "FL-20931", label: "Delivered", tone: s.ok },
  { id: "FL-20932", label: "In transit", tone: s.go },
  { id: "FL-20933", label: "In transit", tone: s.go },
  { id: "FL-20934", label: "Pickup", tone: s.wait },
];

/** Sample logistics dashboard used in the hero. `blueprint` renders it as a wireframe spec. */
export function DashboardMock({ blueprint }: { blueprint?: boolean }) {
  return (
    <div className={cn(s.ui, blueprint && s.blueprint)} aria-hidden={blueprint || undefined}>
      <aside className={s.side}>
        <div className={s.brand}>
          <i />
          Fleetline
        </div>
        {["Overview", "Shipments", "Drivers", "Routes", "Billing"].map((item, i) => (
          <div key={item} className={cn(s.nav, i === 0 && s.navOn)}>
            <i />
            {item}
          </div>
        ))}
      </aside>
      <div className={s.main}>
        <div className={s.top}>
          <h4>
            Operations<small>Today · Lagos &amp; Enugu hubs</small>
          </h4>
          <span className={s.pill}>+ New shipment</span>
        </div>
        <div className={s.kpis}>
          <div className={s.card}>
            <small>Deliveries today</small>
            <b>1,284</b>
            <em>▲ 12.4%</em>
          </div>
          <div className={s.card}>
            <small>On-time rate</small>
            <b>97.2%</b>
            <em>▲ 3.1 pts</em>
          </div>
          <div className={s.card}>
            <small>Active drivers</small>
            <b>86</b>
            <em>▲ 9 online</em>
          </div>
        </div>
        <div className={s.row}>
          <div className={cn(s.card, s.chart)}>
            <small>Weekly volume</small>
            <svg viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true">
              {[27, 55, 83].map((y) => (
                <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="#EEF0F4" vectorEffect="non-scaling-stroke" />
              ))}
              <path
                d="M0 88 C 30 80, 50 84, 75 70 S 120 60, 150 52 S 200 58, 225 36 S 270 22, 300 18 L300 110 L0 110Z"
                fill="rgb(30 75 255 / .10)"
                stroke="none"
              />
              <path
                d="M0 88 C 30 80, 50 84, 75 70 S 120 60, 150 52 S 200 58, 225 36 S 270 22, 300 18"
                fill="none"
                stroke="#1E4BFF"
                strokeWidth="2.2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          <div className={cn(s.card, s.list)}>
            <small>Live shipments</small>
            {shipments.map((row) => (
              <div key={row.id} className={s.li}>
                {row.id} <span className={cn(s.tag, row.tone)}>{row.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
