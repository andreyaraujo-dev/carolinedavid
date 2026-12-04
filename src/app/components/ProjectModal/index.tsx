import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router';
import { X } from 'lucide-react';
import type { Project } from '../../data/projects';
import { whatsappUrl, EMAIL } from '../../data/contact';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Fecha no Esc, trava a rolagem do fundo e põe o foco no botão de fechar.
  useEffect(() => {
    if (!project) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    // O overflow que a viewport obedece e o do elemento raiz, nao o do body:
    // com `html { height: 100% }` o body nao e o scroller, e travar o body
    // nao impediria o fundo de rolar atras do modal.
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    closeRef.current?.focus();

    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const wa = whatsappUrl();

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(20,10,16,0.92)] p-0 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Clicar fora fecha. É um botão de verdade para continuar acessível pelo teclado. */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar galeria"
            className="absolute inset-0 h-full w-full cursor-pointer bg-transparent"
          />

          {/*
            O painel tem altura limitada e vira uma coluna flex: o cabeçalho fica
            parado e só o corpo rola, dentro da moldura do modal.
          */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-titulo"
            className="relative flex max-h-full w-full max-w-5xl flex-col overflow-hidden border-brand-ink bg-brand-paper md:border-2"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div
              className="flex shrink-0 items-start justify-between gap-5 border-b-2 border-brand-ink p-6 md:px-8"
              style={{ background: project.modalBg }}
            >
              <div>
                <span
                  className="font-display block text-[11px] uppercase tracking-[0.18em] md:text-[13px]"
                  style={{ color: project.modalTagFg }}
                >
                  {project.tag}
                </span>
                <h2
                  id="modal-titulo"
                  className="font-display mt-2 text-[clamp(1.75rem,5vw,2.875rem)]"
                  style={{ color: project.modalFg }}
                >
                  {project.name}
                </h2>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Fechar galeria"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 bg-transparent"
                style={{ borderColor: project.modalFg, color: project.modalFg }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <p className="max-w-[62ch] px-6 pt-6 text-base leading-[1.55] text-brand-text md:px-8 md:text-[17px]">
                {project.blurb}
              </p>

              <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 md:px-8">
                {project.shots.map((shot) => (
                  <img
                    key={shot.src}
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="w-full border-2 border-brand-ink object-cover"
                  />
                ))}
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3.5 border-t-2 border-brand-ink bg-brand-paper px-6 py-5 md:px-8">
              {project.caseStudy && (
                <Link
                  to={`/case/${project.id}`}
                  onClick={onClose}
                  className="inline-flex min-h-11 items-center rounded-full bg-brand-ink px-7 text-[15px] font-bold text-brand-lime"
                >
                  Ver case completo →
                </Link>
              )}

              <a
                href={
                  wa ??
                  `mailto:${EMAIL}?subject=${encodeURIComponent(
                    `Quero algo como o projeto ${project.name}`,
                  )}`
                }
                {...(wa ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex min-h-11 items-center rounded-full bg-brand-magenta px-7 text-[15px] font-bold text-brand-paper"
              >
                Quero algo assim
              </a>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 items-center rounded-full border-2 border-brand-ink px-7 text-[15px] font-bold text-brand-ink"
              >
                Fechar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
