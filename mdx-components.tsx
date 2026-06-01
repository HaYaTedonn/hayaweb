import type { MDXComponents } from "mdx/types";
import Link from "next/link";

export function useMDXComponents(
  components: MDXComponents,
): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="mt-16 text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.1] first:mt-0">
        {children}
      </h1>
    ),
    h2: ({ children, id }) => (
      <h2
        id={id}
        className="mt-20 scroll-mt-32 text-balance text-2xl md:text-[2rem] font-medium tracking-tight leading-tight"
      >
        {children}
      </h2>
    ),
    h3: ({ children, id }) => (
      <h3
        id={id}
        className="mt-14 scroll-mt-32 text-xl md:text-2xl font-medium tracking-tight leading-snug"
      >
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="mt-6 text-base md:text-[17px] leading-[1.95] text-foreground/90">
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul className="mt-6 space-y-3 text-base leading-[1.85] text-foreground/90 [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.9em] [&>li]:before:h-px [&>li]:before:w-3.5 [&>li]:before:bg-foreground/40">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="mt-6 list-decimal space-y-3 pl-6 text-base leading-[1.85] text-foreground/90 marker:text-faint marker:font-mono marker:text-sm">
        {children}
      </ol>
    ),
    blockquote: ({ children }) => (
      <blockquote className="mt-10 border-l-2 border-foreground pl-6 text-lg md:text-xl font-medium leading-snug text-foreground">
        {children}
      </blockquote>
    ),
    a: ({ href, children }) => {
      const isExternal = href?.startsWith("http");
      const isInternal = href?.startsWith("/");
      if (isInternal && href) {
        return (
          <Link
            href={href}
            className="font-medium underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
          >
            {children}
          </Link>
        );
      }
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noreferrer" : undefined}
          className="font-medium underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
        >
          {children}
        </a>
      );
    },
    code: ({ children, className }) => {
      // Inline code (no language class from rehype-pretty-code)
      if (!className) {
        return (
          <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[0.92em] text-foreground">
            {children}
          </code>
        );
      }
      // Block code (handled by rehype-pretty-code)
      return <code className={className}>{children}</code>;
    },
    pre: ({ children, ...props }) => (
      <pre
        {...props}
        className="mt-8 overflow-x-auto rounded-lg border border-subtle bg-subtle/40 p-5 text-[13px] leading-relaxed [&_code]:bg-transparent [&_code]:p-0"
      >
        {children}
      </pre>
    ),
    hr: () => <hr className="my-16 border-subtle" />,
    img: ({ src, alt }) => (
      // biome-ignore lint/a11y/useAltText: alt is passed through
      <img
        src={typeof src === "string" ? src : ""}
        alt={alt ?? ""}
        className="mt-10 w-full rounded-sm border border-subtle"
      />
    ),
    table: ({ children }) => (
      <div className="mt-8 overflow-x-auto">
        <table className="w-full border-collapse text-sm">{children}</table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border-b border-foreground/20 px-4 py-3 text-left font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border-b border-subtle px-4 py-3">{children}</td>
    ),
    ...components,
  };
}
