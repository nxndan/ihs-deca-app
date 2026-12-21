"use client";

import { useEffect, useState } from "react";

type Props = {
  phrases: string[];
  /** ms per typed character */
  typeSpeed?: number;
  /** ms per deleted character */
  deleteSpeed?: number;
  /** ms a finished phrase stays on screen */
  hold?: number;
  className?: string;
};

/**
 * Types a phrase, holds it, deletes it, then types the next one, forever.
 * Screen readers get every phrase once; people who prefer reduced motion
 * see the first phrase, still.
 */
export function TypeLoop({
  phrases,
  typeSpeed = 85,
  deleteSpeed = 40,
  hold = 2200,
  className,
}: Props) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(phrases[0].length);
  const [deleting, setDeleting] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (still) return;
    const phrase = phrases[index];
    let delay: number;
    let step: () => void;

    if (!deleting && count === phrase.length) {
      delay = hold;
      step = () => setDeleting(true);
    } else if (deleting && count === 0) {
      delay = 350;
      step = () => {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      };
    } else {
      delay = deleting ? deleteSpeed : typeSpeed;
      step = () => setCount((c) => c + (deleting ? -1 : 1));
    }

    const t = window.setTimeout(step, delay);
    return () => window.clearTimeout(t);
  }, [still, phrases, index, count, deleting, typeSpeed, deleteSpeed, hold]);

  const shown = still ? phrases[0] : phrases[index].slice(0, count);

  return (
    <span className={className}>
      <span aria-hidden="true">
        {shown}
        <span className="typed-caret" />
      </span>
      <span className="sr-only">{phrases.join(". ")}</span>
    </span>
  );
}
