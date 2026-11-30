import type { Calendar } from "lucide-react";

/** Miniature chat with an AI assistant that's connected to Noa (homepage + /features/ai-assistants). */
export function Chat({ label = "Your assistant", children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[26px] bg-card">
      <div className="flex items-center gap-3 border-b border-hairline px-5 py-4">
        <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-accentTint text-[15px] font-bold leading-none text-accent">
          AI
        </span>
        <span className="flex flex-col gap-[3px]">
          <span className="text-[16px] font-semibold leading-none text-primaryText">{label}</span>
          <span className="text-[12px] font-medium leading-none text-meta">connected to Noa</span>
        </span>
      </div>
      <div className="flex flex-col gap-3 px-5 py-[18px]">{children}</div>
    </div>
  );
}

export function You({ children }: { children: React.ReactNode }) {
  return (
    <span className="self-end max-w-[80%] rounded-[18px_18px_6px_18px] bg-primaryText px-[15px] py-3 text-[15px] font-medium leading-[1.45] text-white">
      {children}
    </span>
  );
}

export function Assistant({ children }: { children: React.ReactNode }) {
  return (
    <div className="self-start max-w-[88%] rounded-[18px_18px_18px_6px] bg-surface px-[15px] py-3 text-[15px] font-medium leading-[1.6] text-primaryText">
      {children}
    </div>
  );
}

export function Added({ icon: Icon, children }: { icon: typeof Calendar; children: React.ReactNode }) {
  return (
    <span className="flex items-start gap-2.5 py-1">
      <Icon className="mt-[3px] h-4 w-4 flex-none text-accent" />
      <span>{children}</span>
    </span>
  );
}
