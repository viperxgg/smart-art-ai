import Link from "next/link";

type ElinBylineProps = {
  className?: string;
};

export function ElinByline({ className = "" }: ElinBylineProps) {
  return (
    <Link
      href="/om-oss"
      className={`inline-flex min-h-11 items-center text-xs font-medium text-ink-soft underline underline-offset-4 transition hover:text-wine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine ${className}`}
    >
      Om Elins val
    </Link>
  );
}
