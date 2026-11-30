"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { track } from "@vercel/analytics";

export const CONNECTOR_URL = "https://noa-backend-ten.vercel.app/mcp";

/** The connector address in a box with a copy button. */
export function ConnectorUrl() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(CONNECTOR_URL);
      setCopied(true);
      track("Connector URL copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is selectable text, so people can copy it by hand.
    }
  }

  return (
    <div className="flex min-w-0 items-center gap-2 rounded-[16px] bg-background py-2 pl-4 pr-2">
      <code className="min-w-0 flex-1 select-all break-all font-sans text-[15px] font-semibold leading-[1.4] text-primaryText">
        {CONNECTOR_URL}
      </code>
      <button
        type="button"
        onClick={copy}
        className="flex flex-none items-center gap-1.5 rounded-[12px] bg-primaryText px-3.5 py-2.5 text-[14px] font-semibold leading-none text-white transition-colors hover:bg-[#0a2338]"
        aria-label="Copy the Noa connector address"
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
