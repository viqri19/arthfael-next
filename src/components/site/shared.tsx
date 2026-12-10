import React from "react";

export function ArrowUp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="m12 0 2.6 8.4L23 11l-8.4 2.6L12 22l-2.6-8.4L1 11l8.4-2.6L12 0Z" />
    </svg>
  );
}

export function SubTitle({ children }: { children: React.ReactNode }) {
  return (
    <span className="sub-title fade-top">
      <span>{children}</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17 17 7M7 7h10v10" />
      </svg>
    </span>
  );
}

/** Marquee teks outline besar (mis. "digital portfolio"). */
export function TextSlider({ first, second }: { first: string; second: string }) {
  const items = [0, 1, 2, 3].map((i) => {
    const swap = i % 2 === 1;
    return (
      <div className="item" key={i}>
        <h2>
          <span className={swap ? "out" : "fill"}>{first}</span>{" "}
          <span className={swap ? "fill" : "out"}>{second}</span>
        </h2>
        <span className="arw">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 7l10 10M7 17V7h10" />
          </svg>
        </span>
      </div>
    );
  });
  return (
    <div className="text-slider" aria-hidden="true">
      <div className="track">{items}</div>
    </div>
  );
}
