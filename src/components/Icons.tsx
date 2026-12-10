import React from 'react';

export const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const LinkedinIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const TechIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-4 h-4',
}) => {
  switch (name) {
    case 'FastAPI':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm.85 4.2L7.1 13.4h4.15l-.95 4.4 6.6-7.2h-4.2l.15-4.4z"
          />
        </svg>
      );

    case 'React.js':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'Python':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11.9 2.5C9 2.5 9.2 3.8 9.2 3.8l.01 1.9h3.9v.6H7.6S5 6 5 9.6c0 3.6 2.2 3.5 2.2 3.5h1.3v-1.7s-.07-2.2 2.15-2.2h3.7s2.1.03 2.1-2V4.7S16.8 2.5 11.9 2.5zm-1.6 1.3a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.1 21.5c2.9 0 2.7-1.3 2.7-1.3l-.01-1.9h-3.9v-.6h5.5S19 18 19 14.4c0-3.6-2.2-3.5-2.2-3.5h-1.3v1.7s.07 2.2-2.15 2.2h-3.7s-2.1-.03-2.1 2v2.5s-.35 2.2 4.55 2.2zm1.6-1.3a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z"
          />
        </svg>
      );

    case 'PostgreSQL':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
          <path d="M4.5 5.5v13c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-13" />
          <path d="M4.5 10c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
          <path d="M4.5 14.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
        </svg>
      );

    case 'Supabase':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 2.5L5.5 13.5h6l-1 8 8-11h-6l1-8z" />
        </svg>
      );

    case 'Docker':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="9" width="3" height="2.6" rx="0.4" />
          <rect x="8" y="9" width="3" height="2.6" rx="0.4" />
          <rect x="12" y="9" width="3" height="2.6" rx="0.4" />
          <rect x="8" y="5.5" width="3" height="2.6" rx="0.4" />
          <rect x="12" y="5.5" width="3" height="2.6" rx="0.4" />
          <path d="M2.5 13.5h15.2c1.4 0 2.6-.9 3.1-2.1.6.4 1.2.4 1.7.1-.3 2.8-2.4 7-7.7 7-5.8 0-10.1-1.9-12.3-5z" />
        </svg>
      );

    case 'TypeScript':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 10.5h4.5M9.75 10.5v6.5" />
          <path d="M17.2 11.4c-.35-.6-1-.9-1.7-.9-1 0-1.65.5-1.65 1.3 0 .85.7 1.15 1.75 1.45 1.1.3 1.75.7 1.75 1.65 0 .95-.75 1.6-1.9 1.6-.9 0-1.65-.35-2.05-1" />
        </svg>
      );

    case 'Next.js':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.5 16V8.5l8 9.5" />
          <path d="M15.5 8.5v4.5" />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z" />
        </svg>
      );

    case 'Linux VPS':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="6.5" rx="1.5" />
          <rect x="3" y="13.5" width="18" height="6.5" rx="1.5" />
          <circle cx="7" cy="7.25" r="0.8" fill="currentColor" />
          <circle cx="7" cy="16.75" r="0.8" fill="currentColor" />
          <path d="M11 7.25h6M11 16.75h6" />
        </svg>
      );

    case 'IoT Telemetry':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
          <path d="M9.5 3v3.5M14.5 3v3.5M9.5 17.5V21M14.5 17.5V21M3 9.5h3.5M3 14.5h3.5M17.5 9.5H21M17.5 14.5H21" />
        </svg>
      );

    case 'Laravel':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3l7.5 4.3v8.4L12 20l-7.5-4.3V7.3L12 3z" />
          <path d="M12 11.5L19.5 7.3M12 11.5v8.5M12 11.5L4.5 7.3" />
        </svg>
      );

    case 'Git / GitHub':
      return <GithubIcon className={className} />;

    case 'Figma':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6z" />
          <path d="M12 3h3a3 3 0 0 1 0 6h-3V3z" />
          <path d="M9 9h3v6H9a3 3 0 0 1 0-6z" />
          <circle cx="15" cy="12" r="3" />
          <path d="M9 15h3v3a3 3 0 0 1-3 3 3 3 0 0 1 0-6z" />
        </svg>
      );

    case 'REST APIs':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8 5.5c-1.5 0-2.5 1-2.5 2.5v2.2c0 1-.6 1.8-1.5 1.8.9 0 1.5.8 1.5 1.8V16c0 1.5 1 2.5 2.5 2.5" />
          <path d="M16 5.5c1.5 0 2.5 1 2.5 2.5v2.2c0 1 .6 1.8 1.5 1.8-.9 0-1.5.8-1.5 1.8V16c0 1.5-1 2.5-2.5 2.5" />
          <circle cx="9.5" cy="12" r="0.8" fill="currentColor" />
          <circle cx="12" cy="12" r="0.8" fill="currentColor" />
          <circle cx="14.5" cy="12" r="0.8" fill="currentColor" />
        </svg>
      );

    default:
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
};
