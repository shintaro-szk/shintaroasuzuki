"use client";

import { useEffect, useRef, useState } from "react";
import { Icons } from "@/components/icons";
import { EMAIL } from "@/lib/data";

function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // No clipboard access: open the visitor's mail app instead.
      window.location.href = `mailto:${EMAIL}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2500);
  };
  return { copied, copy };
}

export function CopyEmailButton({ className, withIcon = false }: { className?: string; withIcon?: boolean }) {
  const { copied, copy } = useCopyEmail();
  return (
    <button type="button" className={className} onClick={copy}>
      {withIcon && (copied ? <Icons.check /> : <Icons.copy />)}
      <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
    </button>
  );
}

export function CopyEmailRow({ icon }: { icon: React.ReactNode }) {
  const { copied, copy } = useCopyEmail();
  return (
    <button type="button" className="row" onClick={copy}>
      <span className="row-icon">{icon}</span>
      <span className="row-body">
        <span className="row-title">Email</span>
        <span className="row-sub" aria-live="polite">{copied ? "Email copied" : EMAIL}</span>
      </span>
      <span className="row-arrow">{copied ? <Icons.check /> : <Icons.copy />}</span>
    </button>
  );
}
