import { Reveal } from '../Reveal';
import { AREAS, areaCount, countLabel, type Project } from '../../data/projects';

interface SocialMediaProps {
  onOpen: (project: Project) => void;
}

/** Card em pé, com uma segunda peça sobreposta saindo pelo canto. */
function StackedCard({
  project,
  onOpen,
  tilt,
}: {
  project: Project;
  onOpen: (p: Project) => void;
  tilt: number;
}) {
  const [cover, second] = project.shots;

  if (!cover) return null;

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group block w-full text-left transition-transform duration-500 hover:-translate-y-[7px]"
    >
      <div className="relative pr-4 pb-4">
        <div className="overflow-hidden border-2 border-brand-lime">
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            className="card-zoom aspect-4/5 w-full object-cover"
          />
        </div>

        {second && (
          <img
            src={second.src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="card-float absolute right-0 bottom-0 aspect-4/5 w-[46%] border-2 border-brand-lime object-cover"
            style={{ transform: `rotate(${tilt}deg)` }}
          />
        )}
      </div>

      <span className="font-display mt-3.5 block text-2xl text-brand-paper">{project.name}</span>
      <span className="mt-1.5 block text-sm leading-[1.5] text-brand-on-dark">
        {project.teaser}
      </span>
      <span className="font-display mt-2.5 block text-sm text-brand-lime">
        {countLabel(project)} →
      </span>
    </button>
  );
}

/** Card largo, usado quando a área tem um projeto só. */
function WideCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  const strip = project.shots.slice(0, 3);

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group block w-full text-left transition-transform duration-500 hover:-translate-y-[7px]"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {strip.map((shot) => (
          <div key={shot.src} className="min-w-0 overflow-hidden border-2 border-brand-lime">
            <img
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              className="card-zoom aspect-4/5 w-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
        <div>
          <span className="font-display block text-[30px] text-brand-paper">{project.name}</span>
          <span className="mt-1.5 block max-w-[44ch] text-[15px] text-brand-on-dark">
            {project.teaser}
          </span>
        </div>
        <span className="font-display shrink-0 text-[15px] text-brand-lime">
          {countLabel(project)} →
        </span>
      </div>
    </button>
  );
}

export function SocialMedia({ onOpen }: SocialMediaProps) {
  return (
    <section id="social" className="mt-14 bg-brand-ink py-20 md:py-24">
      <div className="wrap">
        <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(2.75rem,7vw,4.5rem)] text-brand-lime">
            Social media
          </h2>
          <p className="max-w-[32ch] text-[17px] leading-[1.55] text-brand-pink">
            Cada setor fala uma língua. Agrupei os trabalhos pelo tipo de público que eles precisam
            convencer.
          </p>
        </Reveal>

        {AREAS.map((area) => {
          const single = area.projects.length === 1;

          return (
            <div
              key={area.id}
              className="flex flex-wrap items-start gap-10 border-t-2 border-brand-line-dark py-14 md:gap-14"
            >
              <div className="flex-[1_1_250px] md:sticky md:top-28">
                <span className="font-display block text-[15px] tracking-[0.14em] text-brand-orange">
                  {area.label.toUpperCase()}
                </span>
                <h3 className="font-display mt-2.5 text-[clamp(2rem,4vw,2.75rem)] text-brand-lime">
                  {area.title}
                </h3>
                <p className="mt-4 text-base leading-[1.55] text-brand-on-dark">
                  {area.description}
                </p>
                <span className="mt-5 inline-block text-sm text-brand-on-dark-muted">
                  {areaCount(area)}
                </span>
              </div>

              <div className="min-w-0 flex-[999_1_540px]">
                {single ? (
                  <Reveal>
                    <WideCard project={area.projects[0]} onOpen={onOpen} />
                  </Reveal>
                ) : (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {area.projects.map((project, i) => (
                      <Reveal key={project.id} delay={i * 0.08}>
                        <StackedCard
                          project={project}
                          onOpen={onOpen}
                          tilt={i % 2 === 0 ? 4 : -4}
                        />
                      </Reveal>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
