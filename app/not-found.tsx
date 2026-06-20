import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4">
      <div className="text-center">
        <p className="text-amber-400 font-mono text-sm font-medium mb-3 tracking-widest">404</p>
        <h1 className="text-3xl font-bold text-white mb-2">Page not found</h1>
        <p className="text-zinc-500 text-sm max-w-xs mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <Link
        href="/"
        className="px-6 py-3 bg-amber-400 text-zinc-900 font-semibold rounded-xl hover:bg-amber-300 transition-colors text-sm"
      >
        Back to Browse
      </Link>
    </div>
  );
}
