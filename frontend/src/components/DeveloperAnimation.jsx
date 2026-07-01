import "./DeveloperAnimation.css";

/**
 * A small animated "software developer" illustration:
 * a figure sits at a laptop, the screen glows and cycles through
 * code-like lines, a cursor blinks, and a chat/idea bubble pulses above.
 * Pure SVG + CSS — no external animation libraries needed.
 */
export default function DeveloperAnimation() {
  return (
    <div className="dev-anim" aria-hidden="true">
      <svg viewBox="0 0 400 360" className="dev-anim__svg">
        {/* glow behind the figure */}
        <defs>
          <radialGradient id="glow" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>

        <circle cx="200" cy="170" r="150" fill="url(#glow)" className="dev-anim__pulse" />

        {/* desk */}
        <rect x="60" y="280" width="280" height="14" rx="7" fill="#1A2238" stroke="#2c3760" />

        {/* chair */}
        <rect x="170" y="230" width="60" height="14" rx="6" fill="#1A2238" />
        <rect x="180" y="244" width="8" height="40" fill="#1A2238" />
        <rect x="212" y="244" width="8" height="40" fill="#1A2238" />

        {/* body */}
        <g className="dev-anim__torso">
          <rect x="172" y="178" width="56" height="62" rx="18" fill="#3B82F6" />
          {/* head */}
          <circle cx="200" cy="150" r="26" fill="#F8FAFC" />
          <circle cx="200" cy="146" r="26" fill="#1A2238" opacity="0" />
          {/* simple hair */}
          <path d="M176 146 a24 24 0 0 1 48 0 q-4 -14 -24 -14 t-24 14 z" fill="#0B1020" />
          {/* arm to keyboard (animated typing) */}
          <g className="dev-anim__arm-left">
            <rect x="150" y="196" width="34" height="10" rx="5" fill="#F8FAFC" />
          </g>
          <g className="dev-anim__arm-right">
            <rect x="216" y="196" width="34" height="10" rx="5" fill="#F8FAFC" />
          </g>
        </g>

        {/* laptop base */}
        <rect x="160" y="232" width="80" height="8" rx="3" fill="#94A3B8" />
        {/* laptop screen */}
        <g className="dev-anim__screen">
          <rect x="166" y="186" width="68" height="48" rx="4" fill="#0B1020" stroke="#3B82F6" strokeWidth="2" />
          <rect x="170" y="190" width="60" height="40" rx="2" fill="url(#screenGrad)" opacity="0.18" />
          <rect className="dev-anim__line dev-anim__line1" x="174" y="196" width="34" height="3" rx="1.5" fill="#06B6D4" />
          <rect className="dev-anim__line dev-anim__line2" x="174" y="204" width="46" height="3" rx="1.5" fill="#8B5CF6" />
          <rect className="dev-anim__line dev-anim__line3" x="174" y="212" width="26" height="3" rx="1.5" fill="#3B82F6" />
          <rect className="dev-anim__line dev-anim__line4" x="174" y="220" width="40" height="3" rx="1.5" fill="#06B6D4" />
        </g>

        {/* idea / build bubble */}
        <g className="dev-anim__bubble">
          <circle cx="268" cy="118" r="20" fill="#1A2238" stroke="#06B6D4" strokeWidth="1.5" />
          <path d="M260 122 l5 5 10 -14" stroke="#06B6D4" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* floating tech particles */}
        <circle className="dev-anim__particle p1" cx="100" cy="120" r="4" fill="#3B82F6" />
        <circle className="dev-anim__particle p2" cx="320" cy="90" r="3" fill="#06B6D4" />
        <circle className="dev-anim__particle p3" cx="320" cy="220" r="4" fill="#8B5CF6" />
        <circle className="dev-anim__particle p4" cx="90" cy="230" r="3" fill="#06B6D4" />
      </svg>
    </div>
  );
}
