const TOOLS = [
  {
    label: "Apparel",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.2 3.5 14 5a2.6 2.6 0 0 1-4 0L7.8 3.5 3 6.2l1.8 4.1 2.7-1.1V20.5h9V9.2l2.7 1.1L21 6.2l-4.8-2.7Z" />
      </svg>
    ),
  },
  {
    label: "Cart",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="20" r="1.4" />
        <circle cx="17" cy="20" r="1.4" />
        <path d="M3 4h2.5l2.2 10.6a1.5 1.5 0 0 0 1.5 1.2h7.6a1.5 1.5 0 0 0 1.4-1.1L20 7.5H6.2" />
      </svg>
    ),
  },
  {
    label: "Schedule",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
        <path d="M3.5 9.5h17M8 3.2v3.2M16 3.2v3.2" />
      </svg>
    ),
  },
  {
    label: "Profile",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8.2" r="3.4" />
        <path d="M5.2 19.8a7 7 0 0 1 13.6 0" />
      </svg>
    ),
  },
];

export default function ToolRail({ activeTool, onSelectTool }) {
  return (
    <aside className="rail glass" aria-label="Tools">
      {TOOLS.map((tool, i) => (
        <button
          key={tool.label}
          type="button"
          aria-label={tool.label}
          className={activeTool === i ? "active" : ""}
          onClick={() => onSelectTool(i)}
        >
          {tool.icon}
        </button>
      ))}
    </aside>
  );
}
