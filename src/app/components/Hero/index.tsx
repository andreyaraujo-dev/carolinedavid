import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface HeroProps {
  onContactClick: () => void;
  onWorkClick: () => void;
}

export function Hero({ onContactClick, onWorkClick }: HeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  // Parallax discreto: a foto desliza dentro da moldura conforme a página rola.
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section id="topo" className="border-b-2 border-brand-ink bg-brand-paper">
      <div className="wrap flex flex-col items-end gap-14 pt-16 md:flex-row md:pt-[72px]">
        <motion.div
          className="min-w-0 flex-[999_1_520px] pb-12 md:pb-[72px]"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p className="mb-7 text-[13px] font-bold uppercase tracking-[0.22em] text-brand-magenta">
            Caroline David · Designer Gráfica
          </p>

          <h1 className="font-display text-[clamp(3rem,9vw,6rem)] text-brand-ink">
            A imagem fala
            <br />
            antes do
            <br />
            <span className="text-brand-magenta">texto.</span>
          </h1>

          <p className="mt-8 max-w-[30ch] text-lg leading-[1.45] text-brand-text md:text-[22px]">
            O design é o convite. Eu crio identidades visuais e conteúdo que fazem a sua marca ser
            lembrada.
          </p>

          <div className="mt-10 flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex min-h-11 items-center rounded-full bg-brand-ink px-8 text-[15px] font-bold text-brand-lime transition-transform duration-300 hover:-translate-y-0.5"
            >
              Começar um projeto
            </button>
            <button
              type="button"
              onClick={onWorkClick}
              className="inline-flex min-h-11 items-center rounded-full border-2 border-brand-ink px-8 text-[15px] font-bold text-brand-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              Ver trabalhos ↓
            </button>
          </div>
        </motion.div>

        {/* O padding inferior é o que separa a foto da faixa rolante abaixo. */}
        <motion.div
          className="w-full flex-[1_1_400px] pb-12 md:pb-[72px]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div ref={ref} className="relative">
            {/* Bloco de cor deslocado atrás da foto, no lugar de uma sombra. */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 bg-brand-magenta md:translate-x-5 md:translate-y-5" />

            <div className="relative h-[420px] overflow-hidden border-2 border-brand-ink md:h-[560px]">
              {/*
                A foto é uma selfie aberta: o `scale` aproxima o rosto e o
                `object-position` escolhe que parte do quadro fica no centro.
              */}
              <motion.img
                src="/caroline.jpg"
                alt="Caroline David"
                style={{ y, scale: 1.55 }}
                className="h-full w-full object-cover object-[37%_46%]"
              />
            </div>

            <div className="absolute bottom-10 -left-3 rotate-[-7deg] rounded-full border-2 border-brand-ink bg-brand-lime px-5 py-3 md:-left-8">
              <span className="font-display text-sm text-brand-ink md:text-[17px]">
                desde os 18 criando ✦
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
