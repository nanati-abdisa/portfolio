/**
 * Authentic monochrome technology logos rendered strictly in currentColor
 * so every mark inherits the portfolio's soft turquoise / light cyan / white
 * color system with zero off-palette accent colors.
 */
export function TechLogo({ id }) {
  switch (id) {
    case "html5":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M3 2l1.64 18.23L12 22l7.36-1.77L21 2H3zm14.31 5.93l-.22 2.41H9.17l.2 2.24h7.52l-.58 6.46-4.31 1.2-4.31-1.2-.29-3.31h2.25l.15 1.68 2.2.59 2.2-.59.23-2.55H7.22l-.57-6.93h10.66z" />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M3 2l1.64 18.23L12 22l7.36-1.77L21 2H3zm14.23 5.93l-.19 2.22-4.88 2.09h4.69l-.54 6.26L12 19.74l-4.31-1.24-.29-3.17h2.23l.15 1.56 2.22.6 2.22-.6.25-2.51H7.12l-.19-2.18 5.23-2.17H6.74l-.19-2.1h10.68z" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M3 3h18v18H3V3zm10.22 13.78c.37.65.94 1.12 2.02 1.12.92 0 1.5-.45 1.5-1.08 0-.75-.6-1.02-1.6-1.46l-.55-.24c-1.59-.68-2.64-1.52-2.64-3.31 0-1.65 1.26-2.9 3.22-2.9 1.4 0 2.4.49 3.12 1.76l-1.71 1.1c-.38-.68-.78-.94-1.41-.94-.64 0-1.05.41-1.05.94 0 .66.41.93 1.35 1.34l.55.24c1.87.8 2.93 1.62 2.93 3.45 0 1.98-1.55 3.06-3.64 3.06-2.04 0-3.36-.97-4-2.25l1.89-.83zm-4.18.14c.28.5.54.92 1.16.92.59 0 .97-.23.97-1.13v-6.1h2.25v6.13c0 1.86-1.09 2.71-2.68 2.71-1.44 0-2.27-.75-2.7-1.65l1-.88z" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 1.8L3 7v10l9 5.2 9-5.2V7l-9-5.2zm0 2.3l7 4.05v8.1l-7 4.05-7-4.05v-8.1L12 4.1zm-1.1 4.4v5.75c0 .73-.38 1.07-.98 1.07-.37 0-.69-.13-.95-.34l-.92 1.24c.48.4 1.15.65 1.94.65 1.54 0 2.66-.89 2.66-2.6V8.5H10.9zm4.32 0c-1.57 0-2.48.86-2.48 2.13 0 1.22.76 1.75 2.13 2.09l.77.19c.68.17.95.36.95.77 0 .45-.42.73-1.08.73-.76 0-1.3-.27-1.69-.7l-1.07 1.13c.57.69 1.48 1.13 2.75 1.13 1.76 0 2.86-.86 2.86-2.25 0-1.15-.67-1.78-2.06-2.12l-.78-.19c-.74-.18-1.01-.34-1.01-.72 0-.42.36-.66.96-.66.62 0 1.08.2 1.44.57l1.02-1.1c-.55-.54-1.31-.8-2.71-.8z" />
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="11" ry="6.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <text
            x="12"
            y="14.4"
            textAnchor="middle"
            fontSize="7.4"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="system-ui, sans-serif"
            fill="currentColor"
          >
            php
          </text>
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10.5 3.5c1.5 1.8-1.5 2.8 0 4.5" />
          <path d="M14 2.5c1.5 1.8-1.5 2.8 0 4.5" />
          <path d="M5.5 10h11v4.2a4.8 4.8 0 0 1-4.8 4.8h-1.4a4.8 4.8 0 0 1-4.8-4.8V10z" />
          <path d="M16.5 11.2h1.6a2.1 2.1 0 0 1 0 4.2h-1.8" />
          <path d="M4.5 21h14" />
        </svg>
      );
    case "springboot":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5z" />
          <path d="M12 7v4.5" />
          <path d="M8.8 9.2a4.5 4.5 0 1 0 6.4 0" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" />
          <path d="M4.5 12v6.2c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" />
          <path d="M15.2 10.6l.9-.9.9.9" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4.2c-3.4-1.3-7.6.2-8.2 4.2-.5 3.3 1.4 6.1 3.7 6.8" />
          <path d="M12 4.2c3.4-1.3 7.6.2 8.2 4.2.5 3.3-1.4 6.1-3.7 6.8" />
          <path d="M8.5 7.8c-.4 3.5.3 7.4 2.1 10.4.6 1 1.2 2.4 2.2 2.4 1.3 0 1.5-1.9 1.5-3.4V13" />
          <circle cx="9.6" cy="9.4" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="14.4" cy="9.4" r="0.7" fill="currentColor" stroke="none" />
          <path d="M10.5 13c1 .7 2 .7 3 0" />
        </svg>
      );
    case "n8n":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="5" cy="12" r="2.2" />
          <circle cx="12" cy="7" r="2.2" />
          <circle cx="12" cy="17" r="2.2" />
          <circle cx="19" cy="12" r="2.2" />
          <path d="M7 10.7l3.1-2.3" />
          <path d="M7 13.3l3.1 2.3" />
          <path d="M14 8.4l3.1 2.3" />
          <path d="M14 15.6l3.1-2.3" />
        </svg>
      );
    case "lovable":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 20.6l-1.35-1.23C5.6 14.8 2.4 11.9 2.4 8.3A5.1 5.1 0 0 1 7.5 3.2c1.7 0 3.34.8 4.5 2.08A6.03 6.03 0 0 1 16.5 3.2a5.1 5.1 0 0 1 5.1 5.1c0 3.6-3.2 6.5-8.25 11.07L12 20.6z" />
        </svg>
      );
    case "openai":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3.2a4.1 4.1 0 0 1 3.7 2.35 4.1 4.1 0 0 1 4.45 4.85 4.1 4.1 0 0 1-.82 5.45 4.1 4.1 0 0 1-3.63 5.25 4.1 4.1 0 0 1-7.4-1.35 4.1 4.1 0 0 1-4.45-4.85 4.1 4.1 0 0 1 .82-5.45A4.1 4.1 0 0 1 8.3 4.2 4.1 4.1 0 0 1 12 3.2z" />
          <polygon points="12,8.4 15.1,10.2 15.1,13.8 12,15.6 8.9,13.8 8.9,10.2" />
        </svg>
      );
    case "gemini":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C12 7.8 16.2 12 22 12c-5.8 0-10 4.2-10 10 0-5.8-4.2-10-10-10 5.8 0 10-4.2 10-10z" />
        </svg>
      );
    case "apis":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 7l-4 5 4 5" />
          <path d="M16 7l4 5-4 5" />
          <path d="M13.5 5l-3 14" />
        </svg>
      );
  }
}
