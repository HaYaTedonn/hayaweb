export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-inverse focus:outline-none focus:ring-2 focus:ring-foreground/40 focus:ring-offset-2"
    >
      メインコンテンツへスキップ
    </a>
  );
}
