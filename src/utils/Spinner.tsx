interface SpinnerProps {
  className?: string;
}

export function Spinner({ className = "h-8 w-8 border-4 text-blue-600" }: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`inline-block animate-spin rounded-full border-solid border-current border-t-transparent ${className}`}
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}
