import { useState } from "react";

export default function NewYearBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <aside
      role="status"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-xl border border-sleep/40 bg-card px-4 py-3 text-sm font-semibold text-sleep shadow-lg"
    >
      <span>Happy New Year 💜💜💜</span>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss New Year message"
        className="rounded-md px-1 text-lg leading-none text-muted-foreground transition-colors hover:text-foreground"
      >
        ×
      </button>
    </aside>
  );
}
