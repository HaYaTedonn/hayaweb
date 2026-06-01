import { Fragment } from "react";

/**
 * Phrase-aware line wrapping for headings.
 *
 * Splits text on "\n" (used in the dictionary as a *preferred* break point —
 * a 文節 / clause boundary) and renders each clause as an inline-block. The
 * browser then prefers to break between clauses and only ever breaks *inside*
 * a clause when a single clause is wider than the line. The result reads well
 * at every viewport width without hard-coding a break position: wide screens
 * keep it on one line, narrow screens stack clause-by-clause — no awkward
 * mid-phrase wraps.
 *
 * For non-CJK text (English) a normal space is inserted between clauses so the
 * words stay readable; for CJK text the clauses sit flush, as Japanese has no
 * inter-word spacing.
 */
const HAS_CJK = /[぀-ヿ㐀-鿿ｦ-ﾟ]/;

export function Phrases({ text }: { text: string }) {
  const parts = text.split("\n");
  if (parts.length === 1) return <>{text}</>;
  const cjk = HAS_CJK.test(text);
  return (
    <>
      {parts.map((part, i) => (
        // Order is stable (a fixed split of a constant string), so index keys are safe here.
        // biome-ignore lint/suspicious/noArrayIndexKey: phrase order is stable
        <Fragment key={`${i}-${part}`}>
          {i > 0 && !cjk ? " " : null}
          <span className="inline-block">{part}</span>
        </Fragment>
      ))}
    </>
  );
}
