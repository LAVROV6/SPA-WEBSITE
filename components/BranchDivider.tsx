// Signature motif: a single continuous line, like a stem with two leaves.
// Reused across the site as a section divider and as the booking confirmation mark.
export default function BranchDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 32"
      className={`branch-divider ${className}`}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M4 16 C 60 16, 60 4, 100 4 C 130 4, 130 16, 120 16 C 130 16, 130 28, 100 28 C 60 28, 60 16, 4 16 C 60 16, 60 16, 236 16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
