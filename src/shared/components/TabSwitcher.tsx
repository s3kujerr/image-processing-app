"use client";

import { useState } from "react";

interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabSwitcherProps {
  tabs: Tab[];
  defaultTab?: string;
  children: (activeTab: string) => React.ReactNode;
}

export function TabSwitcher({ tabs, defaultTab, children }: TabSwitcherProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  return (
    <div className="overflow-hidden rounded-[1.1rem] border border-bone/12 bg-charcoal/72 shadow-[0_18px_40px_rgba(0,0,0,0.3)] backdrop-blur-sm">
      <div className="flex flex-wrap gap-2 border-b border-bone/10 bg-bone/6 p-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-4 py-2 font-semibold text-sm rounded-full border transition-all
              flex items-center gap-1.5
              ${
                activeTab === tab.id
                  ? "bg-orange-neon text-charcoal border-orange-neon shadow-[0_8px_20px_rgba(111,170,54,0.4)]"
                  : "bg-transparent text-bone-muted border-bone/15 hover:bg-bone/10 hover:text-bone"
              }
            `}
          >
            {tab.icon && <span className="flex items-center justify-center w-4 h-4">{tab.icon}</span>}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6">{children(activeTab)}</div>
    </div>
  );
}
