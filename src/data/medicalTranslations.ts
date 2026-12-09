import type { LanguageCode } from './translations';

export type MechanismStepId =
  | 'appetite'
  | 'satiety'
  | 'gastric'
  | 'insulin'
  | 'glucose';

export interface ClinicalBenefitItem {
  id: string;
  title: string;
  detail: string;
}

export interface IndicationItem {
  id: string;
  code: string;
  title: string;
  description: string;
}

export interface MechanismStep {
  id: MechanismStepId;
  number: string;
  organLabel: string;
  title: string;
  summary: string;
  physiologyDetail: string;
  receptorTag: string;
}

export interface SafetyConditionItem {
  id: string;
  title: string;
  detail: string;
}

export interface SideEffectItem {
  id: string;
  name: string;
  category: string;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ReferenceItem {
  id: string;
  organization: string;
  fullName: string;
  scope: string;
}

export interface MedicalPresentationContent {
  overview: {
    indexLabel: string;
    title: string;
    introLead: string;
    introBody: string;
    dualReceptorTitle: string;
    dualReceptorSubtitle: string;
    gipTitle: string;
    gipDescription: string;
    glp1Title: string;
    glp1Description: string;
    convergenceLabel: string;
    distinctionTitle: string;
    distinctionBody: string;
  };
  benefits: {
    indexLabel: string;
    title: string;
    lead: string;
    items: ClinicalBenefitItem[];
    variabilityNoticeTitle: string;
    variabilityNoticeBody: string;
  };
  indications: {
    indexLabel: string;
    title: string;
    lead: string;
    items: IndicationItem[];
    lifestyleNotice: string;
  };
  mechanism: {
    indexLabel: string;
    title: string;
    lead: string;
    interactiveHint: string;
    pathwayLabel: string;
    steps: MechanismStep[];
  };
  safety: {
    indexLabel: string;
    title: string;
    lead: string;
    contraindicationsTitle: string;
    contraindicationsIntro: string;
    contraindications: SafetyConditionItem[];
    contraindicationsFootnote: string;
    sideEffectsTitle: string;
    sideEffectsIntro: string;
    sideEffects: SideEffectItem[];
    urgentAlertTitle: string;
    urgentAlertBody: string;
    medicalSupervision: {
      indexLabel: string;
      title: string;
      body: string;
      pillars: string[];
      noSelfMedicationNote: string;
    };
  };
  faq: {
    indexLabel: string;
    title: string;
    lead: string;
    items: FaqItem[];
  };
  references: {
    heading: string;
    lead: string;
    items: ReferenceItem[];
    brandSeparationTitle: string;
    brandSeparationBody: string;
  };
}

export const MEDICAL_TRANSLATIONS: Record<LanguageCode, MedicalPresentationContent> = {
  pt: {
    overview: {
      indexLabel: '01. O que é a tirzepatida?',
      title: 'Uma molécula de ação dupla sobre receptores metabólicos',
      introLead:
        'A tirzepatida é uma substância utilizada em medicamentos aprovados para o tratamento do diabetes mellitus tipo 2 e para o controle crônico do peso, sempre conforme indicação médica.',
      introBody:
        'Seu diferencial farmacológico está na atuação simultânea sobre dois receptores incretínicos fisiológicos — GIP e GLP-1 — diretamente envolvidos na regulação do metabolismo energético, do controle glicêmico e dos sinais de apetite e saciedade.',
      dualReceptorTitle: 'Agonismo Duplo GIP + GLP-1',
      dualReceptorSubtitle: 'Atuação fisiológica coordenada em vias metabólicas complementares',
      gipTitle: 'Receptor GIP',
      gipDescription:
        'Polipeptídeo insulinotrópico dependente de glicose — participa da modulação metabólica e da resposta pancreática à glicose.',
      glp1Title: 'Receptor GLP-1',
      glp1Description:
        'Peptídeo semelhante ao glucagon-1 — atua na sinalização de saciedade, redução do apetite e controle glicêmico pós-prandial.',
      convergenceLabel: 'Regulação integrada da glicemia, do metabolismo e do apetite',
      distinctionTitle: 'Distinção entre evidência científica e conceito de marca TZ15®',
      distinctionBody:
        'As informações científicas desta apresentação referem-se à substância tirzepatida com base em literatura revisada por pares e documentos públicos da Anvisa e da EMA. Os elementos visuais e estruturais da marca TZ15® constituem estudo conceitual privado, cuja documentação regulatória específica deverá ser confirmada antes de qualquer publicação.',
    },
    benefits: {
      indexLabel: 'Síntese Clínica · Potenciais benefícios',
      title: 'Benefícios observados em estudos clínicos',
      lead: 'Evidências de estudos clínicos com medicamentos aprovados à base de tirzepatida descrevem potenciais impactos metabólicos e ponderais quando utilizados sob orientação médica:',
      items: [
        {
          id: 'weight-reduction',
          title: 'Auxílio na redução do peso corporal',
          detail: 'Suporte clínico à perda ponderal progressiva em pacientes elegíveis em acompanhamento médico.',
        },
        {
          id: 'satiety',
          title: 'Aumento da sensação de saciedade',
          detail: 'Reforço dos sinais fisiológicos de plenitude após as refeições, favorecendo melhor aderência alimentar.',
        },
        {
          id: 'appetite',
          title: 'Redução do apetite',
          detail: 'Modulação de vias neuroendócrinas ligadas à fome e ao consumo calórico diário.',
        },
        {
          id: 'glycemic',
          title: 'Melhora do controle glicêmico',
          detail: 'Auxílio na estabilização dos níveis de glicose no sangue em adultos com diabetes tipo 2.',
        },
        {
          id: 'maintenance',
          title: 'Auxílio na manutenção do peso perdido',
          detail: 'Contribuição para a sustentabilidade de longo prazo do manejo crônico do peso junto a hábitos saudáveis.',
        },
        {
          id: 'metabolic',
          title: 'Melhora de indicadores metabólicos',
          detail: 'Observação de impacto favorável em determinados parâmetros metabólicos associados ao excesso de peso.',
        },
      ],
      variabilityNoticeTitle: 'Individualidade da resposta clínica',
      variabilityNoticeBody:
        'Os resultados variam individualmente de acordo com características clínicas, adesão ao acompanhamento e estilo de vida, e não são garantidos.',
    },
    indications: {
      indexLabel: '04. Indicações Clínicas',
      title: 'Quando a tirzepatida pode ser indicada?',
      lead: 'A indicação de medicamentos à base de tirzepatida depende de diagnóstico individualizado e segue critérios estabelecidos em bula e diretrizes regulatórias:',
      items: [
        {
          id: 'dm2',
          code: 'DM2',
          title: 'Diabetes mellitus tipo 2',
          description:
            'Indicado para adultos com diabetes mellitus tipo 2 como adjuvante à dieta e à prática regular de exercícios para melhora do controle glicêmico.',
        },
        {
          id: 'bmi30',
          code: 'IMC ≥ 30',
          title: 'Adultos com obesidade',
          description:
            'Avaliação para controle crônico do peso em adultos com Índice de Massa Corporal (IMC) igual ou superior a 30 kg/m².',
        },
        {
          id: 'bmi27',
          code: 'IMC ≥ 27',
          title: 'Sobrepeso com condições associadas',
          description:
            'Adultos com IMC igual ou superior a 27 kg/m² associado a condições de saúde relacionadas ao excesso de peso, conforme julgamento clínico.',
        },
      ],
      lifestyleNotice:
        'O tratamento deve estar sempre associado à alimentação equilibrada, à prática orientada de atividade física e ao acompanhamento profissional contínuo.',
    },
    mechanism: {
      indexLabel: '02. Como funciona no organismo?',
      title: 'Mecanismo de ação fisiológico em 5 etapas',
      lead: 'Explore cada via de atuação da tirzepatida para compreender como a sinalização combinada em receptores GIP e GLP-1 apoia o equilíbrio metabólico.',
      interactiveHint: 'Selecione uma etapa do infográfico para visualizar o detalhamento fisiológico',
      pathwayLabel: 'Infográfico do mecanismo de ação da tirzepatida',
      steps: [
        {
          id: 'appetite',
          number: '01',
          organLabel: 'Sistema Nervoso Central',
          title: 'Regulação do apetite',
          summary: 'Atua em centros cerebrais responsáveis pelo controle da fome e da ingestão alimentar.',
          physiologyDetail:
            'Ao interagir com receptores incretínicos expressos em regiões hipotalâmicas reguladoras do balanço energético, a tirzepatida contribui para reduzir a sinalização de fome e modular o impulso alimentar.',
          receptorTag: 'Vias GIP + GLP-1',
        },
        {
          id: 'satiety',
          number: '02',
          organLabel: 'Eixo Intestino–Cérebro',
          title: 'Sinalização da saciedade',
          summary: 'Intensifica e prolonga a percepção fisiológica de satisfação após a alimentação.',
          physiologyDetail:
            'A ativação coordenada das vias incretínicas reforça a comunicação entre o trato gastrointestinal e o sistema nervoso central, promovendo sensação mais precoce e duradoura de saciedade.',
          receptorTag: 'Sinalização GLP-1 + GIP',
        },
        {
          id: 'gastric',
          number: '03',
          organLabel: 'Trato Gastrointestinal',
          title: 'Retardamento do esvaziamento gástrico',
          summary: 'Torna a passagem do alimento pelo estômago mais gradual após as refeições.',
          physiologyDetail:
            'A desaceleração transitória do esvaziamento gástrico colabora tanto para o prolongamento da saciedade quanto para a atenuação de picos glicêmicos logo após a ingestão de alimentos.',
          receptorTag: 'Modulação GLP-1',
        },
        {
          id: 'insulin',
          number: '04',
          organLabel: 'Pâncreas Endócrino',
          title: 'Secreção de insulina dependente da glicose',
          summary: 'Estimula a liberação fisiológica de insulina quando os níveis de glicose se elevam.',
          physiologyDetail:
            'A resposta pancreática ocorre de forma dependente da concentração de glicose circulante, favorecendo a captação adequada de glicose pelos tecidos sem estímulo desproporcional em glicemia baixa.',
          receptorTag: 'Ação GIP + GLP-1',
        },
        {
          id: 'glucose',
          number: '05',
          organLabel: 'Equilíbrio Metabólico',
          title: 'Regulação dos níveis de glicose no sangue',
          summary: 'Apoia a estabilidade da glicemia de jejum e pós-prandial ao longo do dia.',
          physiologyDetail:
            'Além do estímulo à insulina dependente de glicose, a modulação do glucagon e a melhora da sensibilidade metabólica contribuem para um perfil glicêmico mais equilibrado.',
          receptorTag: 'Homeostase Glicêmica',
        },
      ],
    },
    safety: {
      indexLabel: '05. Segurança Clínica',
      title: 'Contraindicações, precauções e possíveis efeitos colaterais',
      lead: 'A avaliação de segurança antecede qualquer prescrição e segue rigorosamente a bula aprovada e as normas regulatórias aplicáveis.',
      contraindicationsTitle: 'Contraindicações e precauções',
      contraindicationsIntro:
        'Antes de considerar o uso de medicamentos à base de tirzepatida, o médico avalia critérios específicos de contraindicação e cautela clínica:',
      contraindications: [
        {
          id: 'pregnancy',
          title: 'Gravidez',
          detail: 'Uso não recomendado durante a gestação; pacientes com potencial reprodutivo devem discutir planejamento e medidas adequadas com o médico.',
        },
        {
          id: 'allergy',
          title: 'Alergia aos componentes',
          detail: 'Contraindicado em casos de hipersensibilidade conhecida à tirzepatida ou a qualquer excipiente presente na formulação.',
        },
        {
          id: 'pancreatitis',
          title: 'Histórico de pancreatite',
          detail: 'Requer cautela rigorosa e avaliação médica detalhada; interromper e investigar imediatamente diante de suspeita clínica.',
        },
        {
          id: 'gi-disease',
          title: 'Doenças gastrointestinais graves',
          detail: 'Condições gastrointestinais severas, incluindo gastroparesia grave, exigem atenção especial devido ao efeito sobre o esvaziamento gástrico.',
        },
        {
          id: 'mtc',
          title: 'Carcinoma medular da tireoide (CMT)',
          detail: 'Contraindicado para pacientes com histórico pessoal ou familiar de carcinoma medular da tireoide.',
        },
        {
          id: 'men2',
          title: 'Neoplasia endócrina múltipla tipo 2 (NEM 2)',
          detail: 'Contraindicado para pessoas diagnosticadas com síndrome de neoplasia endócrina múltipla tipo 2.',
        },
      ],
      contraindicationsFootnote:
        'As contraindicações e advertências completas devem ser sempre consultadas na bula oficial e na regulamentação aplicável (Anvisa / EMA).',
      sideEffectsTitle: 'Possíveis efeitos colaterais',
      sideEffectsIntro:
        'Os eventos adversos mais frequentemente descritos são gastrointestinais, geralmente observados durante o início do tratamento ou no ajuste de dose:',
      sideEffects: [
        {
          id: 'nausea',
          name: 'Náuseas',
          category: 'Gastrointestinal',
          note: 'Frequentemente transitórias durante a adaptação inicial.',
        },
        {
          id: 'vomiting',
          name: 'Vômitos',
          category: 'Gastrointestinal',
          note: 'Exigem atenção à hidratação adequada.',
        },
        {
          id: 'diarrhea',
          name: 'Diarreia',
          category: 'Gastrointestinal',
          note: 'Pode ocorrer especialmente nas fases de escalonamento.',
        },
        {
          id: 'constipation',
          name: 'Constipação',
          category: 'Gastrointestinal',
          note: 'Relacionada à lentificação do trânsito digestivo.',
        },
        {
          id: 'discomfort',
          name: 'Desconforto abdominal',
          category: 'Gastrointestinal',
          note: 'Sensação de plenitude, distensão ou dor leve.',
        },
        {
          id: 'hypoglycemia',
          name: 'Possíveis episódios de hipoglicemia',
          category: 'Metabólico',
          note: 'Especialmente quando associada a determinados medicamentos para diabetes, como insulina ou sulfonilureias.',
        },
      ],
      urgentAlertTitle: 'Quando procurar atendimento médico imediato',
      urgentAlertBody:
        'Procure avaliação médica prontamente em caso de dor abdominal intensa e persistente (com ou sem irradiação para as costas) ou diante de qualquer sinal de reação alérgica grave, como inchaço no rosto, lábios ou garganta, dificuldade para respirar ou erupções cutâneas extensas.',
      medicalSupervision: {
        indexLabel: '06. Acompanhamento Médico',
        title: 'Avaliação clínica obrigatória antes e durante o tratamento',
        body: 'Somente um médico habilitado pode avaliar o histórico de saúde, solicitar exames pertinentes e determinar com segurança a indicação, a dose inicial, a progressão terapêutica, a duração e o acompanhamento necessários.',
        pillars: [
          'Diagnóstico e elegibilidade individualizados',
          'Definição segura de dose e monitoramento de tolerabilidade',
          'Revisão contínua de medicamentos concomitantes e metas clínicas',
        ],
        noSelfMedicationNote:
          'A automedicação oferece riscos à saúde. Medicamentos à base de tirzepatida exigem prescrição e acompanhamento médico regular.',
      },
    },
    faq: {
      indexLabel: '07. Perguntas Frequentes',
      title: 'Esclarecimentos essenciais sobre a tirzepatida',
      lead: 'Respostas objetivas, equilibradas e baseadas em referências científicas e regulatórias para apoiar a compreensão do tema.',
      items: [
        {
          id: 'what-is',
          question: 'O que é tirzepatida?',
          answer:
            'A tirzepatida é uma substância utilizada em medicamentos prescritos para o tratamento do diabetes mellitus tipo 2 e para o controle crônico do peso, atuando de forma dupla nos receptores GIP e GLP-1 envolvidos na regulação da glicemia, do metabolismo e do apetite.',
        },
        {
          id: 'how-works',
          question: 'Como ela atua no organismo?',
          answer:
            'Ela age simultaneamente sobre os receptores GIP e GLP-1, ajudando a regular o apetite, ampliar a sinalização de saciedade, retardar o esvaziamento gástrico, estimular a secreção de insulina dependente da glicose e contribuir para a regulação dos níveis de glicose no sangue.',
        },
        {
          id: 'who-can',
          question: 'Quem pode receber indicação médica?',
          answer:
            'A indicação médica pode abranger adultos com diabetes mellitus tipo 2, adultos com obesidade (IMC igual ou superior a 30) ou adultos com IMC igual ou superior a 27 associado a condições de saúde relacionadas ao excesso de peso — sempre após avaliação individualizada por um médico habilitado.',
        },
        {
          id: 'side-effects',
          question: 'Quais são os possíveis efeitos colaterais?',
          answer:
            'Os efeitos mais relatados incluem náuseas, vômitos, diarreia, constipação e desconforto abdominal, além de possíveis episódios de hipoglicemia, especialmente quando associada a determinados medicamentos para diabetes. Dor abdominal intensa e persistente ou sinais de reação alérgica grave exigem atendimento médico imediato.',
        },
        {
          id: 'supervision',
          question: 'É necessário acompanhamento médico?',
          answer:
            'Sim. A avaliação médica prévia e o acompanhamento contínuo são indispensáveis. Apenas um profissional habilitado pode definir se o tratamento é adequado, estabelecer a dose e a duração corretas e monitorar a segurança clínica. Não se deve praticar a automedicação.',
        },
        {
          id: 'lifestyle',
          question: 'O tratamento substitui alimentação saudável e exercícios?',
          answer:
            'Não. O uso de medicamentos à base de tirzepatida é parte de uma estratégia clínica integrada e deve estar sempre associado à alimentação equilibrada, à prática regular de atividade física e ao acompanhamento profissional.',
        },
        {
          id: 'results-same',
          question: 'Os resultados são iguais para todas as pessoas?',
          answer:
            'Não. A resposta ao tratamento varia de pessoa para pessoa, dependendo de fatores metabólicos, histórico de saúde, dose prescrita, tolerabilidade e hábitos de vida. Nenhum resultado clínico é garantido.',
        },
      ],
    },
    references: {
      heading: 'Referências institucionais e governança da informação',
      lead: 'O conteúdo informativo sobre a molécula tirzepatida baseia-se exclusivamente em fontes regulatórias e científicas reconhecidas:',
      items: [
        {
          id: 'anvisa',
          organization: 'Anvisa',
          fullName: 'Agência Nacional de Vigilância Sanitária',
          scope: 'Bulas oficiais, critérios regulatórios de indicação, contraindicações e farmacovigilância no Brasil.',
        },
        {
          id: 'ema',
          organization: 'EMA',
          fullName: 'European Medicines Agency',
          scope: 'Relatórios públicos de avaliação europeia (EPAR) e informações de segurança para agonistas GIP/GLP-1.',
        },
        {
          id: 'peer-reviewed',
          organization: 'Literatura Revisada por Pares',
          fullName: 'Publicações científicas internacionais revisadas por pares',
          scope: 'Estudos farmacológicos e clínicos publicados sobre a ação dupla GIP e GLP-1 da tirzepatida.',
        },
      ],
      brandSeparationTitle: 'Nota de transparência: Tirzepatida vs. TZ15®',
      brandSeparationBody:
        'As evidências científicas citadas referem-se à molécula tirzepatida em medicamentos aprovados pelas autoridades sanitárias. Esta apresentação é um estudo visual conceitual privado para a marca TZ15®; qualquer informação específica do produto, registro ou documentação regulatória da marca TZ15® deverá ser formalmente confirmada antes de eventual publicação.',
    },
  },

  es: {
    overview: {
      indexLabel: '01. ¿Qué es la tirzepatida?',
      title: 'Una molécula de acción dual sobre receptores metabólicos',
      introLead:
        'La tirzepatida es una sustancia utilizada en medicamentos aprobados para el tratamiento de la diabetes mellitus tipo 2 y el control crónico del peso, siempre bajo indicación médica.',
      introBody:
        'Su perfil farmacológico se basa en la activación simultánea de dos receptores incretínicos fisiológicos — GIP y GLP-1 — implicados directamente en la regulación del metabolismo energético, la glucemia y el apetito.',
      dualReceptorTitle: 'Agonismo Dual GIP + GLP-1',
      dualReceptorSubtitle: 'Acción fisiológica coordinada sobre vías metabólicas complementarias',
      gipTitle: 'Receptor GIP',
      gipDescription:
        'Polipéptido insulinotrópico dependiente de glucosa: interviene en la modulación metabólica y la respuesta pancreática a la glucosa.',
      glp1Title: 'Receptor GLP-1',
      glp1Description:
        'Péptido similar al glucagón tipo 1: participa en la señalización de saciedad, reducción del apetito y control glucémico posprandial.',
      convergenceLabel: 'Regulación integrada de la glucemia, el metabolismo y el apetito',
      distinctionTitle: 'Distinción entre evidencia científica y concepto de marca TZ15®',
      distinctionBody:
        'La información científica presentada corresponde a la sustancia tirzepatida según publicaciones revisadas por pares y documentos públicos de la Anvisa y la EMA. Los elementos visuales de TZ15® forman parte de un estudio conceptual privado cuya documentación específica deberá confirmarse antes de cualquier publicación.',
    },
    benefits: {
      indexLabel: 'Síntesis Clínica · Potenciales beneficios',
      title: 'Beneficios observados en estudios clínicos',
      lead: 'Los estudios clínicos de medicamentos aprobados a base de tirzepatida describen los siguientes beneficios potenciales bajo supervisión médica:',
      items: [
        {
          id: 'weight-reduction',
          title: 'Apoyo en la reducción del peso corporal',
          detail: 'Acompañamiento clínico para la disminución gradual del peso en adultos elegibles.',
        },
        {
          id: 'satiety',
          title: 'Aumento de la sensación de saciedad',
          detail: 'Refuerzo de las señales fisiológicas de plenitud después de las comidas.',
        },
        {
          id: 'appetite',
          title: 'Reducción del apetito',
          detail: 'Modulación de vías neuroendocrinas relacionadas con el hambre diaria.',
        },
        {
          id: 'glycemic',
          title: 'Mejora del control glucémico',
          detail: 'Contribución a la estabilidad de la glucosa sanguínea en personas con diabetes tipo 2.',
        },
        {
          id: 'maintenance',
          title: 'Apoyo al mantenimiento del peso perdido',
          detail: 'Soporte para la sostenibilidad a largo plazo junto a hábitos saludables.',
        },
        {
          id: 'metabolic',
          title: 'Mejora de indicadores metabólicos',
          detail: 'Efecto favorable observado en determinados parámetros metabólicos asociados al exceso de peso.',
        },
      ],
      variabilityNoticeTitle: 'Variabilidad individual de los resultados',
      variabilityNoticeBody:
        'Los resultados varían de una persona a otra según factores clínicos, adherencia y estilo de vida, y no están garantizados.',
    },
    indications: {
      indexLabel: '04. Indicaciones Clínicas',
      title: '¿Cuándo puede indicarse la tirzepatida?',
      lead: 'La indicación de medicamentos con tirzepatida requiere diagnóstico individualizado conforme a la ficha técnica y la regulación vigente:',
      items: [
        {
          id: 'dm2',
          code: 'DM2',
          title: 'Diabetes mellitus tipo 2',
          description:
            'Indicado en adultos con diabetes mellitus tipo 2 como complemento de la dieta y el ejercicio físico para mejorar el control glucémico.',
        },
        {
          id: 'bmi30',
          code: 'IMC ≥ 30',
          title: 'Adultos con obesidad',
          description:
            'Evaluación para control crónico del peso en adultos con un Índice de Masa Corporal (IMC) igual o superior a 30 kg/m².',
        },
        {
          id: 'bmi27',
          code: 'IMC ≥ 27',
          title: 'Sobrepeso con condiciones asociadas',
          description:
            'Adultos con IMC igual o superior a 27 kg/m² acompañado de afecciones relacionadas con el exceso de peso, según criterio médico.',
        },
      ],
      lifestyleNotice:
        'El tratamiento debe ir siempre acompañado de una alimentación equilibrada, actividad física regular y seguimiento profesional.',
    },
    mechanism: {
      indexLabel: '02. ¿Cómo actúa en el organismo?',
      title: 'Mecanismo de acción fisiológico en 5 etapas',
      lead: 'Explore cada etapa de acción de la tirzepatida para comprender cómo la activación combinada de GIP y GLP-1 favorece el equilibrio metabólico.',
      interactiveHint: 'Seleccione una etapa de la infografía para consultar su detalle fisiológico',
      pathwayLabel: 'Infografía del mecanismo de acción de la tirzepatida',
      steps: [
        {
          id: 'appetite',
          number: '01',
          organLabel: 'Sistema Nervioso Central',
          title: 'Regulación del apetito',
          summary: 'Actúa sobre centros cerebrales vinculados con el control del hambre y la ingesta.',
          physiologyDetail:
            'Al interactuar con receptores incretínicos en regiones hipotalámicas reguladoras del equilibrio energético, ayuda a modular el apetito y el impulso alimentario.',
          receptorTag: 'Vías GIP + GLP-1',
        },
        {
          id: 'satiety',
          number: '02',
          organLabel: 'Eje Intestino–Cerebro',
          title: 'Señalización de la saciedad',
          summary: 'Refuerza y prolonga la sensación fisiológica de plenitud tras comer.',
          physiologyDetail:
            'La señalización coordinada entre el tracto digestivo y el sistema nervioso central favorece una saciedad más temprana y sostenida.',
          receptorTag: 'Señal GLP-1 + GIP',
        },
        {
          id: 'gastric',
          number: '03',
          organLabel: 'Tracto Gastrointestinal',
          title: 'Retraso del vaciamiento gástrico',
          summary: 'Hace más gradual el paso de los alimentos desde el estómago.',
          physiologyDetail:
            'Un vaciamiento gástrico más pausado contribuye a prolongar la saciedad y a moderar las elevaciones bruscas de glucosa después de las comidas.',
          receptorTag: 'Modulación GLP-1',
        },
        {
          id: 'insulin',
          number: '04',
          organLabel: 'Páncreas Endocrino',
          title: 'Secreción de insulina dependiente de glucosa',
          summary: 'Estimula la liberación fisiológica de insulina cuando la glucosa sanguínea aumenta.',
          physiologyDetail:
            'La respuesta insulínica se produce de forma dependiente del nivel de glucosa circulante, apoyando una respuesta metabólica proporcionada.',
          receptorTag: 'Acción GIP + GLP-1',
        },
        {
          id: 'glucose',
          number: '05',
          organLabel: 'Equilibrio Metabólico',
          title: 'Regulación de los niveles de glucosa',
          summary: 'Favorece la estabilidad de la glucemia en ayunas y posprandial.',
          physiologyDetail:
            'Junto con la secreción de insulina dependiente de glucosa, la modulación del glucagón apoya un control glucémico equilibrado.',
          receptorTag: 'Homeostasis Glucémica',
        },
      ],
    },
    safety: {
      indexLabel: '05. Seguridad Clínica',
      title: 'Contraindicaciones, precauciones y posibles efectos secundarios',
      lead: 'La evaluación de seguridad es indispensable antes de iniciar cualquier terapia y se ajusta estrictamente a la ficha técnica y la normativa aplicable.',
      contraindicationsTitle: 'Contraindicaciones y precauciones',
      contraindicationsIntro:
        'El médico evalúa cuidadosamente las siguientes contraindicaciones y precauciones clínicas antes de cualquier prescripción:',
      contraindications: [
        {
          id: 'pregnancy',
          title: 'Embarazo',
          detail: 'No se recomienda su uso durante el embarazo; las pacientes en edad fértil deben consultar planificación y cuidados con su médico.',
        },
        {
          id: 'allergy',
          title: 'Alergia a los componentes',
          detail: 'Contraindicado ante hipersensibilidad conocida a la tirzepatida o a cualquiera de los excipientes de la formulación.',
        },
        {
          id: 'pancreatitis',
          title: 'Antecedentes de pancreatitis',
          detail: 'Exige extrema precaución y valoración médica detallada; debe suspenderse y evaluarse ante sospecha clínica.',
        },
        {
          id: 'gi-disease',
          title: 'Enfermedades gastrointestinales graves',
          detail: 'Trastornos digestivos severos, incluida la gastroparesia grave, requieren cautela por el efecto sobre el vaciamiento gástrico.',
        },
        {
          id: 'mtc',
          title: 'Carcinoma medular de tiroides (CMT)',
          detail: 'Contraindicado en personas con antecedentes personales o familiares de carcinoma medular de tiroides.',
        },
        {
          id: 'men2',
          title: 'Neoplasia endocrina múltiple tipo 2 (NEM 2)',
          detail: 'Contraindicado en pacientes diagnosticados con síndrome de neoplasia endocrina múltiple tipo 2.',
        },
      ],
      contraindicationsFootnote:
        'Las contraindicaciones y advertencias completas deben verificarse siempre en el prospecto oficial y la normativa vigente (Anvisa / EMA).',
      sideEffectsTitle: 'Posibles efectos secundarios',
      sideEffectsIntro:
        'Los efectos adversos notificados con mayor frecuencia son gastrointestinales, especialmente al inicio o durante el ajuste de dosis:',
      sideEffects: [
        {
          id: 'nausea',
          name: 'Náuseas',
          category: 'Gastrointestinal',
          note: 'Habitualmente transitorias durante la fase de adaptación.',
        },
        {
          id: 'vomiting',
          name: 'Vómitos',
          category: 'Gastrointestinal',
          note: 'Requieren vigilancia de una hidratación adecuada.',
        },
        {
          id: 'diarrhea',
          name: 'Diarrea',
          category: 'Gastrointestinal',
          note: 'Puede manifestarse principalmente durante el ajuste de dosis.',
        },
        {
          id: 'constipation',
          name: 'Estreñimiento',
          category: 'Gastrointestinal',
          note: 'Relacionado con el tránsito digestivo más lento.',
        },
        {
          id: 'discomfort',
          name: 'Malestar abdominal',
          category: 'Gastrointestinal',
          note: 'Sensación de plenitud, distensión o molestia leve.',
        },
        {
          id: 'hypoglycemia',
          name: 'Posibles episodios de hipoglucemia',
          category: 'Metabólico',
          note: 'Especialmente cuando se combina con ciertos medicamentos para la diabetes como insulina o sulfonilureas.',
        },
      ],
      urgentAlertTitle: 'Cuándo buscar atención médica de inmediato',
      urgentAlertBody:
        'Busque atención médica urgente ante dolor abdominal intenso y persistente (con o sin irradiación hacia la espalda) o ante signos de reacción alérgica grave, como hinchazón en rostro, labios o garganta, dificultad para respirar o erupción cutánea extensa.',
      medicalSupervision: {
        indexLabel: '06. Seguimiento Médico',
        title: 'Evaluación médica obligatoria antes y durante el tratamiento',
        body: 'Únicamente un profesional sanitario habilitado puede determinar la indicación, la dosis adecuada, la duración y el seguimiento clínico necesarios para cada paciente.',
        pillars: [
          'Valoración clínica e historia médica individualizadas',
          'Ajuste seguro de dosis y monitoreo de tolerabilidad',
          'Revisión periódica de terapias concomitantes y objetivos de salud',
        ],
        noSelfMedicationNote:
          'No se debe fomentar ni practicar la automedicación. Los medicamentos con tirzepatida requieren prescripción y seguimiento médico continuo.',
      },
    },
    faq: {
      indexLabel: '07. Preguntas Frecuentes',
      title: 'Aclaraciones clave sobre la tirzepatida',
      lead: 'Respuestas claras y equilibradas respaldadas por referencias científicas y regulatorias reconocidas.',
      items: [
        {
          id: 'what-is',
          question: '¿Qué es la tirzepatida?',
          answer:
            'Es una sustancia utilizada en medicamentos recetados para el tratamiento de la diabetes tipo 2 y el control crónico del peso, que actúa sobre los receptores GIP y GLP-1 implicados en el metabolismo, la glucemia y el apetito.',
        },
        {
          id: 'how-works',
          question: '¿Cómo actúa en el organismo?',
          answer:
            'Activa de forma combinada los receptores GIP y GLP-1, apoyando la regulación del apetito, la señalización de saciedad, el retraso del vaciamiento gástrico, la secreción de insulina dependiente de glucosa y la regulación de la glucemia.',
        },
        {
          id: 'who-can',
          question: '¿Quién puede recibir indicación médica?',
          answer:
            'Adultos con diabetes mellitus tipo 2, adultos con obesidad (IMC ≥ 30) o adultos con IMC ≥ 27 asociado a afecciones relacionadas con el exceso de peso, siempre previa valoración médica individual.',
        },
        {
          id: 'side-effects',
          question: '¿Cuáles son los posibles efectos secundarios?',
          answer:
            'Incluyen náuseas, vómitos, diarrea, estreñimiento y malestar abdominal, además de posibles episodios de hipoglucemia, especialmente en combinación con ciertos fármacos para la diabetes. Ante dolor abdominal intenso y persistente o síntomas de alergia grave, se debe acudir a atención médica inmediata.',
        },
        {
          id: 'supervision',
          question: '¿Es necesario seguimiento médico?',
          answer:
            'Sí. La evaluación previa y el control médico periódico son esenciales para determinar indicación, dosis, duración y seguridad. Nunca se debe recurrir a la automedicación.',
        },
        {
          id: 'lifestyle',
          question: '¿El tratamiento sustituye la alimentación saludable y el ejercicio?',
          answer:
            'No. Siempre debe complementarse con una alimentación equilibrada, actividad física regular y acompañamiento profesional.',
        },
        {
          id: 'results-same',
          question: '¿Los resultados son iguales para todas las personas?',
          answer:
            'No. Los resultados varían individualmente según factores clínicos, adherencia y hábitos de vida, y no están garantizados.',
        },
      ],
    },
    references: {
      heading: 'Referencias institucionales y rigor informativo',
      lead: 'El contenido educativo sobre la molécula tirzepatida se fundamenta en fuentes regulatorias y publicaciones científicas revisadas por pares:',
      items: [
        {
          id: 'anvisa',
          organization: 'Anvisa',
          fullName: 'Agência Nacional de Vigilância Sanitária',
          scope: 'Información regulatoria, fichas técnicas aprobadas, contraindicaciones y farmacovigilancia.',
        },
        {
          id: 'ema',
          organization: 'EMA',
          fullName: 'European Medicines Agency',
          scope: 'Informes Públicos Europeos de Evaluación (EPAR) y perfiles de seguridad de agonistas GIP/GLP-1.',
        },
        {
          id: 'peer-reviewed',
          organization: 'Publicaciones Revisadas por Pares',
          fullName: 'Literatura científica médica revisada por pares',
          scope: 'Estudios farmacológicos y clínicos publicados sobre el agonismo dual GIP y GLP-1.',
        },
      ],
      brandSeparationTitle: 'Nota de diferenciación: Tirzepatida frente a TZ15®',
      brandSeparationBody:
        'La evidencia científica citada corresponde a la molécula tirzepatida en medicamentos aprobados. Los elementos de la marca TZ15® constituyen una presentación conceptual privada cuya documentación específica deberá confirmarse antes de cualquier publicación.',
    },
  },

  de: {
    overview: {
      indexLabel: '01. Was ist Tirzepatid?',
      title: 'Ein duales Wirkprinzip an metabolischen Rezeptoren',
      introLead:
        'Tirzepatid ist ein Wirkstoff, der in zugelassenen Arzneimitteln zur Behandlung von Typ-2-Diabetes sowie zum chronischen Gewichtsmanagement nach ärztlicher Verordnung eingesetzt wird.',
      introBody:
        'Pharmakologisch wirkt Tirzepatid gleichzeitig an zwei körpereigenen Inkretin-Rezeptoren — GIP und GLP-1 —, die maßgeblich an der Steuerung von Stoffwechsel, Blutzucker und Appetit beteiligt sind.',
      dualReceptorTitle: 'Dualer GIP- + GLP-1-Agonismus',
      dualReceptorSubtitle: 'Koordinierte physiologische Wirkung über sich ergänzende Stoffwechselwege',
      gipTitle: 'GIP-Rezeptor',
      gipDescription:
        'Glukoseabhängiges insulinotropes Polypeptid — beteiligt an der metabolischen Steuerung und der glukoseabhängigen Insulinantwort.',
      glp1Title: 'GLP-1-Rezeptor',
      glp1Description:
        'Glucagon-like Peptide-1 — unterstützt Sättigungssignale, Appetitregulation und die postprandiale Blutzuckerkontrolle.',
      convergenceLabel: 'Integrierte Regulation von Blutzucker, Stoffwechsel und Appetit',
      distinctionTitle: 'Abgrenzung zwischen wissenschaftlicher Evidenz und Marke TZ15®',
      distinctionBody:
        'Die dargestellten wissenschaftlichen Informationen beziehen sich allgemein auf den Wirkstoff Tirzepatid auf Grundlage von Peer-Review-Publikationen sowie öffentlichen Bewertungen von Anvisa und EMA. Alle markenspezifischen Angaben zu TZ15® dienen der privaten Konzeptpräsentation und müssen vor einer Veröffentlichung dokumentarisch bestätigt werden.',
    },
    benefits: {
      indexLabel: 'Klinische Übersicht · Potenzielle Vorteile',
      title: 'In klinischen Studien beobachtete Effekte',
      lead: 'Klinische Studien zu zugelassenen tirzepatidhaltigen Arzneimitteln beschreiben unter ärztlicher Betreuung folgende potenzielle Effekte:',
      items: [
        {
          id: 'weight-reduction',
          title: 'Unterstützung der Gewichtsreduktion',
          detail: 'Klinische Begleitung einer schrittweisen Reduktion des Körpergewichts bei geeigneten Patienten.',
        },
        {
          id: 'satiety',
          title: 'Steigerung des Sättigungsgefühls',
          detail: 'Verstärkung physiologischer Sättigungssignale nach den Mahlzeiten.',
        },
        {
          id: 'appetite',
          title: 'Verringerung des Appetits',
          detail: 'Modulation neuroendokriner Signalwege, die Hungergefühl und Energieaufnahme steuern.',
        },
        {
          id: 'glycemic',
          title: 'Verbesserung der Blutzuckerkontrolle',
          detail: 'Unterstützung stabilerer Blutzuckerwerte bei Erwachsenen mit Typ-2-Diabetes.',
        },
        {
          id: 'maintenance',
          title: 'Unterstützung beim Erhalt des Gewichtsverlusts',
          detail: 'Beitrag zur langfristigen Stabilisierung im Rahmen eines chronischen Gewichtsmanagements.',
        },
        {
          id: 'metabolic',
          title: 'Verbesserung metabolischer Parameter',
          detail: 'Beobachtete günstige Einflüsse auf bestimmte gewichtsassoziierte Stoffwechselmarker.',
        },
      ],
      variabilityNoticeTitle: 'Individuelle Therapieantwort',
      variabilityNoticeBody:
        'Die Ergebnisse fallen individuell unterschiedlich aus und können nicht garantiert werden.',
    },
    indications: {
      indexLabel: '04. Klinische Indikationen',
      title: 'Wann kann Tirzepatid ärztlich angezeigt sein?',
      lead: 'Eine Verordnung tirzepatidhaltiger Arzneimittel erfolgt stets nach individueller ärztlicher Diagnose gemäß Fachinformation und Zulassung:',
      items: [
        {
          id: 'dm2',
          code: 'Typ-2-DM',
          title: 'Diabetes mellitus Typ 2',
          description:
            'Zur Behandlung von Erwachsenen mit Typ-2-Diabetes begleitend zu Ernährungsumstellung und körperlicher Aktivität.',
        },
        {
          id: 'bmi30',
          code: 'BMI ≥ 30',
          title: 'Erwachsene mit Adipositas',
          description:
            'Ärztliche Prüfung zum chronischen Gewichtsmanagement bei einem Body-Mass-Index (BMI) von mindestens 30 kg/m².',
        },
        {
          id: 'bmi27',
          code: 'BMI ≥ 27',
          title: 'Übergewicht mit Begleiterkrankungen',
          description:
            'Erwachsene mit einem BMI von mindestens 27 kg/m² bei gleichzeitig vorliegenden gewichtsbedingten Gesundheitsstörungen.',
        },
      ],
      lifestyleNotice:
        'Die Behandlung muss stets mit ausgewogener Ernährung, regelmäßiger körperlicher Bewegung und fachärztlicher Begleitung kombiniert werden.',
    },
    mechanism: {
      indexLabel: '02. Wie wirkt es im Körper?',
      title: 'Physiologischer Wirkmechanismus in 5 Schritten',
      lead: 'Wählen Sie eine Stufe der Infografik aus, um das Zusammenspiel der GIP- und GLP-1-Signalwege im Organismus nachzuvollziehen.',
      interactiveHint: 'Klicken Sie auf einen Schritt der Infografik für die physiologische Erläuterung',
      pathwayLabel: 'Infografik zum Wirkmechanismus von Tirzepatid',
      steps: [
        {
          id: 'appetite',
          number: '01',
          organLabel: 'Zentrales Nervensystem',
          title: 'Appetitregulation',
          summary: 'Wirkt auf zentrale Hirnareale, die Hunger und Nahrungsaufnahme steuern.',
          physiologyDetail:
            'Über Inkretin-Rezeptoren in energie­regulierenden Regionen des Hypothalamus trägt Tirzepatid dazu bei, Hungersignale zu dämpfen und die Kalorienaufnahme zu regulieren.',
          receptorTag: 'GIP- + GLP-1-Wege',
        },
        {
          id: 'satiety',
          number: '02',
          organLabel: 'Darm–Hirn-Achse',
          title: 'Sättigungssignalisierung',
          summary: 'Verstärkt und verlängert das physiologische Sättigungsgefühl nach dem Essen.',
          physiologyDetail:
            'Die koordinierte Aktivierung von GIP- und GLP-1-Signalwegen verbessert die Rückmeldung zwischen Verdauungstrakt und zentralem Nervensystem.',
          receptorTag: 'GLP-1- + GIP-Signal',
        },
        {
          id: 'gastric',
          number: '03',
          organLabel: 'Magen-Darm-Trakt',
          title: 'Verzögerung der Magenentleerung',
          summary: 'Verlangsamt den Weitertransport der Nahrung nach den Mahlzeiten.',
          physiologyDetail:
            'Eine vorübergehend verlangsamte Magenentleerung verlängert das Sättigungsgefühl und glättet postprandiale Blutzuckerspitzen.',
          receptorTag: 'GLP-1-Modulation',
        },
        {
          id: 'insulin',
          number: '04',
          organLabel: 'Endokrines Pankreas',
          title: 'Glukoseabhängige Insulinfreisetzung',
          summary: 'Fördert die physiologische Insulinausschüttung bei erhöhtem Blutzucker.',
          physiologyDetail:
            'Die Stimulation der Bauchspeicheldrüse erfolgt abhängig von der aktuellen Glukosekonzentration im Blut und unterstützt eine bedarfsgerechte Regulation.',
          receptorTag: 'GIP- + GLP-1-Wirkung',
        },
        {
          id: 'glucose',
          number: '05',
          organLabel: 'Stoffwechselgleichgewicht',
          title: 'Regulation des Blutzuckerspiegels',
          summary: 'Unterstützt ausgeglichenere Nüchtern- und postprandiale Glukosewerte.',
          physiologyDetail:
            'Zusammen mit der glukoseabhängigen Insulinfreisetzung trägt die Modulation von Glukagon zu einem stabileren Blutzuckerprofil bei.',
          receptorTag: 'Glukose-Homöostase',
        },
      ],
    },
    safety: {
      indexLabel: '05. Klinische Sicherheit',
      title: 'Gegenanzeigen, Vorsichtsmaßnahmen und mögliche Nebenwirkungen',
      lead: 'Vor jeder Verordnung steht eine sorgfältige ärztliche Sicherheitsprüfung gemäß Fachinformation und geltender Regulierung.',
      contraindicationsTitle: 'Gegenanzeigen und Vorsichtsmaßnahmen',
      contraindicationsIntro:
        'Folgende klinische Einschränkungen und Vorsichtsmaßnahmen müssen vor Therapiebeginn ärztlich abgeklärt werden:',
      contraindications: [
        {
          id: 'pregnancy',
          title: 'Schwangerschaft',
          detail: 'Die Anwendung während der Schwangerschaft wird nicht empfohlen; bei Kinderwunsch ist eine frühzeitige ärztliche Beratung erforderlich.',
        },
        {
          id: 'allergy',
          title: 'Überempfindlichkeit gegen Bestandteile',
          detail: 'Kontraindiziert bei bekannter Allergie gegen Tirzepatid oder einen der sonstigen Bestandteile.',
        },
        {
          id: 'pancreatitis',
          title: 'Vorgeschichte einer Pankreatitis',
          detail: 'Erfordert besondere ärztliche Vorsicht; bei klinischem Verdacht auf Pankreatitis ist eine sofortige Abklärung notwendig.',
        },
        {
          id: 'gi-disease',
          title: 'Schwere Magen-Darm-Erkrankungen',
          detail: 'Schwere gastrointestinale Erkrankungen einschließlich schwerer Gastroparese erfordern besondere Zurückhaltung.',
        },
        {
          id: 'mtc',
          title: 'Medulläres Schilddrüsenkarzinom (MTC)',
          detail: 'Vorsicht bzw. Gegenanzeige bei persönlicher oder familiärer Vorgeschichte eines medullären Schilddrüsenkarzinoms gemäß Fachinformation.',
        },
        {
          id: 'men2',
          title: 'Multiple endokrine Neoplasie Typ 2 (MEN 2)',
          detail: 'Gegenanzeige bzw. strenger Warnhinweis bei diagnostiziertem MEN-2-Syndrom gemäß geltender Fachinformation.',
        },
      ],
      contraindicationsFootnote:
        'Maßgeblich sind stets die vollständige Fach- und Gebrauchsinformation sowie die jeweils geltenden regulatorischen Vorgaben (Anvisa / EMA).',
      sideEffectsTitle: 'Mögliche Nebenwirkungen',
      sideEffectsIntro:
        'Am häufigsten treten gastrointestinale Beschwerden auf, insbesondere zu Beginn der Anwendung oder bei Dosissteigerungen:',
      sideEffects: [
        {
          id: 'nausea',
          name: 'Übelkeit',
          category: 'Gastrointestinal',
          note: 'Häufig vorübergehend während der Eingewöhnungsphase.',
        },
        {
          id: 'vomiting',
          name: 'Erbrechen',
          category: 'Gastrointestinal',
          note: 'Auf ausreichende Flüssigkeitszufuhr ist zu achten.',
        },
        {
          id: 'diarrhea',
          name: 'Durchfall',
          category: 'Gastrointestinal',
          note: 'Kann besonders während der Dosistitration auftreten.',
        },
        {
          id: 'constipation',
          name: 'Verstopfung',
          category: 'Gastrointestinal',
          note: 'Steht im Zusammenhang mit verlangsamter Magen-Darm-Passage.',
        },
        {
          id: 'discomfort',
          name: 'Bauchbeschwerden',
          category: 'Gastrointestinal',
          note: 'Völlegefühl, Blähungen oder leichte abdominelle Beschwerden.',
        },
        {
          id: 'hypoglycemia',
          name: 'Mögliche Hypoglykämien',
          category: 'Metabolisch',
          note: 'Insbesondere in Kombination mit bestimmten Diabetesmedikamenten wie Insulin oder Sulfonylharnstoffen.',
        },
      ],
      urgentAlertTitle: 'Wann sofort ärztliche Hilfe erforderlich ist',
      urgentAlertBody:
        'Suchen Sie umgehend ärztliche Hilfe auf, wenn starke und anhaltende Bauchschmerzen (gegebenenfalls mit Ausstrahlung in den Rücken) oder Anzeichen einer schweren allergischen Reaktion auftreten — etwa Schwellungen im Gesicht, an Lippen oder Rachen, Atemnot oder ausgeprägter Hautausschlag.',
      medicalSupervision: {
        indexLabel: '06. Ärztliche Begleitung',
        title: 'Medizinische Beurteilung vor und während der Therapie',
        body: 'Nur eine approbierte Ärztin oder ein approbierter Arzt kann Indikation, Dosierung, Behandlungsdauer und notwendige Verlaufskontrollen sicher festlegen.',
        pillars: [
          'Individuelle Anamnese und Indikationsprüfung',
          'Kontrollierte Dosisanpassung und Verträglichkeitsüberwachung',
          'Regelmäßige Prüfung begleitender Medikationen und Therapieziele',
        ],
        noSelfMedicationNote:
          'Von einer Selbstmedikation ist ausdrücklich abzuraten. Tirzepatidhaltige Arzneimittel erfordern ärztliche Verschreibung und kontinuierliche Begleitung.',
      },
    },
    faq: {
      indexLabel: '07. Häufig gestellte Fragen',
      title: 'Zentrale Fragen zu Tirzepatid',
      lead: 'Sachliche, verständliche Antworten auf Basis regulatorischer und wissenschaftlicher Quellen.',
      items: [
        {
          id: 'what-is',
          question: 'Was ist Tirzepatid?',
          answer:
            'Tirzepatid ist ein Wirkstoff in verschreibungspflichtigen Arzneimitteln zur Behandlung von Typ-2-Diabetes und zum chronischen Gewichtsmanagement. Er wirkt an den Rezeptoren GIP und GLP-1, die Stoffwechsel, Blutzucker und Appetit regulieren.',
        },
        {
          id: 'how-works',
          question: 'Wie wirkt Tirzepatid im Körper?',
          answer:
            'Über die duale Aktivierung von GIP- und GLP-1-Rezeptoren unterstützt es die Appetitregulation, verstärkt Sättigungssignale, verzögert die Magenentleerung, fördert die glukoseabhängige Insulinfreisetzung und stabilisiert den Blutzuckerspiegel.',
        },
        {
          id: 'who-can',
          question: 'Wer kann eine ärztliche Indikation erhalten?',
          answer:
            'Erwachsene mit Typ-2-Diabetes, Erwachsene mit Adipositas (BMI ≥ 30) oder Erwachsene mit einem BMI ≥ 27 und gewichtsbedingten Begleiterkrankungen — stets nach individueller ärztlicher Beurteilung.',
        },
        {
          id: 'side-effects',
          question: 'Welche Nebenwirkungen sind möglich?',
          answer:
            'Zu den möglichen Nebenwirkungen zählen Übelkeit, Erbrechen, Durchfall, Verstopfung und Bauchbeschwerden sowie mögliche Hypoglykämien, insbesondere bei gleichzeitiger Einnahme bestimmter Diabetesmedikamente. Bei starken, anhaltenden Bauchschmerzen oder Anzeichen einer schweren allergischen Reaktion ist sofort ärztliche Hilfe einzuholen.',
        },
        {
          id: 'supervision',
          question: 'Ist eine ärztliche Begleitung notwendig?',
          answer:
            'Ja. Eine ärztliche Voruntersuchung und fortlaufende Betreuung sind unverzichtbar, um Indikation, Dosierung, Dauer und Sicherheit zu bestimmen. Selbstmedikation sollte vermieden werden.',
        },
        {
          id: 'lifestyle',
          question: 'Ersetzt die Behandlung gesunde Ernährung und Bewegung?',
          answer:
            'Nein. Die medikamentöse Behandlung ist stets Teil eines Gesamtkonzepts aus ausgewogener Ernährung, körperlicher Aktivität und professioneller Begleitung.',
        },
        {
          id: 'results-same',
          question: 'Sind die Ergebnisse bei allen Menschen gleich?',
          answer:
            'Nein. Die individuelle Reaktion hängt von gesundheitlichen Voraussetzungen, Verträglichkeit und Lebensstil ab; bestimmte Ergebnisse können nicht garantiert werden.',
        },
      ],
    },
    references: {
      heading: 'Institutionelle Referenzen & Informationstransparenz',
      lead: 'Die fachlichen Erläuterungen zum Wirkstoff Tirzepatid stützen sich auf anerkannte regulatorische und wissenschaftliche Quellen:',
      items: [
        {
          id: 'anvisa',
          organization: 'Anvisa',
          fullName: 'Agência Nacional de Vigilância Sanitária',
          scope: 'Zulassungsdokumente, Indikationskriterien, Gegenanzeigen und Pharmakovigilanz.',
        },
        {
          id: 'ema',
          organization: 'EMA',
          fullName: 'European Medicines Agency',
          scope: 'Europäische Öffentliche Beurteilungsberichte (EPAR) und Sicherheitsinformationen zu GIP/GLP-1-Agonisten.',
        },
        {
          id: 'peer-reviewed',
          organization: 'Peer-Review-Publikationen',
          fullName: 'Wissenschaftliche Fachpublikationen mit Peer-Review',
          scope: 'Veröffentlichte pharmakologische und klinische Studien zum dualen GIP/GLP-1-Wirkprinzip.',
        },
      ],
      brandSeparationTitle: 'Hinweis zur Abgrenzung: Tirzepatid vs. TZ15®',
      brandSeparationBody:
        'Die zitierten wissenschaftlichen Erkenntnisse beziehen sich allgemein auf den Wirkstoff Tirzepatid in zugelassenen Arzneimitteln. Diese Präsentation ist eine private visuelle Konzeptstudie für TZ15®; jede spezifische Produktdokumentation von TZ15® muss vor einer Veröffentlichung bestätigt werden.',
    },
  },
};
