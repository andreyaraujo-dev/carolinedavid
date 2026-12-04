import { Reveal } from '../Reveal';

export function Approach() {
  return (
    <section id="sobre" className="bg-brand-paper py-20 md:py-24">
      <Reveal className="wrap flex flex-wrap items-start gap-10 md:gap-16">
        <div className="flex-[1_1_300px]">
          <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-brand-magenta">
            Minha abordagem
          </p>
          <div className="mt-6 rotate-[-1.5deg] border-2 border-brand-ink bg-brand-lime p-6">
            <p className="font-display text-2xl leading-[1.15] text-brand-ink md:text-[26px]">
              Nenhum projeto começa no Illustrator. Começa numa conversa.
            </p>
          </div>
        </div>

        <div className="min-w-0 flex-[999_1_460px]">
          <p className="text-xl leading-[1.5] text-brand-ink md:text-[26px]">
            Desde os meus 18 anos a criatividade esteve presente na minha vida. Foi através do
            design que encontrei uma forma de transformar ideias em comunicação visual, unindo{' '}
            <strong className="text-brand-magenta">estética, estratégia e propósito</strong>.
          </p>
          <p className="mt-7 text-[17px] leading-[1.6] text-brand-text md:text-lg">
            Cada projeto é único. Antes de iniciar qualquer criação, busco compreender a essência da
            marca, seus objetivos e a mensagem que deseja transmitir. É por isso que nenhuma das
            marcas aqui em cima se parece com a outra.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
