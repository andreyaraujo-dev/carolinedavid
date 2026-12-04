import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_ITEMS = [
  { id: 'trabalhos', label: 'Trabalhos' },
  { id: 'social', label: 'Social media' },
  { id: 'sobre', label: 'Sobre' },
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-brand-ink bg-brand-paper">
      <nav className="wrap flex items-center justify-between gap-5 py-4" aria-label="Principal">
        <a href="#topo" className="shrink-0" aria-label="Caroline David, início">
          <img
            src="/brand/logo-horizontal.png"
            alt="Caroline David, designer"
            className="h-7 w-auto md:h-[34px]"
          />
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className="text-[15px] font-medium text-brand-ink transition-colors hover:text-brand-magenta"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => go('contato')}
            className="min-h-11 rounded-full bg-brand-magenta px-6 text-[15px] font-bold text-brand-paper transition-transform duration-300 hover:-translate-y-0.5"
          >
            Vamos conversar
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-brand-ink bg-brand-lime text-brand-ink md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t-2 border-brand-ink bg-brand-paper md:hidden"
          >
            <div className="wrap flex flex-col gap-1 py-3">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className="min-h-11 text-left text-lg font-medium text-brand-ink"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => go('contato')}
                className="mt-2 min-h-11 rounded-full bg-brand-magenta px-6 font-bold text-brand-paper"
              >
                Vamos conversar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
