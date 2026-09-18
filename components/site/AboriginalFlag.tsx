/**
 * The Australian Aboriginal flag, drawn as a crisp vector so it stays sharp
 * at any size and screen density.
 *
 * Geometry follows the proclaimed design: proportions 2:3, black above and
 * red below in equal halves, and a yellow disc centred on the flag with a
 * diameter of half the flag's height. Colours are the official references
 * converted to screen values: red PANTONE 179 C, yellow PANTONE 123 C.
 *
 * Copyright in the flag has been held by the Commonwealth since January 2022
 * and it may be reproduced on websites without permission, provided it is
 * shown respectfully and unaltered. Designed by Harold Thomas.
 *
 * The Torres Strait Islander flag is NOT drawn here: its copyright is held by
 * the Torres Strait Island Regional Council, which requires permission to
 * reproduce it. Add it beside this one once permission and official artwork
 * are received — see docs/ROADMAP.md.
 */
export function AboriginalFlag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 200"
      role="img"
      aria-label="Australian Aboriginal flag"
      className={className}
    >
      <rect width="300" height="100" fill="#000000" />
      <rect y="100" width="300" height="100" fill="#E03C31" />
      <circle cx="150" cy="100" r="50" fill="#FFC72C" />
    </svg>
  );
}
