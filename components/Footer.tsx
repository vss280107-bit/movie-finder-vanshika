export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 mt-16 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-zinc-500 text-sm">
          Built for Jeevan — Vanshika Saxena
        </p>
        <div className="flex items-center gap-2 text-zinc-600 text-xs">
          <span>Powered by</span>
          <a
            href="https://www.themoviedb.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 transition-colors"
          >
            TMDB
          </a>
        </div>
      </div>
    </footer>
  );
}
