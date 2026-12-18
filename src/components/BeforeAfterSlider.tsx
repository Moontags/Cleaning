"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Props = {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  sliderLabel: string;
  /** object-position kummallekin kuvalle, esim. "center 60%". */
  position?: string;
  /** Viive ennen ensimmäistä liukua, jotta vierekkäiset kortit eivät liiku tahdissa. */
  delay?: number;
};

const MIN = 6;
const MAX = 94;
const SWEEP_MS = 2600;
const HOLD_MS = 1400;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Ennen/jälkeen-vertailu: jälkeen-kuva on pohjalla ja ennen-kuva rajataan sen
// päälle säätimen kohdalle. Näkyvissä ollessaan säädin liukuu itsestään
// ennen-kuvasta jälkeen-kuvaan ja takaisin. Liike loppuu pysyvästi, kun
// käyttäjä koskee säätimeen, eikä sitä käynnistetä lainkaan, jos käyttäjä on
// pyytänyt vähemmän liikettä. Säädin on range-input: hiiri, kosketus ja näppäimistö.
export default function BeforeAfterSlider({
  before, after, beforeAlt, afterAlt, beforeLabel, afterLabel, sliderLabel,
  position = "center", delay = 0,
}: Props) {
  const [pos, setPos] = useState(MAX);
  const root = useRef<HTMLDivElement>(null);
  const stopped = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let visible = false;
    let started = 0;
    let elapsed = 0;
    const cycle = 2 * (SWEEP_MS + HOLD_MS);

    // Jakso: pito ennen-kuvalla → liuku jälkeen-kuvaan → pito → liuku takaisin.
    const valueAt = (t: number) => {
      const p = t % cycle;
      if (p < HOLD_MS) return MAX;
      if (p < HOLD_MS + SWEEP_MS) return MAX - (MAX - MIN) * ease((p - HOLD_MS) / SWEEP_MS);
      if (p < 2 * HOLD_MS + SWEEP_MS) return MIN;
      return MIN + (MAX - MIN) * ease((p - 2 * HOLD_MS - SWEEP_MS) / SWEEP_MS);
    };

    const tick = (now: number) => {
      if (stopped.current || !visible) return;
      setPos(valueAt(elapsed + now - started));
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        visible = true;
        started = performance.now() - (elapsed === 0 ? -delay : 0);
        frame = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && visible) {
        visible = false;
        elapsed += Math.max(0, performance.now() - started);
        cancelAnimationFrame(frame);
      }
    }, { threshold: 0.35 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [delay]);

  const takeOver = () => { stopped.current = true; };

  return (
    <div ref={root} className="ba-slider" style={{ ["--ba-pos" as string]: `${pos}%` }}>
      <Image src={after} alt={afterAlt} fill sizes="(max-width: 767px) 100vw, 50vw" className="floor-campaign-cover" style={{ objectPosition: position }} />
      <div className="ba-slider-before">
        <Image src={before} alt={beforeAlt} fill sizes="(max-width: 767px) 100vw, 50vw" className="floor-campaign-cover" style={{ objectPosition: position }} />
      </div>
      <span className="floor-campaign-image-tag ba-slider-tag-before" aria-hidden="true">{beforeLabel}</span>
      <span className="floor-campaign-image-tag floor-campaign-image-tag-after ba-slider-tag-after" aria-hidden="true">{afterLabel}</span>
      <span className="ba-slider-handle" aria-hidden="true"><span /></span>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onPointerDown={takeOver}
        onKeyDown={takeOver}
        onChange={(e) => { takeOver(); setPos(Number(e.target.value)); }}
        aria-label={sliderLabel}
        className="ba-slider-input"
      />
    </div>
  );
}
