/** Visible stand-in for a fact the owner still has to supply. Pages showing one stay noindex (see lib/owner.ts). */
export function Placeholder({ need, block }: { need: string; block?: boolean }) {
  return (
    <span className={`placeholder${block ? ' placeholder--block' : ''}`} role="note">
      Needed from Alex: {need}
    </span>
  );
}
