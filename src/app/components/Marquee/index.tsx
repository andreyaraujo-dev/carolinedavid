const ITEMS = [
  'IDENTIDADE VISUAL',
  'SOCIAL MEDIA',
  'BRANDING',
  'EMBALAGEM',
  'DIREÇÃO DE ARTE',
  'NAMING',
];

const line = ITEMS.join(' ✦ ') + ' ✦';

export function Marquee() {
  return (
    <div
      className="overflow-hidden border-b-2 border-brand-ink bg-brand-lime py-4"
      aria-hidden="true"
    >
      <div className="marquee-track font-display text-xl text-brand-ink md:text-[28px]">
        <span>{line}</span>
        <span>{line}</span>
      </div>
    </div>
  );
}
