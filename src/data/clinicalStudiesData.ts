import type { LanguageCode } from './translations';

export type ClinicalStudyId = 'surmount1' | 'surpass2';

export interface ClinicalDataPoint {
  id: string;
  label: string;
  doseNote: string;
  value: number;
  displayValue: string;
  unit: string;
  isComparator?: boolean;
  detail: string;
}

export interface ClinicalStudyDataset {
  id: ClinicalStudyId;
  tabLabel: string;
  programName: string;
  journalCitation: string;
  durationLabel: string;
  sampleSize: string;
  endpointTitle: string;
  endpointSubtitle: string;
  maxMagnitude: number;
  axisTicks: string[];
  summary: string;
  methodologyNote: string;
  dataPoints: ClinicalDataPoint[];
}

export interface EditorialMediaCaptions {
  molecularTag: string;
  molecularCaption: string;
  labTag: string;
  labCaption: string;
  anatomyTag: string;
  anatomyCaption: string;
  habitsTag: string;
  habitsCaption: string;
  consultationTag: string;
  consultationCaption: string;
  editorialMotto: string;
}

export interface ClinicalStudiesSectionContent {
  indexLabel: string;
  title: string;
  lead: string;
  attributionBannerTitle: string;
  attributionBannerBody: string;
  chartHint: string;
  selectedBarLabel: string;
  methodologyHeading: string;
  studies: Record<ClinicalStudyId, ClinicalStudyDataset>;
  captions: EditorialMediaCaptions;
}

export const CLINICAL_STUDIES_TRANSLATIONS: Record<
  LanguageCode,
  ClinicalStudiesSectionContent
> = {
  pt: {
    indexLabel: '03. Evidências Científicas Publicadas',
    title: 'Estudos clínicos sobre a molécula tirzepatida',
    lead: 'Síntese educativa de ensaios clínicos de fase 3 publicados em periódicos científicos internacionais revisados por pares sobre o princípio ativo tirzepatida.',
    attributionBannerTitle:
      'Separação institucional: estudos da molécula vs. marca TZ15®',
    attributionBannerBody:
      'Os dados abaixo foram extraídos de publicações científicas independentes sobre medicamentos aprovados à base de tirzepatida (NEJM, 2021–2022). Esses resultados não pertencem nem devem ser atribuídos à marca conceitual TZ15®. A resposta clínica varia individualmente e não é garantida.',
    chartHint: 'Selecione uma coluna do gráfico para inspecionar o contexto clínico do grupo estudado',
    selectedBarLabel: 'Grupo selecionado no estudo',
    methodologyHeading: 'Nota metodológica',
    studies: {
      surmount1: {
        id: 'surmount1',
        tabLabel: 'SURMOUNT-1 · Peso corporal',
        programName: 'Estudo SURMOUNT-1 (Fase 3)',
        journalCitation: 'Jastreboff et al. · New England Journal of Medicine, 2022',
        durationLabel: '72 semanas',
        sampleSize: 'n = 2.539 adultos',
        endpointTitle: 'Variação média do peso corporal em 72 semanas (%)',
        endpointSubtitle:
          'Adultos sem diabetes com IMC ≥ 30 ou IMC ≥ 27 com comorbidade associada (estimativa de regime de tratamento)',
        maxMagnitude: 25,
        axisTicks: ['0%', '-5%', '-10%', '-15%', '-20%', '-25%'],
        summary:
          'Avaliou a tirzepatida semanal associada à intervenção de estilo de vida (alimentação hipocalórica e atividade física) em comparação ao placebo ao longo de 72 semanas.',
        methodologyNote:
          'Valores representam médias populacionais do desfecho coprimário no estudo publicado; variações individuais são amplas e dependem de adesão clínica, dose e acompanhamento médico.',
        dataPoints: [
          {
            id: 'placebo',
            label: 'Placebo',
            doseNote: 'Intervenção de estilo de vida',
            value: -3.1,
            displayValue: '-3,1%',
            unit: 'média em 72 sem.',
            isComparator: true,
            detail:
              'Grupo controle com orientação nutricional e atividade física supervisionada sem medicação ativa.',
          },
          {
            id: 'tz-5',
            label: 'Tirzepatida 5 mg',
            doseNote: 'Dose semanal estudada',
            value: -15.0,
            displayValue: '-15,0%',
            unit: 'média em 72 sem.',
            detail:
              'Redução ponderal média observada no braço de 5 mg semanal associado a hábitos saudáveis no ensaio SURMOUNT-1.',
          },
          {
            id: 'tz-10',
            label: 'Tirzepatida 10 mg',
            doseNote: 'Dose semanal estudada',
            value: -19.5,
            displayValue: '-19,5%',
            unit: 'média em 72 sem.',
            detail:
              'Redução ponderal média observada no braço de 10 mg semanal após escalonamento gradual sob protocolo clínico.',
          },
          {
            id: 'tz-15',
            label: 'Tirzepatida 15 mg',
            doseNote: 'Dose semanal estudada',
            value: -20.9,
            displayValue: '-20,9%',
            unit: 'média em 72 sem.',
            detail:
              'Redução ponderal média registrada no braço de 15 mg semanal do ensaio SURMOUNT-1 (NEJM, 2022).',
          },
        ],
      },
      surpass2: {
        id: 'surpass2',
        tabLabel: 'SURPASS-2 · Controle glicêmico',
        programName: 'Estudo SURPASS-2 (Fase 3)',
        journalCitation: 'Frías et al. · New England Journal of Medicine, 2021',
        durationLabel: '40 semanas',
        sampleSize: 'n = 1.879 adultos com DM2',
        endpointTitle: 'Variação média da HbA1c em 40 semanas (pontos percentuais)',
        endpointSubtitle:
          'Adultos com diabetes mellitus tipo 2 em uso prévio de metformina (HbA1c basal média: 8,28%)',
        maxMagnitude: 2.5,
        axisTicks: ['0,0', '-0,5', '-1,0', '-1,5', '-2,0', '-2,5'],
        summary:
          'Comparou três doses semanais de tirzepatida ao agonista seletivo de GLP-1 semaglutida 1 mg na redução da hemoglobina glicada (HbA1c) em 40 semanas.',
        methodologyNote:
          'Dados referem-se à estimativa de regime de tratamento publicada no NEJM (2021). A escolha terapêutica para diabetes tipo 2 é sempre individualizada pelo médico.',
        dataPoints: [
          {
            id: 'sema-1',
            label: 'Semaglutida 1 mg',
            doseNote: 'Comparador ativo no estudo',
            value: -1.86,
            displayValue: '-1,86 p.p.',
            unit: 'HbA1c em 40 sem.',
            isComparator: true,
            detail:
              'Grupo comparador ativo (agonista seletivo de GLP-1) avaliado paralelamente no protocolo SURPASS-2.',
          },
          {
            id: 'tz-5',
            label: 'Tirzepatida 5 mg',
            doseNote: 'Dose semanal estudada',
            value: -2.01,
            displayValue: '-2,01 p.p.',
            unit: 'HbA1c em 40 sem.',
            detail:
              'Variação média de HbA1c observada no braço de 5 mg semanal em adultos com diabetes tipo 2.',
          },
          {
            id: 'tz-10',
            label: 'Tirzepatida 10 mg',
            doseNote: 'Dose semanal estudada',
            value: -2.24,
            displayValue: '-2,24 p.p.',
            unit: 'HbA1c em 40 sem.',
            detail:
              'Variação média de HbA1c registrada no braço de 10 mg semanal ao longo de 40 semanas.',
          },
          {
            id: 'tz-15',
            label: 'Tirzepatida 15 mg',
            doseNote: 'Dose semanal estudada',
            value: -2.3,
            displayValue: '-2,30 p.p.',
            unit: 'HbA1c em 40 sem.',
            detail:
              'Variação média de HbA1c observada no braço de 15 mg semanal do ensaio SURPASS-2 (NEJM, 2021).',
          },
        ],
      },
    },
    captions: {
      molecularTag: 'Fig. 01 · Ilustração molecular',
      molecularCaption:
        'Representação tridimensional conceitual da interação estrutural de um peptídeo incretínico dual com receptores GIP e GLP-1.',
      labTag: 'Fig. 02 · Pesquisa científica',
      labCaption:
        'Ambiente de pesquisa biomédica e análise laboratorial: a base metodológica do conhecimento farmacológico contemporâneo.',
      anatomyTag: 'Fig. 03 · Infográfico anatômico 3D',
      anatomyCaption:
        'Modelo anatômico ilustrativo da integração neuroendócrina entre sistema nervoso central, estômago e pâncreas.',
      habitsTag: 'Fig. 04 · Hábitos saudáveis',
      habitsCaption:
        'Alimentação equilibrada e prática regular de atividade física permanecem pilares indispensáveis do cuidado metabólico.',
      consultationTag: 'Fig. 05 · Acompanhamento médico',
      consultationCaption:
        'A avaliação clínica individualizada orienta indicação, dose, monitoramento de segurança e decisões compartilhadas.',
      editorialMotto: 'Ciência, conhecimento e cuidado.',
    },
  },

  es: {
    indexLabel: '03. Evidencia Científica Publicada',
    title: 'Estudios clínicos sobre la molécula tirzepatida',
    lead: 'Síntesis educativa de ensayos clínicos de fase 3 publicados en revistas médicas internacionales revisadas por pares sobre el principio activo tirzepatida.',
    attributionBannerTitle:
      'Separación institucional: estudios de la molécula frente a TZ15®',
    attributionBannerBody:
      'Los datos presentados provienen de publicaciones científicas independientes sobre medicamentos aprobados con tirzepatida (NEJM, 2021–2022). No corresponden ni deben atribuirse a la marca conceptual TZ15®. Los resultados varían individualmente y no están garantizados.',
    chartHint: 'Seleccione una barra del gráfico para consultar el detalle clínico del grupo estudiado',
    selectedBarLabel: 'Grupo seleccionado en el ensayo',
    methodologyHeading: 'Nota metodológica',
    studies: {
      surmount1: {
        id: 'surmount1',
        tabLabel: 'SURMOUNT-1 · Peso corporal',
        programName: 'Ensayo SURMOUNT-1 (Fase 3)',
        journalCitation: 'Jastreboff et al. · New England Journal of Medicine, 2022',
        durationLabel: '72 semanas',
        sampleSize: 'n = 2.539 adultos',
        endpointTitle: 'Cambio medio del peso corporal en 72 semanas (%)',
        endpointSubtitle:
          'Adultos sin diabetes con IMC ≥ 30 o IMC ≥ 27 con comorbilidad asociada (estimando de régimen de tratamiento)',
        maxMagnitude: 25,
        axisTicks: ['0%', '-5%', '-10%', '-15%', '-20%', '-25%'],
        summary:
          'Evaluó la tirzepatida semanal combinada con intervención en el estilo de vida (dieta equilibrada y ejercicio) frente a placebo durante 72 semanas.',
        methodologyNote:
          'Los valores reflejan promedios poblacionales del ensayo publicado; la respuesta individual varía ampliamente según factores médicos y hábitos de vida.',
        dataPoints: [
          {
            id: 'placebo',
            label: 'Placebo',
            doseNote: 'Intervención de estilo de vida',
            value: -3.1,
            displayValue: '-3,1%',
            unit: 'media en 72 sem.',
            isComparator: true,
            detail:
              'Grupo control con asesoramiento nutricional y actividad física sin fármaco activo.',
          },
          {
            id: 'tz-5',
            label: 'Tirzepatida 5 mg',
            doseNote: 'Dosis semanal estudiada',
            value: -15.0,
            displayValue: '-15,0%',
            unit: 'media en 72 sem.',
            detail:
              'Variación ponderal media observada en el grupo de 5 mg semanal junto a intervención de estilo de vida.',
          },
          {
            id: 'tz-10',
            label: 'Tirzepatida 10 mg',
            doseNote: 'Dosis semanal estudiada',
            value: -19.5,
            displayValue: '-19,5%',
            unit: 'media en 72 sem.',
            detail:
              'Variación ponderal media registrada en el grupo de 10 mg semanal tras titulación progresiva.',
          },
          {
            id: 'tz-15',
            label: 'Tirzepatida 15 mg',
            doseNote: 'Dosis semanal estudiada',
            value: -20.9,
            displayValue: '-20,9%',
            unit: 'media en 72 sem.',
            detail:
              'Variación ponderal media reportada en el brazo de 15 mg semanal del ensayo SURMOUNT-1 (NEJM, 2022).',
          },
        ],
      },
      surpass2: {
        id: 'surpass2',
        tabLabel: 'SURPASS-2 · Control glucémico',
        programName: 'Ensayo SURPASS-2 (Fase 3)',
        journalCitation: 'Frías et al. · New England Journal of Medicine, 2021',
        durationLabel: '40 semanas',
        sampleSize: 'n = 1.879 adultos con DM2',
        endpointTitle: 'Cambio medio de HbA1c en 40 semanas (puntos porcentuales)',
        endpointSubtitle:
          'Adultos con diabetes mellitus tipo 2 en tratamiento previo con metformina (HbA1c basal media: 8,28%)',
        maxMagnitude: 2.5,
        axisTicks: ['0,0', '-0,5', '-1,0', '-1,5', '-2,0', '-2,5'],
        summary:
          'Comparó tres dosis semanales de tirzepatida frente al agonista selectivo de GLP-1 semaglutida 1 mg en la reducción de HbA1c a 40 semanas.',
        methodologyNote:
          'Los datos corresponden al estimando de régimen de tratamiento publicado en NEJM (2021). Toda decisión terapéutica corresponde al médico tratante.',
        dataPoints: [
          {
            id: 'sema-1',
            label: 'Semaglutida 1 mg',
            doseNote: 'Comparador activo del ensayo',
            value: -1.86,
            displayValue: '-1,86 p.p.',
            unit: 'HbA1c en 40 sem.',
            isComparator: true,
            detail:
              'Grupo comparador activo (agonista selectivo de GLP-1) incluido en el ensayo SURPASS-2.',
          },
          {
            id: 'tz-5',
            label: 'Tirzepatida 5 mg',
            doseNote: 'Dosis semanal estudiada',
            value: -2.01,
            displayValue: '-2,01 p.p.',
            unit: 'HbA1c en 40 sem.',
            detail:
              'Cambio medio de HbA1c observado en el grupo de 5 mg semanal en adultos con diabetes tipo 2.',
          },
          {
            id: 'tz-10',
            label: 'Tirzepatida 10 mg',
            doseNote: 'Dosis semanal estudiada',
            value: -2.24,
            displayValue: '-2,24 p.p.',
            unit: 'HbA1c en 40 sem.',
            detail:
              'Cambio medio de HbA1c registrado en el grupo de 10 mg semanal durante 40 semanas.',
          },
          {
            id: 'tz-15',
            label: 'Tirzepatida 15 mg',
            doseNote: 'Dosis semanal estudiada',
            value: -2.3,
            displayValue: '-2,30 p.p.',
            unit: 'HbA1c en 40 sem.',
            detail:
              'Cambio medio de HbA1c reportado en el brazo de 15 mg semanal del ensayo SURPASS-2 (NEJM, 2021).',
          },
        ],
      },
    },
    captions: {
      molecularTag: 'Fig. 01 · Ilustración molecular',
      molecularCaption:
        'Representación tridimensional conceptual de la interacción estructural de un péptido incretínico dual con receptores GIP y GLP-1.',
      labTag: 'Fig. 02 · Investigación científica',
      labCaption:
        'Entorno de investigación biomédica y análisis de laboratorio: base metodológica del conocimiento farmacológico actual.',
      anatomyTag: 'Fig. 03 · Infografía anatómica 3D',
      anatomyCaption:
        'Modelo anatómico ilustrativo de la comunicación neuroendocrina entre el sistema nervioso central, el estómago y el páncreas.',
      habitsTag: 'Fig. 04 · Hábitos saludables',
      habitsCaption:
        'Una alimentación equilibrada y la actividad física regular siguen siendo pilares esenciales del cuidado metabólico.',
      consultationTag: 'Fig. 05 · Consulta médica',
      consultationCaption:
        'La valoración clínica individualizada define la indicación, la dosis, el seguimiento de seguridad y el cuidado compartido.',
      editorialMotto: 'Ciencia, conocimiento y cuidado.',
    },
  },

  de: {
    indexLabel: '03. Veröffentlichte Klinische Evidenz',
    title: 'Klinische Studien zum Wirkstoff Tirzepatid',
    lead: 'Sachliche Übersicht veröffentlichter Phase-3-Studien aus internationalen Peer-Review-Fachzeitschriften zum Wirkstoff Tirzepatid.',
    attributionBannerTitle:
      'Institutionelle Abgrenzung: Wirkstoff-Studien vs. Marke TZ15®',
    attributionBannerBody:
      'Die folgenden Kennzahlen stammen aus unabhängigen wissenschaftlichen Publikationen zu zugelassenen tirzepatidhaltigen Arzneimitteln (NEJM, 2021–2022). Sie gelten nicht für die Konzeptmarke TZ15®. Therapieergebnisse variieren individuell und sind nicht garantiert.',
    chartHint: 'Wählen Sie eine Säule im Diagramm, um den Studienkontext der jeweiligen Gruppe anzuzeigen',
    selectedBarLabel: 'Ausgewählte Studiengruppe',
    methodologyHeading: 'Methodischer Hinweis',
    studies: {
      surmount1: {
        id: 'surmount1',
        tabLabel: 'SURMOUNT-1 · Körpergewicht',
        programName: 'SURMOUNT-1-Studie (Phase 3)',
        journalCitation: 'Jastreboff et al. · New England Journal of Medicine, 2022',
        durationLabel: '72 Wochen',
        sampleSize: 'n = 2.539 Erwachsene',
        endpointTitle: 'Mittlere Veränderung des Körpergewichts nach 72 Wochen (%)',
        endpointSubtitle:
          'Erwachsene ohne Diabetes mit BMI ≥ 30 oder BMI ≥ 27 mit Begleiterkrankung (Treatment-Regimen-Estimand)',
        maxMagnitude: 25,
        axisTicks: ['0 %', '-5 %', '-10 %', '-15 %', '-20 %', '-25 %'],
        summary:
          'Untersuchte wöchentliches Tirzepatid begleitend zu Lebensstilmaßnahmen (Ernährung und Bewegung) im Vergleich zu Placebo über 72 Wochen.',
        methodologyNote:
          'Die Angaben stellen veröffentlichte Studiendurchschnittswerte dar; individuelle Verläufe hängen von medizinischen Faktoren, Dosierung und ärztlicher Begleitung ab.',
        dataPoints: [
          {
            id: 'placebo',
            label: 'Placebo',
            doseNote: 'Lebensstilintervention',
            value: -3.1,
            displayValue: '-3,1 %',
            unit: 'Mittelwert, 72 Wo.',
            isComparator: true,
            detail:
              'Kontrollgruppe mit strukturierter Ernährungs- und Bewegungsberatung ohne Wirkstoff.',
          },
          {
            id: 'tz-5',
            label: 'Tirzepatid 5 mg',
            doseNote: 'Untersuchte Wochendosis',
            value: -15.0,
            displayValue: '-15,0 %',
            unit: 'Mittelwert, 72 Wo.',
            detail:
              'Beobachtete mittlere Gewichtsveränderung in der 5-mg-Wochengruppe begleitend zu Lebensstilmaßnahmen.',
          },
          {
            id: 'tz-10',
            label: 'Tirzepatid 10 mg',
            doseNote: 'Untersuchte Wochendosis',
            value: -19.5,
            displayValue: '-19,5 %',
            unit: 'Mittelwert, 72 Wo.',
            detail:
              'Beobachtete mittlere Gewichtsveränderung in der 10-mg-Gruppe nach stufenweiser Aufdosierung.',
          },
          {
            id: 'tz-15',
            label: 'Tirzepatid 15 mg',
            doseNote: 'Untersuchte Wochendosis',
            value: -20.9,
            displayValue: '-20,9 %',
            unit: 'Mittelwert, 72 Wo.',
            detail:
              'Berichtete mittlere Gewichtsveränderung im 15-mg-Studienarm von SURMOUNT-1 (NEJM, 2022).',
          },
        ],
      },
      surpass2: {
        id: 'surpass2',
        tabLabel: 'SURPASS-2 · Blutzuckerkontrolle',
        programName: 'SURPASS-2-Studie (Phase 3)',
        journalCitation: 'Frías et al. · New England Journal of Medicine, 2021',
        durationLabel: '40 Wochen',
        sampleSize: 'n = 1.879 Erwachsene (Typ-2-DM)',
        endpointTitle: 'Mittlere HbA1c-Veränderung nach 40 Wochen (Prozentpunkte)',
        endpointSubtitle:
          'Erwachsene mit Typ-2-Diabetes unter Metformin-Basistherapie (Ausgangs-HbA1c im Mittel: 8,28 %)',
        maxMagnitude: 2.5,
        axisTicks: ['0,0', '-0,5', '-1,0', '-1,5', '-2,0', '-2,5'],
        summary:
          'Verglich drei wöchentliche Tirzepatid-Dosierungen mit dem selektiven GLP-1-Agonisten Semaglutid 1 mg hinsichtlich der HbA1c-Senkung über 40 Wochen.',
        methodologyNote:
          'Werte entsprechen dem veröffentlichten Treatment-Regimen-Estimand (NEJM, 2021). Die individuelle Therapieauswahl trifft stets die behandelnde Ärztin oder der Arzt.',
        dataPoints: [
          {
            id: 'sema-1',
            label: 'Semaglutid 1 mg',
            doseNote: 'Aktive Vergleichsgruppe',
            value: -1.86,
            displayValue: '-1,86 Pp.',
            unit: 'HbA1c, 40 Wo.',
            isComparator: true,
            detail:
              'Aktive Vergleichsgruppe (selektiver GLP-1-Rezeptoragonist) im Studienprotokoll SURPASS-2.',
          },
          {
            id: 'tz-5',
            label: 'Tirzepatid 5 mg',
            doseNote: 'Untersuchte Wochendosis',
            value: -2.01,
            displayValue: '-2,01 Pp.',
            unit: 'HbA1c, 40 Wo.',
            detail:
              'Beobachtete mittlere HbA1c-Veränderung in der 5-mg-Wochengruppe bei Typ-2-Diabetes.',
          },
          {
            id: 'tz-10',
            label: 'Tirzepatid 10 mg',
            doseNote: 'Untersuchte Wochendosis',
            value: -2.24,
            displayValue: '-2,24 Pp.',
            unit: 'HbA1c, 40 Wo.',
            detail:
              'Registrierte mittlere HbA1c-Veränderung in der 10-mg-Wochengruppe über 40 Wochen.',
          },
          {
            id: 'tz-15',
            label: 'Tirzepatid 15 mg',
            doseNote: 'Untersuchte Wochendosis',
            value: -2.3,
            displayValue: '-2,30 Pp.',
            unit: 'HbA1c, 40 Wo.',
            detail:
              'Berichtete mittlere HbA1c-Veränderung im 15-mg-Arm von SURPASS-2 (NEJM, 2021).',
          },
        ],
      },
    },
    captions: {
      molecularTag: 'Abb. 01 · Molekulare Illustration',
      molecularCaption:
        'Dreidimensionale Konzeptdarstellung der dualen Interaktion eines Inkretinpeptids mit GIP- und GLP-1-Rezeptoren.',
      labTag: 'Abb. 02 · Wissenschaftliche Forschung',
      labCaption:
        'Biomedizinische Laborforschung und analytische Präzision als Grundlage evidenzbasierter Pharmakologie.',
      anatomyTag: 'Abb. 03 · 3D-Anatomie-Infografik',
      anatomyCaption:
        'Anatomische Übersicht der neuroendokrinen Kommunikation zwischen zentralem Nervensystem, Magen und Bauchspeicheldrüse.',
      habitsTag: 'Abb. 04 · Gesunde Lebensweise',
      habitsCaption:
        'Ausgewogene Ernährung und regelmäßige Bewegung bleiben unverzichtbare Säulen jeder Stoffwechselbetreuung.',
      consultationTag: 'Abb. 05 · Ärztliche Beratung',
      consultationCaption:
        'Die individuelle ärztliche Untersuchung entscheidet über Indikation, Dosierung, Sicherheitskontrolle und Begleitung.',
      editorialMotto: 'Wissenschaft, Wissen und Fürsorge.',
    },
  },
};
