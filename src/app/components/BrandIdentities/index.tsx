import { Reveal } from '../Reveal';
import { IDENTITIES, countLabel, type Project } from '../../data/projects';

interface BrandIdentitiesProps {
  onOpen: (project: Project) => void;
}

type CardTheme = { bg: string; title: string; body: string; cta: string };

/** Usado por qualquer identidade que ainda não tenha tema próprio aqui. */
const DEFAULT_THEME: CardTheme = {
  bg: 'bg-brand-paper',
  title: 'text-brand-ink',
  body: 'text-brand-text',
  cta: 'text-brand-magenta',
};

/** Cada marca alterna o lado da imagem principal, para a sequência não virar lista. */
const CARD_THEME: Record<string, CardTheme> = {
  aurea: {
    bg: 'bg-brand-paper',
    title: 'text-brand-ink',
    body: 'text-brand-text',
    cta: 'text-brand-magenta',
  },
  docie: {
    bg: 'bg-brand-orange',
    title: 'text-brand-paper',
    body: 'text-brand-on-orange',
    cta: 'text-brand-paper',
  },
  noma: {
    bg: 'bg-brand-paper',
    title: 'text-brand-ink',
    body: 'text-brand-text',
    cta: 'text-brand-magenta',
  },
};

export function BrandIdentities({ onOpen }: BrandIdentitiesProps) {
  return (
    <section id="trabalhos" className="bg-brand-paper pt-20 pb-10 md:pt-24">
      <div className="wrap">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(2.75rem,7vw,4.5rem)] text-brand-ink">
            Identidades
            <br />
            visuais
          </h2>
          <p className="max-w-[34ch] text-[17px] leading-[1.55] text-brand-text">
            Marcas construídas do zero: nome, símbolo, paleta, tipografia e aplicações. Clique para
            ver a marca inteira.
          </p>
        </Reveal>

        {IDENTITIES.map((project, index) => {
          const theme = CARD_THEME[project.id] ?? DEFAULT_THEME;
          const reversed = index % 2 === 1;
          const [cover, ...rest] = project.shots;

          // Sem nenhuma imagem não há card para montar.
          if (!cover) return null;

          return (
            <Reveal key={project.id} delay={0.05}>
              <button
                type="button"
                onClick={() => onOpen(project)}
                className={`group mb-7 block w-full border-2 border-brand-ink text-left transition-transform duration-500 hover:-translate-y-[7px] ${theme.bg}`}
              >
                <div className={`flex flex-wrap ${reversed ? 'flex-row-reverse' : ''}`}>
                  <div className="h-64 flex-[1_1_440px] overflow-hidden md:h-[420px]">
                    <img
                      src={cover.src}
                      alt={cover.alt}
                      loading="lazy"
                      className="card-zoom h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-[1_1_300px]">
                    {rest.slice(0, 2).map((shot) => (
                      <img
                        key={shot.src}
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        className="h-64 w-full min-w-0 flex-1 object-cover md:h-[420px]"
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-6 border-t-2 border-brand-ink px-6 py-7 md:px-8">
                  <div>
                    <span className={`font-display block text-3xl md:text-[38px] ${theme.title}`}>
                      {project.name}
                    </span>
                    <span className={`mt-2 block max-w-[52ch] text-base ${theme.body}`}>
                      {project.teaser}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.palette?.map((color) => (
                      <span
                        key={color}
                        className="inline-block h-6 w-6 rounded-full border border-brand-ink"
                        style={{ background: color }}
                      />
                    ))}
                    <span className={`font-display ml-3 text-[17px] ${theme.cta}`}>
                      {countLabel(project)} →
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
