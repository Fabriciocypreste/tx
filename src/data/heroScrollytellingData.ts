import type { LanguageCode } from './translations';

export interface HeroScrollytellingActCopy {
  id: 'opening' | 'dual-action' | 'evidence' | 'finale';
  chapterNum: string;
  chapterShortLabel: string;
  kicker: string;
  headline: string;
  body: string;
  metaLeft?: string;
  metaRight?: string;
}

export interface HeroScrollytellingContent {
  scrollCueLabel: string;
  skipIntroLabel: string;
  chaptersNavAriaLabel: string;
  progressLabel: string;
  acts: [
    HeroScrollytellingActCopy,
    HeroScrollytellingActCopy,
    HeroScrollytellingActCopy,
    HeroScrollytellingActCopy,
  ];
}

export const HERO_SCROLLYTELLING_TRANSLATIONS: Record<
  LanguageCode,
  HeroScrollytellingContent
> = {
  pt: {
    scrollCueLabel: 'Role para explorar',
    skipIntroLabel: 'Ir ao dossiê',
    chaptersNavAriaLabel: 'Capítulos da apresentação inicial',
    progressLabel: 'Progresso da apresentação',
    acts: [
      {
        id: 'opening',
        chapterNum: '01',
        chapterShortLabel: 'Abertura',
        kicker: 'TZ15® · Editorial Científico',
        headline: 'Ciência, conhecimento e cuidado.',
        body: 'Informação científica clara e equilibrada sobre a tirzepatida, seu mecanismo de ação, evidências clínicas e segurança no cuidado médico.',
      },
      {
        id: 'dual-action',
        chapterNum: '02',
        chapterShortLabel: 'Ação Dupla',
        kicker: '02 · Mecanismo Incretínico Dual',
        headline: 'Ação dupla sobre receptores GIP e GLP-1.',
        body: 'Atuação fisiológica coordenada na sinalização da saciedade, na regulação do apetite e na resposta glicêmica dependente da glicose.',
        metaLeft: 'Receptores GIP + GLP-1',
        metaRight: 'Regulação metabólica integrada',
      },
      {
        id: 'evidence',
        chapterNum: '03',
        chapterShortLabel: 'Evidência',
        kicker: '03 · Evidência & Rigor Clínico',
        headline: 'Evidência publicada e acompanhamento médico.',
        body: 'Síntese fundamentada em documentos regulatórios públicos da Anvisa e da EMA e em ensaios clínicos de fase 3 revisados por pares — sempre sob avaliação individualizada.',
        metaLeft: 'Anvisa · EMA',
        metaRight: 'Ensaios de Fase 3 · NEJM',
      },
      {
        id: 'finale',
        chapterNum: '04',
        chapterShortLabel: 'Explorar',
        kicker: '04 · Conhecimento & Cuidado',
        headline: 'Informação precisa para decisões conscientes.',
        body: 'Aprofunde-se no dossiê científico sobre a tirzepatida ou acesse diretamente os guias passo a passo de aplicação pós-prescrição.',
      },
    ],
  },

  es: {
    scrollCueLabel: 'Desplace para explorar',
    skipIntroLabel: 'Ir al dosier',
    chaptersNavAriaLabel: 'Capítulos de la presentación inicial',
    progressLabel: 'Progreso de la presentación',
    acts: [
      {
        id: 'opening',
        chapterNum: '01',
        chapterShortLabel: 'Apertura',
        kicker: 'TZ15® · Editorial Científico',
        headline: 'Ciencia, conocimiento y cuidado.',
        body: 'Información científica clara y equilibrada sobre la tirzepatida, su mecanismo de acción, evidencia clínica y seguridad bajo seguimiento médico.',
      },
      {
        id: 'dual-action',
        chapterNum: '02',
        chapterShortLabel: 'Acción Dual',
        kicker: '02 · Mecanismo Incretínico Dual',
        headline: 'Acción dual sobre receptores GIP y GLP-1.',
        body: 'Modulación fisiológica coordinada en la señalización de saciedad, la regulación del apetito y la respuesta glucémica dependiente de la glucosa.',
        metaLeft: 'Receptores GIP + GLP-1',
        metaRight: 'Regulación metabólica integrada',
      },
      {
        id: 'evidence',
        chapterNum: '03',
        chapterShortLabel: 'Evidencia',
        kicker: '03 · Evidencia y Rigor Clínico',
        headline: 'Evidencia publicada y seguimiento médico.',
        body: 'Síntesis respaldada por documentos regulatorios públicos de Anvisa y EMA y ensayos clínicos de fase 3 revisados por pares — siempre con evaluación médica individualizada.',
        metaLeft: 'Anvisa · EMA',
        metaRight: 'Ensayos Fase 3 · NEJM',
      },
      {
        id: 'finale',
        chapterNum: '04',
        chapterShortLabel: 'Explorar',
        kicker: '04 · Conocimiento y Cuidado',
        headline: 'Información precisa para decisiones conscientes.',
        body: 'Explore el dosier científico completo sobre la tirzepatida o acceda directamente a las guías paso a paso de aplicación tras la prescripción.',
      },
    ],
  },

  de: {
    scrollCueLabel: 'Zum Entdecken scrollen',
    skipIntroLabel: 'Zum Dossier',
    chaptersNavAriaLabel: 'Kapitel der Startpräsentation',
    progressLabel: 'Fortschritt der Präsentation',
    acts: [
      {
        id: 'opening',
        chapterNum: '01',
        chapterShortLabel: 'Auftakt',
        kicker: 'TZ15® · Wissenschaftliches Editorial',
        headline: 'Wissenschaft, Wissen und Fürsorge.',
        body: 'Fundierte, ausgewogene Fachinformation zu Tirzepatid, Wirkmechanismus, klinischer Evidenz und Sicherheit in der ärztlichen Begleitung.',
      },
      {
        id: 'dual-action',
        chapterNum: '02',
        chapterShortLabel: 'Duale Wirkung',
        kicker: '02 · Dualer Inkretin-Mechanismus',
        headline: 'Duale Wirkung an GIP- und GLP-1-Rezeptoren.',
        body: 'Koordinierte physiologische Aktivierung zur Steuerung von Sättigungssignalen, Appetitregulation und glukoseabhängiger Blutzuckerkontrolle.',
        metaLeft: 'GIP- & GLP-1-Rezeptoren',
        metaRight: 'Integrierte Stoffwechselregulation',
      },
      {
        id: 'evidence',
        chapterNum: '03',
        chapterShortLabel: 'Evidenz',
        kicker: '03 · Evidenz & Klinische Sorgfalt',
        headline: 'Veröffentlichte Evidenz und ärztliche Begleitung.',
        body: 'Fundierte Übersicht auf Grundlage öffentlicher Bewertungen von Anvisa und EMA sowie veröffentlichter Phase-3-Studien — stets unter individueller ärztlicher Beurteilung.',
        metaLeft: 'Anvisa · EMA',
        metaRight: 'Phase-3-Studien · NEJM',
      },
      {
        id: 'finale',
        chapterNum: '04',
        chapterShortLabel: 'Entdecken',
        kicker: '04 · Wissen & Begleitung',
        headline: 'Präzise Information für bewusste Entscheidungen.',
        body: 'Vertiefen Sie sich in das wissenschaftliche Dossier zu Tirzepatid oder öffnen Sie direkt die Schritt-für-Schritt-Anleitungen nach Verordnung.',
      },
    ],
  },
};

export function getHeroScrollytellingContent(
  code: LanguageCode
): HeroScrollytellingContent {
  return HERO_SCROLLYTELLING_TRANSLATIONS[code];
}
