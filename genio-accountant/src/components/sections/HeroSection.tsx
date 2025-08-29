// HeroSection: Main landing visualization with central cube, connectors, and resource boxes
// This component is pixel-perfect to the provided reference, with SVG-based layout and gradients

"use client";

import React from "react";
import Image from "next/image";
import Container from "../ui/Container";
import ResourceBox from "../ui/ResourceBox";
import TitleSection from "./TitleSection";

function useBoxDims() {
  const [dims, setDims] = React.useState({ w: 190, h: 170, gap: 18 });

  React.useEffect(() => {
    const lg = matchMedia("(max-width: 1024px)");
    const sm = matchMedia("(max-width: 640px)");
    const xs = matchMedia("(max-width: 420px)");
    const update = () => {
      if (xs.matches)
        setDims({ w: 250, h: 220, gap: 14 }); // phones: biggest boxes
      else if (sm.matches) setDims({ w: 230, h: 200, gap: 16 });
      else if (lg.matches) setDims({ w: 210, h: 185, gap: 18 });
      else setDims({ w: 190, h: 170, gap: 18 }); // desktop
    };
    update();
    [lg, sm, xs].forEach((mq) => mq.addEventListener("change", update));
    return () =>
      [lg, sm, xs].forEach((mq) => mq.removeEventListener("change", update));
  }, []);

  return dims;
}

/**
 * SVG coordinate system: 1000 x 720
 * All positions and sizes are relative to this space for easy scaling and alignment.
 */
const POS = {
  center: { x: 500, y: 360 }, // Center of the visualization (where the cube sits)

  // Left column resource box positions
  tax: { x: 160, y: 130 },
  vat: { x: 160, y: 360 },
  accounts: { x: 160, y: 590 },

  // Right column resource box positions
  lorem: { x: 840, y: 130 },
  ipsum: { x: 840, y: 360 },
  pnh: { x: 840, y: 590 },
} as const;

type HoverKey = "tax" | "vat" | "accounts" | "lorem" | "ipsum" | "pnh";

// S-curve connector between two points (for smooth, organic lines)
const sCurve = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  const dx = b.x - a.x;
  const c1 = { x: a.x + dx * 0.35, y: a.y };
  const c2 = { x: b.x - dx * 0.35, y: b.y };
  return `M ${a.x} ${a.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${b.x} ${b.y}`;
};

const R_OUTER = 330; // outer circle radius
const R_INNER = 190; // inner circle radius

// Main component rendering the hero visualization
const HeroSection: React.FC = () => {
  // Box size in SVG units so it scales with the visualization
  const { w, h, gap } = useBoxDims();
  const half = { w: w / 2, h: h / 2 };

  // 🔆 which box is hovered (or focused for keyboard)
  const [hovered, setHovered] = React.useState<HoverKey | null>(null);
  const op = (id: HoverKey) => (hovered === id ? 0.95 : 0.15);
  const sw = (id: HoverKey) => (hovered === id ? 56 : 50);

  // keep boxes slightly farther from the outer circle so they never overlap it
  const RING_LEFT = POS.center.x - R_OUTER;
  const RING_RIGHT = POS.center.x + R_OUTER;
  const RING_MARGIN = 18; // space between box edge and circle

  const pushLeft = (p: { x: number; y: number }) => {
    const maxCenter = RING_LEFT - RING_MARGIN - half.w;
    return { x: Math.min(p.x, maxCenter), y: p.y };
  };
  const pushRight = (p: { x: number; y: number }) => {
    const minCenter = RING_RIGHT + RING_MARGIN + half.w;
    return { x: Math.max(p.x, minCenter), y: p.y };
  };

  // adjusted positions that respect the ring margin
  const taxPos = pushLeft(POS.tax);
  const vatPos = pushLeft(POS.vat);
  const accountsPos = pushLeft(POS.accounts);
  const loremPos = pushRight(POS.lorem);
  const ipsumPos = pushRight(POS.ipsum);
  const pnhPos = pushRight(POS.pnh);

  // Calculate anchor point at the inner edge of a box (so connectors don't run under the box)
  const leftAnchor = (p: { x: number; y: number }) => ({
    x: p.x + half.w - gap,
    y: p.y,
  });
  const rightAnchor = (p: { x: number; y: number }) => ({
    x: p.x - half.w + gap,
    y: p.y,
  });

  // Convert anchor point to top-left corner for foreignObject (used to render React components inside SVG)
  const rectFromAnchor = (
    a: { x: number; y: number },
    side: "left" | "right"
  ) => ({
    x: side === "left" ? a.x - (w - gap) : a.x - gap,
    y: a.y - half.h,
  });

  return (
    <section
      className="relative min-h-screen"
      style={{
        backgroundImage: `url('/Untitled design (8) 2.png')`, // Blurred background image for depth
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Blurred background overlay for glow effect */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('/Untitled design (8) 2.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(250px)",
        }}
      />
      {/* Semi-transparent black overlay for contrast */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Gradient fade to next section background */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 z-0"
        style={{
          background: "linear-gradient(180deg, rgba(28,28,28,0) 0%, #1C1C1C 100%)"
        }}
      />

      {/* Title, subtitle, and CTA buttons */}
      <TitleSection />

      <Container className="relative z-10 pt-10 pb-20 px-8 md:px-16 lg:px-24">
        <div className="relative mt-20 flex items-center justify-center">
          {/* ===== Desktop / Tablet: full SVG scene ===== */}
          <div className="relative w-full max-w-[1200px] aspect-[1000/720] hidden md:block">
            {/* Main SVG overlay: rings, connectors, and resource boxes */}
            <svg
              viewBox="0 0 1000 720"
              className="absolute inset-0 h-full w-full overflow-visible"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Gradients and mask definitions */}
              <defs>
                {/* Gradient for ellipse rings */}
                <linearGradient id="ring" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#96227A" />
                  <stop offset="0.46" stopColor="#AB5B9A" />
                  <stop offset="1" stopColor="#C092AB" />
                </linearGradient>
                {/* New linear gradient for inner ellipse */}
                <linearGradient
                  id="innerEllipse"
                  x1="500"
                  y1="240"
                  x2="500"
                  y2="480"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#D9D9D9" stopOpacity="0" />
                  <stop offset="0.69" stopColor="#333333" />
                </linearGradient>
                {/* Mask to hide connector lines under boxes for clean look */}
                <mask id="noOverlap" maskUnits="userSpaceOnUse">
                  {/* Show everything by default */}
                  <rect x="0" y="0" width="1000" height="720" fill="white" />
                  {/* Hide areas under/near boxes (slightly larger than the box) */}
                  {[
                    rectFromAnchor(leftAnchor(taxPos), "left"),
                    rectFromAnchor(leftAnchor(vatPos), "left"),
                    rectFromAnchor(leftAnchor(accountsPos), "left"),
                    rectFromAnchor(rightAnchor(loremPos), "right"),
                    rectFromAnchor(rightAnchor(ipsumPos), "right"),
                    rectFromAnchor(rightAnchor(pnhPos), "right"),
                  ].map((r, i) => (
                    <rect
                      key={i}
                      x={r.x - 6}
                      y={r.y - 6}
                      width={w + 12}
                      height={h + 12}
                      rx={20}
                      fill="black"
                    />
                  ))}
                </mask>
              </defs>

              {/* New inner ellipse with linear gradient fill, centered at cube */}
              <circle
                cx={POS.center.x}
                cy={POS.center.y}
                r={120}
                fill="url(#innerEllipse)"
                opacity="0.7"
              />

              {/* Outer ellipse ring (no fill, just stroke) */}
              <circle
                cx={POS.center.x}
                cy={POS.center.y}
                r={R_OUTER}
                fill="none"
                stroke="url(#ring)"
                strokeWidth="1"
                opacity="0.8"
              />
              {/* Inner ellipse ring (base pass) */}
              <circle
                cx={POS.center.x}
                cy={POS.center.y}
                r={R_INNER}
                fill="#FFFFFF1A"
                stroke="url(#ring)"
                strokeWidth="1"
                opacity="0.4"
              />

              {/* Rings and connectors behind boxes, masked for clarity */}
              <g mask="url(#noOverlap)" style={{ pointerEvents: "none" }}>
                <circle
                  cx={POS.center.x}
                  cy={POS.center.y}
                  r={R_OUTER}
                  fill="none"
                  stroke="url(#ring)"
                  strokeWidth="1"
                  opacity="0.8"
                />
                <circle
                  cx={POS.center.x}
                  cy={POS.center.y}
                  r={R_INNER}
                  fill="none"
                  stroke="url(#ring)"
                  strokeWidth="1"
                  opacity="0.4"
                />

                {/* Connector S-curves from each box to the center cube */}
                <path
                  d={sCurve(leftAnchor(taxPos), POS.center)}
                  stroke="white"
                  strokeOpacity={op("tax")}
                  strokeWidth={sw("tax")}
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d={sCurve(leftAnchor(vatPos), POS.center)}
                  stroke="white"
                  strokeOpacity={op("vat")}
                  strokeWidth={sw("vat")}
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d={sCurve(leftAnchor(accountsPos), POS.center)}
                  stroke="white"
                  strokeOpacity={op("accounts")}
                  strokeWidth={sw("accounts")}
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d={sCurve(rightAnchor(loremPos), POS.center)}
                  stroke="white"
                  strokeOpacity={op("lorem")}
                  strokeWidth={sw("lorem")}
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d={sCurve(rightAnchor(ipsumPos), POS.center)}
                  stroke="white"
                  strokeOpacity={op("ipsum")}
                  strokeWidth={sw("ipsum")}
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d={sCurve(rightAnchor(pnhPos), POS.center)}
                  stroke="white"
                  strokeOpacity={op("pnh")}
                  strokeWidth={sw("pnh")}
                  fill="none"
                  strokeLinecap="round"
                />
              </g>

              {/* Overlay inner ring ABOVE connectors only when hovering */}
              {hovered && (
                <circle
                  cx={POS.center.x}
                  cy={POS.center.y}
                  r={R_INNER}
                  fill="none"
                  stroke="url(#ring)"
                  strokeWidth="1.5"
                  opacity="0.85"
                  style={{ pointerEvents: "none" }}
                />
              )}

              {/* ResourceBoxes at the end of each connector */}
              <foreignObject
                {...rectFromAnchor(leftAnchor(taxPos), "left")}
                width={w}
                height={h}
                overflow="visible"
              >
                <div
                  style={{ width: "100%", height: "100%" }}
                  onMouseEnter={() => setHovered("tax")}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered("tax")}
                  onBlur={() => setHovered(null)}
                  onTouchStart={() => setHovered("tax")}
                  onTouchEnd={() => setHovered(null)}
                  tabIndex={0}
                >
                  <ResourceBox label="Tax" />
                </div>
              </foreignObject>

              <foreignObject
                {...rectFromAnchor(leftAnchor(vatPos), "left")}
                width={w}
                height={h}
                overflow="visible"
              >
                <div
                  style={{ width: "100%", height: "100%" }}
                  onMouseEnter={() => setHovered("vat")}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered("vat")}
                  onBlur={() => setHovered(null)}
                  onTouchStart={() => setHovered("vat")}
                  onTouchEnd={() => setHovered(null)}
                  tabIndex={0}
                >
                  <ResourceBox label="VAT" />
                </div>
              </foreignObject>

              <foreignObject
                {...rectFromAnchor(leftAnchor(accountsPos), "left")}
                width={w}
                height={h}
                overflow="visible"
              >
                <div
                  style={{ width: "100%", height: "100%" }}
                  onMouseEnter={() => setHovered("accounts")}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered("accounts")}
                  onBlur={() => setHovered(null)}
                  onTouchStart={() => setHovered("accounts")}
                  onTouchEnd={() => setHovered(null)}
                  tabIndex={0}
                >
                  <ResourceBox label="Accounts" />
                </div>
              </foreignObject>

              <foreignObject
                {...rectFromAnchor(rightAnchor(loremPos), "right")}
                width={w}
                height={h}
                overflow="visible"
              >
                <div
                  style={{ width: "100%", height: "100%" }}
                  onMouseEnter={() => setHovered("lorem")}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered("lorem")}
                  onBlur={() => setHovered(null)}
                  onTouchStart={() => setHovered("lorem")}
                  onTouchEnd={() => setHovered(null)}
                  tabIndex={0}
                >
                  <ResourceBox label="Lorem" />
                </div>
              </foreignObject>

              <foreignObject
                {...rectFromAnchor(rightAnchor(ipsumPos), "right")}
                width={w}
                height={h}
                overflow="visible"
              >
                <div
                  style={{ width: "100%", height: "100%" }}
                  onMouseEnter={() => setHovered("ipsum")}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered("ipsum")}
                  onBlur={() => setHovered(null)}
                  onTouchStart={() => setHovered("ipsum")}
                  onTouchEnd={() => setHovered(null)}
                  tabIndex={0}
                >
                  <ResourceBox label="Ipsum" />
                </div>
              </foreignObject>

              <foreignObject
                {...rectFromAnchor(rightAnchor(pnhPos), "right")}
                width={w}
                height={h}
                overflow="visible"
              >
                <div
                  style={{ width: "100%", height: "100%" }}
                  onMouseEnter={() => setHovered("pnh")}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered("pnh")}
                  onBlur={() => setHovered(null)}
                  onTouchStart={() => setHovered("pnh")}
                  onTouchEnd={() => setHovered(null)}
                  tabIndex={0}
                >
                  <ResourceBox label="Pnh" />
                </div>
              </foreignObject>
            </svg>

            {/* Central cube image (desktop/tablet only) */}
            <Image
              src="/hero.png"
              alt="Central Cube"
              width={569}
              height={320}
              className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
              priority
            />
          </div>

          {/* ===== Mobile: no SVG, just two columns of boxes ===== */}
          <div className="md:hidden w-full">
  <div className="mx-auto max-w-[820px] grid grid-cols-2 gap-x-4 gap-y-6">
    {["Tax","Lorem","VAT","Ipsum","Accounts","Pnh"].map((label) => (
      <div key={label} className="relative w-full max-w-[360px] aspect-[194/187]">
        <div className="absolute inset-0">
          <ResourceBox label={label} />
        </div>
      </div>
    ))}
  </div>
</div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
