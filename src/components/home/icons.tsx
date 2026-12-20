// Inline stroke icons. Decorative: hidden from assistive tech.
type P = { size?: number; className?: string };
const base = (size: number) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true,
});
export const PinIcon = ({ size = 26, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const PenIcon = ({ size = 26, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" /><path d="M14 7l3 3" /></svg>
);
export const ChatIcon = ({ size = 26, className }: P) => (
  <svg {...base(size)} className={className}><path d="M5 5h14v10H10l-5 4V5z" /><path d="M9 9h6M9 12h4" /></svg>
);
export const GlassIcon = ({ size = 26, className }: P) => (
  <svg {...base(size)} className={className}><path d="M7 3h10l-1 6a4 4 0 0 1-8 0L7 3z" /><path d="M12 13v7M8.5 20h7" /></svg>
);
export const CheckIcon = ({ size = 20, className }: P) => (
  <svg {...base(size)} strokeWidth={2.4} className={className}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const WhatsAppIcon = ({ size = 22, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M4 20l1.4-4.2A8 8 0 1 1 8.5 19L4 20z" /></svg>
);
export const ChevronIcon = ({ size = 20, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M6 9l6 6 6-6" /></svg>
);
