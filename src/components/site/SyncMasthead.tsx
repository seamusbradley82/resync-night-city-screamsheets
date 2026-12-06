import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";

// @_Sync's monogram glitch timing (user-chosen values).
const GLITCH_EVERY_MS = 20_000;
const JITTER = 0.4;
const GLITCH_MS = 170;
const FACE_HOLD_MS = 2_700;
const WINK_CHANCE = 0.7;

export type SyncFace = "[@_@]" | "[@_~]" | "[@_o]";

export function pickFace(roll: number): SyncFace {
  return roll < WINK_CHANCE ? "[@_~]" : "[@_o]";
}

export function nextDelay(roll: number): number {
  return GLITCH_EVERY_MS * (1 - JITTER + roll * 2 * JITTER);
}

export function SyncMasthead() {
  const [face, setFace] = useState<SyncFace>("[@_@]");
  const [glitching, setGlitching] = useState(false);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const run = useCallback(() => {
    if (busy.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    busy.current = true;
    setGlitching(true);
    later(() => {
      setGlitching(false);
      setFace(pickFace(Math.random()));
      later(() => {
        setGlitching(true);
        later(() => {
          setGlitching(false);
          setFace("[@_@]");
          busy.current = false;
        }, GLITCH_MS);
      }, FACE_HOLD_MS);
    }, GLITCH_MS);
  }, []);

  useEffect(() => {
    let id = 0;
    const schedule = () => {
      id = window.setTimeout(() => {
        run();
        schedule();
      }, nextDelay(Math.random()));
    };
    schedule();
    const list = timers.current;
    return () => {
      window.clearTimeout(id);
      list.forEach((t) => window.clearTimeout(t));
    };
  }, [run]);

  return (
    <div className={glitching ? "sync-glitching" : undefined}>
      <Link to="/" className="inline-flex items-baseline gap-4 font-crt text-[52px] leading-none">
        <span className="sync-word inline-block text-phos">RESYNC</span>
        <span
          className="sync-mono inline-block text-amber"
          onMouseEnter={run}
          aria-label="@_Sync's signature"
        >
          {face}
        </span>
      </Link>
      <p className="mt-2 text-[12px] text-dim">Corp narrative: desynced. Truth: resynced.</p>
    </div>
  );
}
