import { ArrowUp } from 'lucide-react';

export function Footer() {
  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-brand-ink py-10">
      <div className="wrap flex flex-wrap items-center justify-between gap-5">
        <span className="text-sm text-brand-on-dark">
          © {new Date().getFullYear()} Caroline David · Designer Gráfica
        </span>

        <div className="flex flex-wrap items-center gap-6">
          <span className="font-display text-sm tracking-[0.1em] text-brand-lime">
            FEITO À MÃO, NÃO POR TEMPLATE
          </span>

          <button
            type="button"
            onClick={toTop}
            className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border-2 border-brand-lime px-5 text-sm font-bold text-brand-lime transition-colors hover:bg-brand-lime hover:text-brand-ink"
          >
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            Voltar ao topo
          </button>
        </div>
      </div>
    </footer>
  );
}
