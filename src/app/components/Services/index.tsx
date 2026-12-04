import { Reveal } from '../Reveal';

const SERVICES = [
  'Aumentar a percepção de valor do seu negócio',
  'Tornar sua comunicação mais profissional',
  'Fortalecer sua identidade visual',
  'Criar conexão com o público certo',
  'Gerar mais confiança e reconhecimento',
];

export function Services() {
  return (
    <section id="servicos" className="border-y-2 border-brand-ink bg-brand-pink py-20 md:py-22">
      <div className="wrap flex flex-wrap items-start gap-10 md:gap-14">
        <div className="flex-[1_1_360px] md:sticky md:top-28">
          <h2 className="font-display text-[clamp(2.5rem,6vw,4rem)] text-brand-ink">
            O que eu faço
            <br />
            pela sua marca
          </h2>
          <img
            src="/brand/simbolo.png"
            alt=""
            aria-hidden="true"
            className="mt-9 w-[120px] opacity-90"
          />
        </div>

        <ol className="m-0 min-w-0 flex-[999_1_420px] list-none p-0">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service}
              as="li"
              delay={index * 0.06}
              className={`flex items-baseline gap-5 border-t-2 border-brand-ink py-5 ${
                index === SERVICES.length - 1 ? 'border-b-2' : ''
              }`}
            >
              <span className="font-display min-w-[42px] text-[22px] text-brand-magenta">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-lg font-medium text-brand-ink md:text-[21px]">{service}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
