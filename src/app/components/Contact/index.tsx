import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { Reveal } from '../Reveal';
import { EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, whatsappUrl } from '../../data/contact';

export function Contact() {
  const wa = whatsappUrl();

  return (
    <section id="contato" className="border-t-2 border-brand-ink bg-brand-magenta py-20 md:py-24">
      <div className="wrap">
        <Reveal>
          <h2 className="font-display max-w-[14ch] text-[clamp(3rem,8vw,5.5rem)] text-brand-paper">
            Vamos trabalhar juntos?
          </h2>
        </Reveal>

        <p className="mt-7 mb-12 max-w-[52ch] text-lg leading-[1.55] text-brand-on-magenta md:text-xl">
          Se você procura uma comunicação visual profissional, criativa e alinhada à essência da
          sua marca, será um prazer transformar suas ideias em projetos visuais únicos.
        </p>

        <div className="flex flex-wrap gap-3.5">
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-brand-lime px-8 py-4 text-[17px] font-bold text-brand-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              <MessageCircle className="h-5 w-5" />
              Chamar no WhatsApp
            </a>
          )}

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-brand-ink px-8 py-4 text-[17px] font-bold text-brand-paper transition-transform duration-300 hover:-translate-y-0.5"
          >
            <Instagram className="h-5 w-5" />
            {INSTAGRAM_HANDLE}
          </a>

          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex min-h-11 items-center gap-2.5 rounded-full border-2 border-brand-paper px-8 py-4 text-[15px] font-bold break-all text-brand-paper transition-transform duration-300 hover:-translate-y-0.5 md:text-[17px]"
          >
            <Mail className="h-5 w-5 shrink-0" />
            {EMAIL}
          </a>
        </div>

        <p className="mt-14 text-base text-brand-on-magenta">
          Respondo normalmente em até 24h. Obrigada pela visita.
        </p>
      </div>
    </section>
  );
}
