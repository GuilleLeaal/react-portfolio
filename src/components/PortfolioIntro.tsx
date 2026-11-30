import { useEffect, useState } from "react";
import "./portfolioIntro.css";

const monogram = [
  "........##....",
  "........##....",
  "........##....",
  ".#####..##....",
  "##..##..##....",
  "##..##..##....",
  ".#####..##..++",
  "....##...##.++",
  "##..##........",
  ".####.........",
];

function shouldPlayIntro() {
  const [navigation] = performance.getEntriesByType(
    "navigation",
  ) as PerformanceNavigationTiming[];

  return (
    navigation?.type !== "back_forward" &&
    !window.location.hash &&
    window.scrollY === 0 &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function PortfolioIntro() {
  const [playing, setPlaying] = useState(shouldPlayIntro);

  useEffect(() => {
    if (!playing) return;

    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    const dismiss = () => setPlaying(false);
    window.addEventListener("pointerdown", dismiss, options);
    window.addEventListener("keydown", dismiss, options);
    window.addEventListener("scroll", dismiss, options);
    window.addEventListener("hashchange", dismiss, options);
    window
      .matchMedia("(prefers-reduced-motion: reduce)")
      .addEventListener("change", dismiss, options);

    return () => events.abort();
  }, [playing]);

  if (!playing) return null;

  return (
    <div className="portfolio-intro" aria-hidden="true">
      <div className="intro-panel intro-panel-top">
        <div className="intro-mark">
          <div className="intro-grid" />
          {monogram.flatMap((line, row) =>
            Array.from(line).map((cell, column) =>
              cell === "." ? null : (
                <span
                  key={`${row}-${column}`}
                  className={
                    cell === "+" ? "intro-pixel intro-pixel-accent" : "intro-pixel"
                  }
                  style={{
                    gridArea: `${row + 1} / ${column + 1}`,
                    animationDelay: `${70 + column * 24 + row * 16}ms`,
                  }}
                />
              ),
            ),
          )}
        </div>
      </div>
      <div
        className="intro-panel intro-panel-bottom"
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setPlaying(false);
        }}
      />
      <div className="intro-seam" />
    </div>
  );
}
