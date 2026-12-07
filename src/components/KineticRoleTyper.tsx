import { useEffect, useState } from "react";

interface KineticRoleTyperProps {
  roles: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  className?: string;
  onRoleChange?: (index: number) => void;
}

export default function KineticRoleTyper({
  roles,
  typingSpeed = 54,
  deletingSpeed = 28,
  pauseMs = 3400,
  className = "",
  onRoleChange,
}: KineticRoleTyperProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0] ?? "");
  const [phase, setPhase] = useState<"holding" | "deleting" | "typing">("holding");

  useEffect(() => {
    onRoleChange?.(roleIdx);
  }, [roleIdx, onRoleChange]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const currentRole = roles[roleIdx] ?? "";
    let timer = 0;

    if (phase === "holding") {
      timer = window.setTimeout(() => {
        setPhase("deleting");
      }, pauseMs);
    } else if (phase === "deleting") {
      if (displayed.length > 0) {
        timer = window.setTimeout(() => {
          setDisplayed((prev) => prev.slice(0, -1));
        }, deletingSpeed);
      } else {
        timer = window.setTimeout(() => {
          setRoleIdx((prev) => (prev + 1) % roles.length);
          setPhase("typing");
        }, 160);
      }
    } else if (phase === "typing") {
      if (displayed.length < currentRole.length) {
        timer = window.setTimeout(() => {
          setDisplayed(currentRole.slice(0, displayed.length + 1));
        }, typingSpeed);
      } else {
        timer = window.setTimeout(() => {
          setPhase("holding");
        }, 120);
      }
    }

    return () => window.clearTimeout(timer);
  }, [displayed, phase, roleIdx, roles, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className={`inline-flex items-baseline ${className}`} aria-live="polite">
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="cli-cursor inline-block w-[0.52em] h-[0.92em] ml-1.5 translate-y-[0.08em] bg-signal"
      />
    </span>
  );
}
