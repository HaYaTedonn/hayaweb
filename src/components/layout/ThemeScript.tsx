// FOUC prevention: set data-theme BEFORE React hydrates.
// This runs synchronously in <head>.
const themeScript = `(function(){try{var k='hayaweb-theme',s=localStorage.getItem(k),t=s==='dark'||s==='light'?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;

export function ThemeScript() {
  return (
    <script
      // biome-ignore lint/security/noDangerouslySetInnerHtml: required to prevent FOUC before hydration
      dangerouslySetInnerHTML={{ __html: themeScript }}
    />
  );
}
