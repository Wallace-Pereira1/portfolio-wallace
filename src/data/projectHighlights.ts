/**
 * Frase curta de destaque de cada projeto (aparece na lista de Projetos).
 * Chave = id do projeto em projects.ts. Se um id não estiver aqui,
 * a lista usa o `tagline` do projeto.
 */
const highlights: Record<string, { pt: string; en: string }> = {
  '01': { pt: 'Engenharia elétrica traduzida em uma experiência digital.', en: 'Electrical engineering in a digital experience.' },
  '1': { pt: 'Engenharia elétrica traduzida em uma experiência digital.', en: 'Electrical engineering in a digital experience.' },
  '02': { pt: 'Atendimento 24/7 em segundos', en: '24/7 instant lead response' },
  '03': { pt: 'Offline-first, sem travar por rede', en: 'Offline-first, no frozen UI' },
  '04': { pt: '−70% no tempo de carregamento', en: '−70% load time' },
  '05': { pt: 'Dados isolados por cliente (RLS)', en: 'Per-tenant data isolation (RLS)' },
  '06': { pt: 'Pedidos da mesa direto à cozinha', en: 'Table orders straight to the kitchen' },
  '07': { pt: 'Extração validada com Zod', en: 'Extraction validated with Zod' },
  '08': { pt: 'Auditoria fiscal preventiva', en: 'Preventive tax auditing' },
  '09': { pt: 'Da caixa de e-mail para o sistema', en: 'From email inbox to system' },
  '10': { pt: 'Fechamento validado contra o ERP', en: 'Closing validated against the ERP' },
  '11': { pt: 'Índice de 0 a 100 para 20 praias do Rio', en: '0 to 100 index for 20 Rio beaches' },
  capcrj: { pt: 'Engenharia elétrica traduzida em uma experiência digital.', en: 'Electrical engineering in a digital experience.' },
};

export function getProjectHighlight(id: string, language: string): string | undefined {
  const entry = highlights[id];
  if (!entry) return undefined;
  return language === 'en' ? entry.en : entry.pt;
}
