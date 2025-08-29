// ResourceBox.tsx
import React, { useMemo, useState } from "react";

const ResourceBox = ({ label }: { label: string }) => {
  const [hovered, setHovered] = useState(false);

  // Unique id per instance (avoids gradient collisions on iOS Safari)
  const gradId = useMemo(
    () => `rb-stroke-${label.replace(/\s+/g, '-').toLowerCase()}`,
    [label]
  );

  return (
    <div
      style={{ width: "100%", height: "100%", position: "relative", cursor: "pointer" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Hover glow – oversize relative to the box */}
      {hovered && (
        <svg
          viewBox="0 0 469 465"
          style={{
            position: "absolute",
            width: "240%",
            height: "240%",
            top: "-70%",
            left: "-70%",
            zIndex: 0,
            pointerEvents: "none",
          }}
        >
          <path
            d="M-15 25C-15 11.1929 -3.8071 0 10 0H444C457.807 0 469 11.1929 469 25V440C469 453.807 457.807 465 444 465H10C-3.8071 465 -15 453.807 -15 440V25Z"
            fill="url(#paint0_radial_1_52)"
          />
          <defs>
            <radialGradient
              id="paint0_radial_1_52"
              cx="0" cy="0" r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(227 232.5) rotate(180) scale(233.074 241.404)"
            >
              <stop stopColor="#962D72" />
              <stop offset="1" stopColor="#191919" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      )}

      {/* Border – same look, unique gradient id, slightly thicker + non-scaling */}
      <svg
        viewBox="0 0 194 187"
        style={{ position: "absolute", inset: 0, zIndex: 1 }}
        preserveAspectRatio="none"
      >
        <path
          d="M169 0.5H25C11.469 0.5 0.5 11.469 0.5 25V162C0.5 175.531 11.469 186.5 25 186.5H169C182.531 186.5 193.5 175.531 193.5 162V25C193.5 11.6806 182.871 0.84345 169.633 0.507812L169 0.5Z"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          shapeRendering="geometricPrecision"
        />
        <defs>
          <linearGradient id={gradId} x1="97" y1="0" x2="97" y2="187">
            <stop stopColor="#96227A" />
            <stop offset="0.46" stopColor="#AB5B9A" />
            <stop offset="1" stopColor="#C092AB" />
          </linearGradient>
        </defs>
      </svg>

      <div
        style={{
          position: "absolute",
          top: "32px",
          left: 0,
          width: "100%",
          textAlign: "center",
          color: "#fff",
          fontFamily: "Rubik, sans-serif",
          fontWeight: 700,
          fontSize: "25px",
          zIndex: 2,
        }}
      >
        {label}
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          width: "100%",
          height: "100px",
          bottom: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
        }}
      >
        {/* icon trimmed for brevity */}
        <svg width="90" height="90" viewBox="0 0 136 136" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M44.8214 29.1418V37.9213V98.6113V106.382" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M90.7248 106.382V98.6113V37.9213V29.1417" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M44.8214 29.1418L50.9358 25.925L54.7646 29.393L61.7043 26.3727L67.5278 29.4497L74.2277 26.5389L79.8112 29.1134L85.476 26.3727L90.6213 29.0133" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M90.7252 106.382L84.0688 109.907L80.2381 106.437L73.2983 109.459L67.4749 106.382L60.775 109.291L55.1914 106.718L49.5267 109.459L44.9102 106.598" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M51.5197 53.2905H67.2485" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M76.932 53.2958H83.7087" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M51.5197 63.7445H66.0772" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M76.932 63.7536H83.7087" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M51.5197 74.1606H64.2364" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M76.932 74.2116H83.7087" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M76.932 86.5519H83.7087" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
};

export default ResourceBox;
