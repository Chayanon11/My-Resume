import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-[11px] tracking-widest text-soft">
        ERROR 404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-main">
        Case file not found
      </h1>
      <p className="mt-2 max-w-sm text-sm text-muted">
        This route isn&apos;t part of the system. Head back to the main resume.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-(--radius-sm) bg-invert px-5 py-2.5 text-xs font-medium text-invert-text transition-opacity hover:opacity-90"
      >
        ← Back home
      </Link>
    </div>
  );
}
