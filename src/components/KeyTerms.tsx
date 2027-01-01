import { splitKeyTerms } from '../data/selectedWork';

/** Renders copy with its [[key terms]] marked in blue. */
export default function KeyTerms({ text }: { text: string }) {
  return (
    <>
      {splitKeyTerms(text).map((part, i) =>
        part.key ? <mark key={i}>{part.text}</mark> : <span key={i}>{part.text}</span>,
      )}
    </>
  );
}
