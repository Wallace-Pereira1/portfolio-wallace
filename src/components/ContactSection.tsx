import React, { useRef, useState } from 'react';
import { ArrowUpRight, Send, Check, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { trackEvent } from '../utils/analytics';
import { submitContactMessage } from '../utils/submitContactMessage';

interface ContactSectionProps {
  showHeader?: boolean;
}

export default function ContactSection({ showHeader = true }: ContactSectionProps) {
  const { language, t } = useApp();
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    recompensa: 'Recrutamento / Oportunidade',
    mensagem: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypotRef.current?.value.trim()) {
      setErrorMsg(language === 'pt' ? 'Não foi possível enviar. Tente novamente.' : 'Unable to send. Please try again.');
      return;
    }
    if (!formData.nome || !formData.email || !formData.mensagem) return;

    setLoading(true);
    setErrorMsg(null);

    try {
      const data = await submitContactMessage(formData);

      if (data.success) {
        setSuccess(true);
        trackEvent('form_submit_success', { subject: formData.recompensa });
        setFormData({ nome: '', email: '', recompensa: 'Recrutamento / Oportunidade', mensagem: '' });
        setTimeout(() => setSuccess(false), 6000);
      } else {
        setErrorMsg(data.message || (language === 'pt' ? 'Erro ao enviar mensagem.' : 'Failed to send message.'));
      }
    } catch (e) {
      setErrorMsg(
        language === 'pt'
          ? 'Algo deu errado. Por favor, tente novamente.'
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contato"
      className="portfolio-section bg-transparent transition-colors"
    >
      <div className="portfolio-container space-y-8 md:space-y-10">
        {showHeader && (
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-theme-muted block">
                {language === 'pt' ? 'Contato & Disponibilidade' : 'Contact & Availability'}
              </span>
              <h2 className="font-serif text-2xl sm:text-[26px] leading-[1.15] font-medium text-theme-text tracking-[-0.015em]">
                {language === 'pt' ? 'Contato' : 'Contact'}
              </h2>
            </div>
            <p className="text-[15px] sm:text-base text-theme-dim max-w-2xl leading-relaxed">
              {language === 'pt'
                ? 'Pronto para colaborar em novos desafios de engenharia full-time (remoto/híbrido no RJ) ou estruturação de produtos web e integrações complexas.'
                : 'Available for full-time software engineering roles and strategic web product/integration architectures.'}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Official Channels & Coordinates */}
          <div className="md:col-span-5 space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-theme-muted block">
                {language === 'pt' ? 'Canais' : 'Channels'}
              </span>
            </div>

            {/* Direct Contact List */}
            <div className="divide-y divide-theme-border border-y border-theme-border">
              <a
                href="mailto:wcps2001@gmail.com"
                className="py-4 flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-theme-muted">
                    {language === 'pt' ? 'E-mail Direto' : 'Direct Email'}
                  </span>
                  <span className="text-sm font-mono text-theme-text group-hover:text-theme-dim transition-colors">
                    wcps2001@gmail.com
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-theme-muted group-hover:text-theme-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://www.linkedin.com/in/wallacepereira-in/"
                target="_blank"
                rel="noreferrer"
                className="py-4 flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-theme-muted">LinkedIn</span>
                  <span className="text-sm font-mono text-theme-text group-hover:text-theme-dim transition-colors">
                    linkedin.com/in/wallacepereira-in
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-theme-muted group-hover:text-theme-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://github.com/Wallace-Pereira1"
                target="_blank"
                rel="noreferrer"
                className="py-4 flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-theme-muted">GitHub</span>
                  <span className="text-sm font-mono text-theme-text group-hover:text-theme-dim transition-colors">
                    github.com/Wallace-Pereira1
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-theme-muted group-hover:text-theme-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://www.instagram.com/wallacepereira.dev/"
                target="_blank"
                rel="noreferrer"
                className="py-4 flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-theme-muted">Instagram</span>
                  <span className="text-sm font-mono text-theme-text group-hover:text-theme-dim transition-colors">
                    @wallacepereira.dev
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-theme-muted group-hover:text-theme-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={`https://wa.me/5521999688381?text=${encodeURIComponent(
                  language === 'pt'
                    ? 'Olá, Wallace! Vi seu portfólio e gostaria de conversar sobre uma oportunidade / projeto.'
                    : 'Hello, Wallace! I came across your portfolio and would like to talk about an opportunity / project.'
                )}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('whatsapp_click')}
                className="py-4 flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-theme-muted">WhatsApp</span>
                  <span className="text-sm font-mono text-theme-text group-hover:text-theme-dim transition-colors">
                    +55 (21) 99968-8381
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-theme-muted group-hover:text-theme-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="md:col-span-7">
            <div className="p-6 sm:p-8 bg-theme-surface rounded-2xl space-y-6">
              <div className="space-y-1">
                <span className="text-sm font-mono text-theme-muted uppercase tracking-wider block">
                  {t('foot.form.title')}
                </span>
                <p className="text-[15px] text-theme-dim leading-relaxed">
                  {language === 'pt'
                    ? 'Preencha o formulário abaixo para envio direto à minha caixa de entrada profissional.'
                    : 'Fill in the form below to send a message directly to my professional inbox.'}
                </p>
                <p className="text-xs leading-relaxed text-theme-muted">
                  {language === 'pt'
                    ? 'Os dados informados são enviados pelo Web3Forms para encaminhar sua mensagem. Não inclua informações sensíveis.'
                    : 'The information you provide is sent through Web3Forms to deliver your message. Do not include sensitive information.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="contact-company-website">Website</label>
                  <input
                    ref={honeypotRef}
                    id="contact-company-website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="contact-nome" className="text-xs font-semibold uppercase tracking-wider text-theme-muted">
                      {t('foot.form.name')} *
                    </label>
                    <input
                      id="contact-nome"
                      type="text"
                      name="nome"
                      value={formData.nome}
                      onChange={handleInputChange}
                      placeholder={t('foot.form.name.placeholder')}
                      required
                      className="w-full bg-theme-bg/90 border-0 focus:ring-1 focus:ring-theme-muted focus:outline-none text-theme-text text-base px-3.5 py-2.5 rounded-lg transition-colors font-sans"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-wider text-theme-muted">
                      {t('foot.form.email')} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="seu@email.com"
                      required
                      className="w-full bg-theme-bg/90 border-0 focus:ring-1 focus:ring-theme-muted focus:outline-none text-theme-text text-base px-3.5 py-2.5 rounded-lg transition-colors font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="contact-recompensa" className="block text-xs font-semibold uppercase tracking-normal leading-snug text-theme-muted">
                    {t('foot.form.subject')}
                  </label>
                  <select
                    id="contact-recompensa"
                    name="recompensa"
                    value={formData.recompensa}
                    onChange={handleInputChange}
                    className="w-full min-w-0 bg-theme-bg/90 border-0 focus:ring-1 focus:ring-theme-muted focus:outline-none text-theme-text text-sm px-3.5 py-2.5 rounded-lg transition-colors font-sans"
                  >
                    <option value="Recrutamento / Oportunidade">{t('foot.form.sub.rec')}</option>
                    <option value="Projeto de Automação / APIs">{t('foot.form.sub.ai')}</option>
                    <option value="Desenvolvimento de Produto">{t('foot.form.sub.full')}</option>
                    <option value="Outro Assunto">{t('foot.form.sub.other')}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="contact-mensagem" className="text-xs font-semibold uppercase tracking-wider text-theme-muted">
                    {t('foot.form.msg')} *
                  </label>
                  <textarea
                    id="contact-mensagem"
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleInputChange}
                    rows={5}
                    placeholder={t('foot.form.msg.placeholder')}
                    required
                    className="w-full bg-theme-bg/90 border-0 focus:ring-1 focus:ring-theme-muted focus:outline-none text-theme-text text-base px-3.5 py-2.5 rounded-lg transition-colors font-sans resize-none"
                  />
                </div>

                {errorMsg && (
                  <div role="alert" aria-live="assertive" aria-atomic="true" className="p-3 bg-theme-bg/80 text-theme-dim text-sm font-mono rounded-lg">
                    {errorMsg}
                  </div>
                )}

                {success && (
                  <div role="status" aria-live="polite" aria-atomic="true" className="p-3 bg-theme-bg/80 text-theme-dim text-sm font-mono rounded-lg flex items-center gap-2">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{t('foot.form.success')}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-theme-text text-theme-bg hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed text-sm font-semibold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-2 font-medium cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{language === 'pt' ? 'ENVIANDO DADOS...' : 'TRANSMITTING DATA...'}</span>
                    </>
                  ) : success ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{t('foot.form.btn.sent')}</span>
                    </>
                  ) : (
                    <>
                      <span>{t('foot.form.btn.send')}</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
