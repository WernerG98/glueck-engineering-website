import { Link } from "react-router-dom";

export function Arrow({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
    </svg>
  );
}

// Textlink mit Pfeil: weiß, ohne Unterstrich
export default function ArrowLink({ to, children, className = "" }) {
  return (
    <Link to={to} className={`inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-accent-light ${className}`}>
      {children}
      <Arrow />
    </Link>
  );
}
