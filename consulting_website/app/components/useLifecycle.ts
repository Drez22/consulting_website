"use client";

import { useEffect, useRef, useState } from "react";

/*
  Lifecycle while in view: play the build, hold the finished picture, fade
  out, reset to the first frame while invisible, fade back in and play again.
  Off screen nothing runs; coming back starts from the beginning. Pausing
  shows the finished state. Reduced motion never animates.
*/
export type Anim = "static" | "ready" | "reset" | "play" | "hold" | "out";

const OUT_MS = 900; // matches the .pa svg opacity transition
const RESET_MS = 80;

export function useLifecycle(BUILD_MS: number, HOLD_MS = 4000, enabled = true) {
  const ref = useRef<HTMLDivElement>(null);
  const [anim, setAnim] = useState<Anim>("static");
  const [cycle, setCycle] = useState(0);
  const [paused, setPaused] = useState(false);
  const inView = useRef(false);
  const pausedRef = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  const clear = () => window.clearTimeout(timer.current);
  const after = (ms: number, fn: () => void) => {
    clear();
    timer.current = window.setTimeout(fn, ms);
  };

  // One full cycle; each step schedules the next.
  const play = () => {
    setAnim("play");
    after(BUILD_MS, () => {
      setAnim("hold");
      after(HOLD_MS, () => {
        setAnim("out");
        after(OUT_MS, () => {
          setCycle((c) => c + 1); // remount the drawing so CSS and SMIL restart
          setAnim("reset");
          after(RESET_MS, play);
        });
      });
    });
  };
  const playRef = useRef(play);
  useEffect(() => {
    playRef.current = play;
  });

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hold at the first frame until in view
    setAnim("ready");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && e.intersectionRatio >= 0.35 && !inView.current) {
          inView.current = true;
          if (!pausedRef.current) playRef.current();
        } else if (!e.isIntersecting && inView.current) {
          inView.current = false;
          clear();
          if (!pausedRef.current) {
            setCycle((c) => c + 1);
            setAnim("ready");
          }
        }
      },
      { threshold: [0, 0.35] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clear();
    };
  }, [enabled]);

  const toggle = () => {
    if (paused) {
      setPaused(false);
      pausedRef.current = false;
      if (inView.current) {
        setAnim("out");
        after(OUT_MS, () => {
          setCycle((c) => c + 1);
          setAnim("reset");
          after(RESET_MS, () => playRef.current());
        });
      } else {
        setCycle((c) => c + 1);
        setAnim("ready");
      }
    } else {
      clear();
      setPaused(true);
      pausedRef.current = true;
      setAnim("static");
    }
  };

  // Motion is on once the client has set a first frame; pausing keeps the control.
  const motion = anim !== "static" || paused;
  return { ref, anim, cycle, paused, motion, toggle };
}
