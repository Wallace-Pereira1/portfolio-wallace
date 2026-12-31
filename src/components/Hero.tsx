import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { FileDown, MessageCircle } from 'lucide-react';
import { downloadResumePdf } from '../utils/generateResumePdf';
import { trackEvent } from '../utils/analytics';
import { wallaceFoto } from '../assets/wallace-foto';

export default function Hero() {
  const { language, t } = useApp();

  // Alternância suave entre Pereira e Carvalho (homenagem materna com digitação fluida)
  const [currentSurname, setCurrentSurname] = useState('Pereira');
  const [isDeleting, setIsDeleting] = useState(false);
  const [surnameIndex, setSurnameIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const surnames = ['Pereira', 'Carvalho'];
    const currentTarget = surnames[surnameIndex % surnames.length];

    let timer: NodeJS.Timeout;

    if (!isDeleting && currentSurname === currentTarget) {
      // Palavra completa: mantém visível por 3.5 segundos para leitura confortável
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 3500);
    } else if (isDeleting && currentSurname === '') {
      // Palavra apagada: transita para o próximo sobrenome
      setIsDeleting(false);
      setSurnameIndex((prev) => (prev + 1) % surnames.length);
      timer = setTimeout(() => {}, 200);
    } else {
      // Digitando ou apagando letra a letra em velocidade calibrada
      const speed = isDeleting ? 46 : 82;
      timer = setTimeout(() => {
        setCurrentSurname((prev) =>
          isDeleting
            ? currentTarget.substring(0, prev.length - 1)
            : currentTarget.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [currentSurname, isDeleting, surnameIndex]);

  return (
    <section
      id="inicio"
      className="portfolio-section portfolio-hero relative flex flex-col justify-start bg-transparent transition-colors overflow-hidden"
    >
      {/* Camada Decorativa Estática de Fundo */}
      <div
        aria-hidden="true"
        className="absolute inset-[-15px] pointer-events-none overflow-hidden select-none z-0 opacity-60"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 85%)',
        }}
      >
        <svg
          className="absolute inset-0 w-full h-full text-theme-text opacity-[0.035]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="bento-fine-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 7" />
              <circle cx="20" cy="20" r="0.6" fill="currentColor" opacity="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bento-fine-grid)" />
        </svg>

        {/* Marcadores geométricos discretos */}
        <div className="absolute top-20 sm:top-24 left-10 text-theme-text opacity-[0.06] font-mono text-xs">+</div>
        <div className="absolute top-20 sm:top-24 right-10 text-theme-text opacity-[0.06] font-mono text-xs">+</div>
        <div className="absolute bottom-8 left-12 text-theme-text opacity-[0.06] font-mono text-xs">+</div>
        <div className="absolute bottom-8 right-12 text-theme-text opacity-[0.06] font-mono text-xs">+</div>
      </div>

      <div className="portfolio-container relative z-10">
        <div className="relative bg-theme-surface/80 p-6 sm:p-8 md:p-10 rounded-2xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-10">
            <div className="max-w-2xl space-y-6 sm:space-y-7">
              <h1 className="font-serif text-[clamp(1.5rem,4.8vw,2.75rem)] font-medium tracking-[-0.02em] leading-[1.08] text-theme-text">
                <span className="sr-only">Wallace de Carvalho Pereira</span>
                <span aria-hidden="true" className="inline-flex items-baseline flex-nowrap whitespace-nowrap">
                  <span>Wallace&nbsp;</span>
                  <span className="inline-flex items-baseline">
                    <span>{currentSurname}</span>
                    <span
                      className="inline-block w-[2px] h-[0.78em] bg-theme-text/80 ml-1 translate-y-[1px] animate-pulse"
                      style={{ animationDuration: '950ms' }}
                    />
                  </span>
                </span>
              </h1>

              <p className="max-w-xl text-[15px] sm:text-base leading-relaxed text-theme-dim">
                {language === 'pt'
                  ? 'Construo automações e agentes de IA em produção que tiram trabalho manual de operação real: atendimento, qualificação de leads e fechamento de caixa rodando sozinhos, com React, Angular, Node.js, PostgreSQL e n8n por baixo.'
                  : 'I build production automations and AI agents that take manual work out of real operations: customer support, lead qualification and cash closing running on their own, powered by React, Angular, Node.js, PostgreSQL and n8n.'}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-1">
                <a
                  href={`https://wa.me/5521999688381?text=${encodeURIComponent(
                    language === 'pt'
                      ? 'Olá, Wallace! Vi seu portfólio e gostaria de conversar sobre uma oportunidade / projeto.'
                      : 'Hello, Wallace! I came across your portfolio and would like to talk about an opportunity / project.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click')}
                  className="inline-flex min-h-11 items-center gap-2 border border-theme-border bg-theme-text/[0.08] px-4 py-2.5 text-sm font-semibold text-theme-text transition-colors hover:border-theme-muted hover:bg-theme-text/[0.14] rounded-lg"
                  title={language === 'pt' ? 'Conversar no WhatsApp com texto pronto' : 'Chat on WhatsApp with preset message'}
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4 text-theme-dim" />
                  <span>{language === 'pt' ? 'Conversar' : 'Get in touch'}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    trackEvent('resume_download');
                    downloadResumePdf(language);
                  }}
                  className="inline-flex min-h-11 items-center gap-2 py-2 text-sm text-theme-dim underline decoration-theme-border underline-offset-4 transition-colors hover:text-theme-text hover:decoration-theme-text"
                  title={language === 'pt' ? 'Baixar Currículo em PDF' : 'Download Resume as PDF'}
                >
                  <FileDown aria-hidden="true" className="h-4 w-4" />
                  <span>{language === 'pt' ? 'Currículo' : 'Resume'}</span>
                </button>
              </div>
            </div>

            {/* Foto favorita - exibida no desktop à direita do nome e texto */}
            <div className="hidden md:flex shrink-0 items-center justify-center self-center pr-2 lg:pr-6">
              <div className="relative w-44 h-44 lg:w-52 lg:h-52 xl:w-56 xl:h-56 flex items-center justify-center">
              <img
                  src={wallaceFoto}
                  alt="Wallace de Carvalho Pereira"
                  className="w-full h-full object-cover rounded-2xl pointer-events-none select-none drop-shadow-md"
                  loading="eager"
                  width={224}
                  height={224}
                />
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-theme-dim">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-theme-text" />
          <span className="font-semibold text-theme-text">
            {language === 'pt' ? 'Aberto a vagas full stack' : 'Open to full stack roles'}
          </span>
          <span aria-hidden="true">·</span>
          <span>{language === 'pt' ? 'Rio de Janeiro, remoto ou híbrido' : 'Rio de Janeiro, remote or hybrid'}</span>
          <span aria-hidden="true">·</span>
          <span>{t('hero.stat1.val')} {language === 'pt' ? 'de experiência' : 'of experience'}</span>
        </p>
      </div>
    </section>
  );
}
