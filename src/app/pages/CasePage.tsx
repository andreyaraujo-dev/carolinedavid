import { Link, Navigate, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Footer } from '../components/Footer';
import { IDENTITIES, findProject } from '../data/projects';
import { EMAIL, whatsappUrl } from '../data/contact';

export function CasePage() {
  const { id } = useParams();
  const project = id ? findProject(id) : undefined;

  // Só identidades visuais têm página de case.
  if (!project?.caseStudy) {
    return <Navigate to="/" replace />;
  }

  const c = project.caseStudy;
  const [cover, ...applications] = project.shots;
  // Um projeto sem imagem não tem card para mostrar aqui.
  const others = IDENTITIES.filter((p) => p.id !== project.id && p.shots.length > 0);
  const wa = whatsappUrl();

  return (
    <div className="min-h-screen bg-brand-paper font-body text-brand-ink">
      <header className="border-b-2 border-brand-ink bg-brand-paper">
        <nav className="wrap flex items-center justify-between gap-5 py-4" aria-label="Principal">
          <Link
            to="/#trabalhos"
            className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-brand-ink transition-colors hover:text-brand-magenta"
          >
            <ArrowLeft className="h-4 w-4" />
            Todos os trabalhos
          </Link>
          <Link to="/" aria-label="Caroline David, início">
            <img
              src="/brand/logo-horizontal.png"
              alt="Caroline David, designer"
              className="h-6 w-auto md:h-7"
            />
          </Link>
        </nav>
      </header>

      <main>
        {/* Abertura, na cor da marca do cliente */}
        <section
          className="border-b-2 border-brand-ink py-16 md:py-[72px]"
          style={{ background: project.modalBg }}
        >
          <div className="wrap flex flex-wrap items-end gap-10 md:gap-12">
            <div className="min-w-0 flex-[999_1_480px]">
              <p
                className="font-display text-[13px] tracking-[0.22em] uppercase"
                style={{ color: project.modalTagFg }}
              >
                {project.tag}
                {c.year ? ` · ${c.year}` : ''}
              </p>
              <h1
                className="font-display mt-5 text-[clamp(3rem,10vw,6.5rem)]"
                style={{ color: project.modalFg }}
              >
                {project.name}
              </h1>
              <p
                className="mt-5 max-w-[30ch] text-xl leading-[1.4] md:text-2xl"
                style={{ color: project.modalFg }}
              >
                {c.lead}
              </p>
            </div>

            <dl className="m-0 flex flex-[1_1_260px] flex-wrap gap-7 md:gap-10">
              <div>
                <dt
                  className="text-xs font-bold tracking-[0.18em] uppercase"
                  style={{ color: project.modalTagFg }}
                >
                  Entregas
                </dt>
                <dd className="m-0 mt-2 text-[17px]" style={{ color: project.modalFg }}>
                  {c.deliverables.join(', ')}
                </dd>
              </div>
              <div>
                <dt
                  className="text-xs font-bold tracking-[0.18em] uppercase"
                  style={{ color: project.modalTagFg }}
                >
                  Segmento
                </dt>
                <dd className="m-0 mt-2 text-[17px]" style={{ color: project.modalFg }}>
                  {c.segment}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {cover && (
          <img
            src={cover.src}
            alt={cover.alt}
            className="h-[320px] w-full border-b-2 border-brand-ink object-cover md:h-[600px]"
          />
        )}

        {/* Desafio, solução e paleta */}
        <section className="bg-brand-paper py-16 md:py-22">
          <div className="wrap flex flex-wrap items-start gap-10 md:gap-16">
            <Reveal className="flex-[1_1_320px]">
              <h2 className="font-display text-[clamp(2rem,4vw,2.5rem)] text-brand-ink">
                O desafio
              </h2>
              <p className="mt-4 text-[17px] leading-[1.6] text-brand-text md:text-lg">
                {c.challenge}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="flex-[1_1_320px]">
              <h2 className="font-display text-[clamp(2rem,4vw,2.5rem)] text-brand-ink">
                A solução
              </h2>
              <p className="mt-4 text-[17px] leading-[1.6] text-brand-text md:text-lg">
                {c.solution}
              </p>
            </Reveal>

            {project.palette && (
              <Reveal delay={0.16} className="flex-[1_1_220px]">
                <h2 className="font-display text-[clamp(2rem,4vw,2.5rem)] text-brand-ink">
                  Paleta
                </h2>
                <div className="mt-4 flex border-2 border-brand-ink">
                  {project.palette.map((color) => (
                    <div key={color} className="h-22 flex-1" style={{ background: color }} />
                  ))}
                </div>
                <p className="mt-3 text-sm text-brand-text-muted">
                  {project.palette.join(' · ')}
                </p>
              </Reveal>
            )}
          </div>
        </section>

        {/* Aplicações */}
        {applications.length > 0 && (
          <section className="bg-brand-ink py-16 md:py-22">
            <div className="wrap">
              <Reveal>
                <h2 className="font-display mb-10 text-[clamp(2.5rem,5vw,3.5rem)] text-brand-lime">
                  Aplicações
                </h2>
              </Reveal>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {applications.map((shot, i) => (
                  <Reveal key={shot.src} delay={i * 0.08}>
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      className="h-72 w-full border-2 border-brand-lime object-cover md:h-[480px]"
                    />
                  </Reveal>
                ))}
              </div>

              <p className="mt-7 max-w-[60ch] text-[17px] leading-[1.6] text-brand-on-dark">
                {c.applicationNote}
              </p>
            </div>
          </section>
        )}

        {/* Outros cases */}
        <section className="border-y-2 border-brand-ink bg-brand-pink py-16 md:py-18">
          <div className="wrap">
            <h2 className="font-display mb-8 text-[clamp(2rem,4vw,2.5rem)] text-brand-ink">
              Outros projetos
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {others.map((other) => (
                <Link
                  key={other.id}
                  to={`/case/${other.id}`}
                  className="group block border-2 border-brand-ink bg-brand-paper transition-transform duration-500 hover:-translate-y-[7px]"
                >
                  <div className="h-60 overflow-hidden">
                    <img
                      src={other.shots[0]!.src}
                      alt={other.shots[0]!.alt}
                      loading="lazy"
                      className="card-zoom h-full w-full object-cover"
                    />
                  </div>
                  <span className="font-display block px-5 py-4 text-2xl text-brand-ink md:text-[26px]">
                    {other.name} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Chamada final */}
        <section className="bg-brand-magenta py-16 md:py-20">
          <div className="wrap flex flex-wrap items-center justify-between gap-8">
            <h2 className="font-display max-w-[16ch] text-[clamp(2.5rem,6vw,3.75rem)] text-brand-paper">
              A sua marca pode ser a próxima.
            </h2>
            <div className="flex flex-wrap gap-3.5">
              <a
                href={
                  wa ??
                  `mailto:${EMAIL}?subject=${encodeURIComponent(
                    `Quero uma identidade visual como a ${project.name}`,
                  )}`
                }
                {...(wa ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex min-h-11 items-center rounded-full bg-brand-lime px-8 py-4 text-[15px] font-bold text-brand-ink transition-transform duration-300 hover:-translate-y-0.5"
              >
                {wa ? 'Chamar no WhatsApp' : 'Começar um projeto'}
              </a>
              <Link
                to="/#contato"
                className="inline-flex min-h-11 items-center rounded-full border-2 border-brand-paper px-8 py-4 text-[15px] font-bold text-brand-paper transition-transform duration-300 hover:-translate-y-0.5"
              >
                Ver todos os contatos
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
