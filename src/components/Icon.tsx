import React from "react";

export function Icon({
  name,
  size = 24,
  className,
  strokeWidth = "1.75",
}: {
  name: string;
  size?: number;
  className?: string;
  strokeWidth?: string | number;
}) {
  const body = iconBodies[name] || iconBodies.gift;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {body}
    </svg>
  );
}

const iconBodies: Record<string, React.ReactNode> = {
  gift: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2"></rect>
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <path d="M9 12h6"></path>
      <path d="M12 3v6"></path>
      <path d="M10 9l2-3 2 3"></path>
    </>
  ),
  snowflake: (
    <>
      <line x1="12" y1="2" x2="12" y2="22"></line>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <line x1="5" y1="5" x2="19" y2="19"></line>
      <line x1="19" y1="5" x2="5" y2="19"></line>
      <line x1="7" y1="7" x2="17" y2="17"></line>
      <line x1="17" y1="7" x2="7" y2="17"></line>
      <circle cx="12" cy="12" r="1.5"></circle>
    </>
  ),
  sparkle: (
    <path d="M12 2l-2 6 L2 10l6 2 L10 22l6 -2 L22 10l-6 -2 z"></path>
  ),
  tree: (
    <path d="M12 2l3 5 h-6 z M11 7l3 4 h-6 z M10 11l3 3 h-6 z M11 15l2 3 h-4 z M12 19l1 4 h-2 z"></path>
  ),
  key: (
    <>
      <path d="M12 8l-3 3 v4 l-4 4 l1 1 l4 -4 v-4 l3 -3 z"></path>
      <circle cx="7" cy="7" r="1"></circle>
    </>
  ),
  cat: (
    <>
      <circle cx="8" cy="8" r="3"></circle>
      <circle cx="16" cy="8" r="3"></circle>
      <path d="M8 8q2 2 6 0 M12 14l0 -4"></path>
    </>
  ),
  headphones: (
    <>
      <path d="M5 10a7 7 0 0 1 7 7v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1 -1v -2a7 7 0 0 1 7 -7 M2 10c0 -4 4 -4 7 -4 v2 c0 4 0 4 -7 4 M22 10c0 -4 -4 -4 -7 -4 v2 c0 4 0 4 7 4"></path>
    </>
  ),
  crane: (
    <>
      <path d="M12 8l3 3 l2 -1 l-2 -1 l-3 -3 z M15 11l2 3 l-3 1 l-2 -3 z M12 14l0 3"></path>
    </>
  ),
  ticket: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="2"></rect>
      <circle cx="7" cy="7" r="1"></circle>
      <circle cx="17" cy="7" r="1"></circle>
      <circle cx="7" cy="17" r="1"></circle>
      <circle cx="17" cy="17" r="1"></circle>
    </>
  ),
  moon: (
    <path d="M10 6a6 6 0 0 1 6 6a6 6 0 0 1 -6 6a6 6 0 0 1 -6 -6a6 6 0 0 1 6 -6 z M13 9l2 2"></path>
  ),
  lock: (
    <>
      <rect x="7" y="8" width="10" height="10" rx="2"></rect>
      <path d="M12 8v -2 a2 2 0 0 1 2 -2 h2 a2 2 0 0 1 2 2 v2"></path>
    </>
  ),
  trophy: (
    <>
      <path d="M12 4l2 4 h4 l1 3 h -8 l1 -3 z M12 12l0 6"></path>
    </>
  ),
  cake: (
    <path d="M6 12h12 v3 h -12 z M10 8l1 -4 M14 8l1 -4 M9 12l0 -3 M15 12l0 -3"></path>
  ),
  palette: (
    <path d="M12 4c -4 0 -8 3 -8 8 c0 4 4 8 8 8 c4 0 8 -3 8 -8 c0 -4 -4 -8 -8 -8 z M16 10l2 -2"></path>
  ),
  phone: (
    <path d="M10 4h4 v8 h -4 z M10 14l0 4 M14 14l0 4 M7 8l3 0 M14 8l3 0"></path>
  ),
  scarf: (
    <>
      <path d="M5 12l7 4 l7 -4 v -4 l -7 -4 l -7 4 z M12 12l0 4"></path>
    </>
  ),
  chocolate: (
    <>
      <rect x="5" y="8" width="14" height="6" rx="1"></rect>
      <line x1="7" y1="8" x2="7" y2="14"></line>
      <line x1="10" y1="8" x2="10" y2="14"></line>
      <line x1="13" y1="8" x2="13" y2="14"></line>
      <line x1="5" y1="10" x2="19" y2="10"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </>
  ),
  lightning: (
    <path d="M13 2l-3 6 h3 l-3 6 h3 l-3 6"></path>
  ),
  star: (
    <path d="M12 2l2.37 7.36 L22 10.75l-5.63 5.69 L14.74 22 12 17.75 9.26 22 l-5.63 -5.69 L2 10.75l7.63 -1.39 z"></path>
  ),
  play: (
    <polygon points="8 5 19 12 8 19 8 5"></polygon>
  ),
  pause: (
    <>
      <rect x="9" y="5" width="2" height="14"></rect>
      <rect x="13" y="5" width="2" height="14"></rect>
    </>
  ),
  "skip-back": (
    <>
      <polygon points="8 5 2 12 8 19 8 5"></polygon>
      <line x1="16" y1="6" x2="16" y2="18"></line>
    </>
  ),
  "skip-forward": (
    <>
      <polygon points="16 5 22 12 16 19 16 5"></polygon>
      <line x1="8" y1="6" x2="8" y2="18"></line>
    </>
  ),
  "chevron-down": (
    <polyline points="6 9 12 15 18 9"></polyline>
  ),
  "chevron-up": (
    <polyline points="18 15 12 9 6 15"></polyline>
  ),
};
