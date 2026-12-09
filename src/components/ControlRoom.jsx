import { useState } from "react";
import { Database, Orbit, Workflow } from "lucide-react";

const stages = [
  { title: "Unify data", platform: "Data Cloud", Icon: Database, copy: "Bring retail records together to give the expansion team a shared view of its data." },
  { title: "Ask the agent", platform: "Agentforce", Icon: Orbit, copy: "Use that shared context to assist the team with questions about planning a new store." },
  { title: "Take action", platform: "Salesforce", Icon: Workflow, copy: "Use Salesforce automation to move the expansion plan through its next steps." },
];

export default function ControlRoom() {
  const [active, setActive] = useState(1);
  const { platform, Icon, copy } = stages[active];
  return (
    <aside className="console" aria-label="Retail expansion project walkthrough">
      <div className="console-head"><strong>Agentforce Control Room</strong><span aria-hidden="true">⌘</span></div>
      <div className="orbital-field" aria-hidden="true">
        <div className="orbit-track"><b /></div>
        <div className="globe" key={platform}>
          {[0, 30, 60, 90, 120, 150].map(angle => (
            <span className="meridian" key={angle} style={{transform: "rotate(" + angle + "deg) scaleX(.38)"}} />
          ))}
          <Icon size={32} />
        </div>
      </div>
      <div className="stage-controls" aria-label="Walkthrough steps">
        {stages.map(({ title, Icon: StageIcon }, index) => (
          <button key={title} aria-pressed={active === index} aria-controls="stage-detail" onClick={() => setActive(index)}>
            <StageIcon size={17} aria-hidden="true" />{title}
          </button>
        ))}
      </div>
      <div className="stage-detail" id="stage-detail" aria-live="polite" aria-atomic="true">
        <strong>{platform}</strong><p>{copy}</p>
      </div>
    </aside>
  );
}
