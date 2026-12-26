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
      <rect x="3" y="8" width="18" height="13" rx="2"></rect>
      <rect x="2" y="4" width="20" height="4" rx="1"></rect>
      <line x1="12" y1="4" x2="12" y2="21"></line>
      <path d="M12 4c-1.5 0-3-1-3-2.2S10.2 0 12 4z"></path>
      <path d="M12 4c1.5 0 3-1 3-2.2S13.8 0 12 4z"></path>
    </>
  ),
  snowflake: (
    <>
      <line x1="12" y1="2.5" x2="12" y2="21.5"></line>
      <line x1="3.8" y1="7.2" x2="20.2" y2="16.8"></line>
      <line x1="3.8" y1="16.8" x2="20.2" y2="7.2"></line>
      <path d="M12 2.5l-1.7 1.7M12 2.5l1.7 1.7M12 21.5l-1.7-1.7M12 21.5l1.7-1.7"></path>
      <path d="M20.2 7.2l-2.3.4M20.2 7.2l-.4-2.3M3.8 16.8l2.3-.4M3.8 16.8l.4 2.3"></path>
      <path d="M3.8 7.2l.4 2.3M3.8 7.2l2.3-.4M20.2 16.8l-.4-2.3M20.2 16.8l-2.3.4"></path>
      <circle cx="12" cy="12" r="1.4"></circle>
    </>
  ),
  sparkle: (
    <path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1z"></path>
  ),
  tree: (
    <>
      <path d="M12 2.5L15.5 8h-7z"></path>
      <path d="M12 6.5L16.5 13h-9z"></path>
      <path d="M12 11L17.5 18.5h-11z"></path>
      <line x1="12" y1="18.5" x2="12" y2="21.5"></line>
    </>
  ),
  key: (
    <>
      <circle cx="12" cy="6.5" r="3.5"></circle>
      <line x1="12" y1="10" x2="12" y2="21.5"></line>
      <line x1="12" y1="14.5" x2="15.5" y2="14.5"></line>
      <line x1="12" y1="18" x2="14.5" y2="18"></line>
    </>
  ),
  cat: (
    <>
      <path d="M6 8L4.8 3.4L8.6 6"></path>
      <path d="M18 8L19.2 3.4L15.4 6"></path>
      <circle cx="12" cy="13" r="7"></circle>
      <circle cx="9.4" cy="12.4" r="0.4" fill="currentColor"></circle>
      <circle cx="14.6" cy="12.4" r="0.4" fill="currentColor"></circle>
      <path d="M11 15.6l1 1l1-1"></path>
      <line x1="2.5" y1="13" x2="5.6" y2="12.6"></line>
      <line x1="2.5" y1="15.2" x2="5.6" y2="14.6"></line>
      <line x1="21.5" y1="13" x2="18.4" y2="12.6"></line>
      <line x1="21.5" y1="15.2" x2="18.4" y2="14.6"></line>
    </>
  ),
  headphones: (
    <>
      <path d="M4 15v-3a8 8 0 0 1 16 0v3"></path>
      <rect x="2.5" y="14" width="4.5" height="6.5" rx="2"></rect>
      <rect x="17" y="14" width="4.5" height="6.5" rx="2"></rect>
    </>
  ),
  crane: (
    <>
      <path d="M12 4l6 5.5l-6 3l-6-3z"></path>
      <path d="M6 9.5L3 6.5"></path>
      <path d="M3 6.5l1.8-.4l-.4 1.8z" fill="currentColor"></path>
      <path d="M18 9.5l3 3"></path>
      <path d="M12 12.5v4"></path>
      <path d="M12 16.5l-2.5 4M12 16.5l2.5 4"></path>
    </>
  ),
  ticket: (
    <>
      <path d="M4 8a2 2 0 0 0 2-2h12a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H6a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"></path>
      <line x1="12" y1="6" x2="12" y2="18" stroke-dasharray="2 2"></line>
    </>
  ),
  moon: (
    <path d="M20.4 13.4A8.5 8.5 0 1 1 10.6 3.6a6.8 6.8 0 0 0 9.8 9.8z"></path>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2"></rect>
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"></path>
      <circle cx="12" cy="15.5" r="1.3" fill="currentColor"></circle>
    </>
  ),
  trophy: (
    <>
      <path d="M7 4h10v5a5 5 0 0 1-10 0z"></path>
      <path d="M7 5H4.5a2.5 2.5 0 0 0 2.6 3.5"></path>
      <path d="M17 5h2.5a2.5 2.5 0 0 1-2.6 3.5"></path>
      <line x1="12" y1="14" x2="12" y2="17"></line>
      <path d="M8.5 20h7l-1-3h-5z"></path>
    </>
  ),
  cake: (
    <>
      <path d="M4 12h16v8H4z"></path>
      <path d="M4 16c1.5 1.5 3.5 1.5 5 0s3.5-1.5 5 0 3.5 1.5 5 0"></path>
      <line x1="8" y1="12" x2="8" y2="9"></line>
      <line x1="12" y1="12" x2="12" y2="9"></line>
      <line x1="16" y1="12" x2="16" y2="9"></line>
      <circle cx="8" cy="8" r="0.7" fill="currentColor"></circle>
      <circle cx="12" cy="8" r="0.7" fill="currentColor"></circle>
      <circle cx="16" cy="8" r="0.7" fill="currentColor"></circle>
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.9c0-.6-.3-1-.6-1.4c-.3-.4-.6-.8-.6-1.4c0-1 .8-1.8 1.9-1.8H17a4 4 0 0 0 4-4c0-4.1-4-7.5-9-7.5z"></path>
      <circle cx="7.5" cy="11" r="1.1" fill="currentColor"></circle>
      <circle cx="11" cy="7.5" r="1.1" fill="currentColor"></circle>
      <circle cx="15.5" cy="8.5" r="1.1" fill="currentColor"></circle>
    </>
  ),
  phone: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5"></rect>
      <line x1="10.5" y1="18.5" x2="13.5" y2="18.5"></line>
    </>
  ),
  scarf: (
    <>
      <path d="M5 6c2 2 5 3 7 3s5-1 7-3"></path>
      <path d="M5 6v4c2 2 5 3 7 3s5-1 7-3V6"></path>
      <path d="M9 12.5V20l-2 1.5"></path>
      <path d="M15 12.5V20l2 1.5"></path>
    </>
  ),
  chocolate: (
    <>
      <rect x="4.5" y="7" width="15" height="10" rx="1.5"></rect>
      <line x1="9.5" y1="7" x2="9.5" y2="17"></line>
      <line x1="14.5" y1="7" x2="14.5" y2="17"></line>
      <line x1="4.5" y1="12" x2="19.5" y2="12"></line>
    </>
  ),
  lightning: (
    <path d="M13 2L4.5 13.5H11L9.5 22L19 9.5h-6.5z"></path>
  ),
  star: (
    <path d="M12 2.5l2.9 6.3l6.9.8l-5.1 4.7l1.4 6.8L12 17.7l-6.1 3.4l1.4-6.8L2.2 9.6l6.9-.8z"></path>
  ),
  play: (
    <polygon points="7 4.5 20 12 7 19.5"></polygon>
  ),
  pause: (
    <>
      <rect x="7" y="4.5" width="3.4" height="15" rx="1"></rect>
      <rect x="13.6" y="4.5" width="3.4" height="15" rx="1"></rect>
    </>
  ),
  "skip-back": (
    <>
      <polygon points="18 5 8 12 18 19"></polygon>
      <line x1="6" y1="5" x2="6" y2="19"></line>
    </>
  ),
  "skip-forward": (
    <>
      <polygon points="6 5 16 12 6 19"></polygon>
      <line x1="18" y1="5" x2="18" y2="19"></line>
    </>
  ),
  "chevron-down": (
    <polyline points="6 9 12 15 18 9"></polyline>
  ),
  "chevron-up": (
    <polyline points="18 15 12 9 6 15"></polyline>
  ),
};
