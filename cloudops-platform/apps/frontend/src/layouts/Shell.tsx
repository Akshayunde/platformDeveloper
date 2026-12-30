import { useState, type ReactNode } from 'react';
import {
  Cloud,
  LayoutDashboard,
  Boxes,
  Server,
  Rocket,
  ShipWheel,
  Activity,
  ScrollText,
  Sparkles,
  Settings,
  Menu,
  ChevronRight,
  Monitor,
} from 'lucide-react';

const items = [
  ['Applications', Boxes],
  ['Infrastructure', Server],
  ['Deployments', Rocket],
  ['Kubernetes', ShipWheel],
  ['Monitoring', Activity],
  ['Logs', ScrollText],
  ['AI Assistant', Sparkles],
  ['Settings', Settings],
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="shell">
      <aside className={open ? 'open' : ''} id="sidebar">
        <div className="brand">
          <span>
            <Cloud size={25} strokeWidth={2.5} />
          </span>
          <div>
            CloudOps<small>Developer Platform</small>
          </div>
        </div>
        <nav aria-label="Platform">
          <h3>Workspace</h3>
          <a href="/" aria-current="page">
            <LayoutDashboard />
            Dashboard
          </a>
          {items.map(([label, Icon]) => (
            <button key={label} disabled>
              <Icon />
              {label}
            </button>
          ))}
        </nav>
      </aside>
      <div className="workspace">
        <header>
          <button
            className="toggle"
            aria-expanded={open}
            aria-controls="sidebar"
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
          >
            <Menu />
          </button>
          <nav aria-label="Breadcrumb">
            Workspace <ChevronRight size={15} /> <strong>Dashboard</strong>
          </nav>
          <span className="local">
            <Monitor size={16} />
            Local
          </span>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
