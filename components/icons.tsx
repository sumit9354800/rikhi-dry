/* Peacock feather motif + line icons (pure SVG, no icon library needed) */
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

/** Peacock feather: the brand motif. Colours come from CSS variables in globals.css. */
export function Feather(props: P) {
  return (
    <svg viewBox="0 0 80 200" aria-hidden="true" {...props}>
      <g fill="none" stroke="var(--f-barb)" strokeWidth="1.1" strokeLinecap="round" opacity=".75">
        <path d="M64.0 54.0Q68.5 52.0 73.0 54.0M63.6 59.9Q68.4 59.0 72.5 62.0M62.6 65.6Q67.5 65.8 71.0 69.7M60.8 71.0Q65.7 72.3 68.6 77.0M58.4 75.9Q63.1 78.2 65.3 83.6M55.4 80.0Q59.9 83.4 61.2 89.2M24.6 80.0Q23.2 85.9 18.8 89.2M21.6 75.9Q19.5 81.2 14.7 83.6M19.2 71.0Q16.3 75.7 11.4 77.0M17.4 65.6Q13.9 69.6 9.0 69.7M16.4 59.9Q12.3 62.9 7.5 62.0M16.0 54.0Q11.5 56.0 7.0 54.0M16.4 48.1Q11.6 49.0 7.5 46.0M17.4 42.4Q12.5 42.2 9.0 38.3M19.2 37.0Q14.3 35.7 11.4 31.0M21.6 32.1Q16.9 29.8 14.7 24.4M24.6 28.0Q20.1 24.6 18.8 18.8M28.0 24.6Q24.0 20.4 23.5 14.2M31.8 22.1Q28.4 17.1 28.7 10.8M35.8 20.5Q33.1 15.0 34.3 8.7M40.0 20.0Q38.0 14.0 40.0 8.0M44.2 20.5Q43.0 14.3 45.7 8.7M48.2 22.1Q47.9 15.7 51.3 10.8M52.0 24.6Q52.5 18.4 56.5 14.2M55.4 28.0Q56.8 22.1 61.2 18.8M58.4 32.1Q60.5 26.8 65.3 24.4M60.8 37.0Q63.7 32.3 68.6 31.0M62.6 42.4Q66.1 38.4 71.0 38.3M63.6 48.1Q67.7 45.1 72.5 46.0M40 92Q24.6 87 12.0 79M40 92Q55.4 87 68.0 79M40 98Q25.3 93 13.3 85M40 98Q54.7 93 66.7 85M40 104Q26.0 99 14.6 91M40 104Q54.0 99 65.4 91M40 110Q26.8 105 15.9 97M40 110Q53.2 105 64.1 97M40 116Q27.5 111 17.2 103M40 116Q52.5 111 62.8 103M40 122Q28.2 117 18.5 109M40 122Q51.8 117 61.5 109M40 128Q28.9 123 19.9 115M40 128Q51.1 123 60.1 115M40 134Q29.6 129 21.2 121M40 134Q50.4 129 58.8 121M40 140Q30.4 135 22.5 127M40 140Q49.6 135 57.5 127M40 146Q31.1 141 23.8 133M40 146Q48.9 141 56.2 133M40 152Q31.8 147 25.1 139M40 152Q48.2 147 54.9 139M40 158Q32.5 153 26.4 145M40 158Q47.5 153 53.6 145M40 164Q33.2 159 27.7 151M40 164Q46.8 159 52.3 151M40 170Q34.0 165 29.0 157M40 170Q46.0 165 51.0 157M40 176Q34.7 171 30.3 163M40 176Q45.3 171 49.7 163M40 182Q35.4 177 31.6 169M40 182Q44.6 177 48.4 169" />
      </g>
      <ellipse cx="40" cy="54" rx="25" ry="35" fill="var(--f-outer)" />
      <ellipse cx="40" cy="58" rx="17.5" ry="25" fill="var(--f-mid)" />
      <ellipse cx="40" cy="61" rx="11.5" ry="17" fill="var(--f-inner)" />
      <ellipse cx="40" cy="63" rx="5" ry="8" fill="var(--f-core)" />
      <path d="M40 198 C41 160 41 110 40 22" fill="none" stroke="var(--f-barb)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const I = {
  WhatsApp: (p: P) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35m-5.42 7.4a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41z" /></svg>
  ),
  Phone: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path {...line} d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>,
  Pin: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><g {...line}><path d="M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="10" r="2.5" /></g></svg>,
  Clock: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><g {...line}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></g></svg>,
  Bag: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><g {...line}><path d="M5 8h14l-1 13H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></g></svg>,
  Check: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path {...line} strokeWidth={2} d="M5 12.5l4.5 4.5L19 7.5" /></svg>,
  Star: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path fill="currentColor" d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" /></svg>,
  Arrow: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path {...line} d="M5 12h14M13 6l6 6-6 6" /></svg>,
  ArrowUpRight: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path {...line} d="M7 17L17 7M8 7h9v9" /></svg>,
  Close: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path {...line} d="M6 6l12 12M18 6L6 18" /></svg>,
  Plus: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path {...line} strokeWidth={2} d="M12 5v14M5 12h14" /></svg>,
  Minus: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path {...line} strokeWidth={2} d="M5 12h14" /></svg>,
  Insta: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><g {...line}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></g></svg>,
  Fb: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z" /></svg>,
  Sparkle: (p: P) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path fill="currentColor" d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" /></svg>,

  /* "Why us" icons (48 grid) */
  Quality: (p: P) => <svg viewBox="0 0 48 48" aria-hidden="true" {...p}><g {...line}><circle cx="24" cy="20" r="13" /><path d="M18 20l4 4 8-8M17 31l-4 12 6-3 4 5 1-7M31 31l4 12-6-3-4 5-1-7" /></g></svg>,
  Leaf: (p: P) => <svg viewBox="0 0 48 48" aria-hidden="true" {...p}><g {...line}><path d="M9 39C9 19 23 8 41 8c0 19-11 31-29 31z" /><path d="M9 39l20-20" /></g></svg>,
  Scale: (p: P) => <svg viewBox="0 0 48 48" aria-hidden="true" {...p}><g {...line}><path d="M24 7v33M14 40h20M9 13h30" /><path d="M9 13L3 26a6 6 0 0 0 12 0zM39 13l-6 13a6 6 0 0 0 12 0z" /></g></svg>,
  Boxes: (p: P) => <svg viewBox="0 0 48 48" aria-hidden="true" {...p}><g {...line}><rect x="5" y="25" width="17" height="15" rx="1" /><rect x="26" y="25" width="17" height="15" rx="1" /><rect x="15.5" y="8" width="17" height="15" rx="1" /></g></svg>,
  Truck: (p: P) => <svg viewBox="0 0 48 48" aria-hidden="true" {...p}><g {...line}><path d="M3 11h25v22H3zM28 18h9l8 9v6H28z" /><circle cx="12" cy="36" r="4" /><circle cx="36" cy="36" r="4" /></g></svg>,
  Family: (p: P) => <svg viewBox="0 0 48 48" aria-hidden="true" {...p}><g {...line}><path d="M5 22L24 7l19 15v19H5z" /><path d="M24 36s-8-4.6-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5.4-8 10-8 10z" /></g></svg>,
};
