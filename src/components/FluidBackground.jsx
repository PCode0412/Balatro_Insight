export default function FluidBackground() {
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute', zIndex: -1 }}>
        <filter id="fluid-turbulence">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.006"
            numOctaves="2"
            result="noise"
          >
            <animate attributeName="baseFrequency" values="0.006;0.009;0.006" dur="40s" repeatCount="indefinite" />
          </feTurbulence>
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" in="noise" result="coloredNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="coloredNoise"
            scale="100"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <div className="fluid-bg"></div>
    </>
  );
}
