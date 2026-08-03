/**
 * Pixel social icons: 24x24 pixel-bordered box with a brand initial.
 * Replaces the previous tabler stroke icons to match the retro pixel theme.
 */
const socialIcons = {
  Github: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">G</text>
  </svg>`,
  Facebook: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">F</text>
  </svg>`,
  Instagram: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">I</text>
  </svg>`,
  LinkedIn: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">L</text>
  </svg>`,
  Mail: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">M</text>
  </svg>`,
  Twitter: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">T</text>
  </svg>`,
  Twitch: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">T</text>
  </svg>`,
  YouTube: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">Y</text>
  </svg>`,
  WhatsApp: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">W</text>
  </svg>`,
  Snapchat: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">S</text>
  </svg>`,
  Pinterest: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">P</text>
  </svg>`,
  TikTok: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">T</text>
  </svg>`,
  CodePen: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">C</text>
  </svg>`,
  Discord: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">D</text>
  </svg>`,
  GitLab: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">G</text>
  </svg>`,
  Reddit: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">R</text>
  </svg>`,
  Skype: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">S</text>
  </svg>`,
  Steam: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">S</text>
  </svg>`,
  Telegram: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">T</text>
  </svg>`,
  Mastodon: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M2 4h2v16H2zM4 2h16v2H4zM20 4h2v16h-2zM4 20h16v2H4z"></path>
    <text x="12" y="16" text-anchor="middle" font-size="13">M</text>
  </svg>`,
};

export default socialIcons;
