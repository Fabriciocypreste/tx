import type { LanguageCode } from './translations';

export type BmiCategory =
  | 'underweight'
  | 'normal'
  | 'overweight_low'
  | 'overweight_clinical'
  | 'obesity';

export interface GlossaryTerm {
  id: string;
  term: string;
  fullName: string;
  category: string;
  definition: string;
  clinicalContext: string;
}

export interface CareTimelineStep {
  id: string;
  stepNumber: string;
  phase: string;
  title: string;
  summary: string;
  medicalFocus: string;
  patientFocus: string;
}

export interface ConsultationChecklistItem {
  id: string;
  topic: string;
  detail: string;
}

export interface OfficialReferenceLink {
  label: string;
  url: string;
}

export interface EditorialEnhancementsContent {
  bmiCalculator: {
    kicker: string;
    title: string;
    description: string;
    weightLabel: string;
    weightPlaceholder: string;
    heightLabel: string;
    heightPlaceholder: string;
    calculateLabel: string;
    resetLabel: string;
    resultLabel: string;
    unitLabel: string;
    emptyPrompt: string;
    invalidInputMessage: string;
    disclaimer: string;
    categories: Record<
      BmiCategory,
      {
        label: string;
        rangeLabel: string;
        guidance: string;
        criterionNote: string;
      }
    >;
  };
  glossary: {
    kicker: string;
    buttonLabel: string;
    drawerTitle: string;
    drawerSubtitle: string;
    searchPlaceholder: string;
    emptySearch: string;
    clinicalContextLabel: string;
    closeLabel: string;
    quickAccessLabel: string;
    terms: GlossaryTerm[];
  };
  careTimeline: {
    kicker: string;
    title: string;
    lead: string;
    medicalFocusLabel: string;
    patientFocusLabel: string;
    steps: CareTimelineStep[];
  };
  consultationGuide: {
    kicker: string;
    title: string;
    lead: string;
    selectedCountLabel: string;
    copyButtonLabel: string;
    copiedLabel: string;
    printButtonLabel: string;
    resetSelectionLabel: string;
    printHeaderNote: string;
    printFooterNote: string;
    items: ConsultationChecklistItem[];
  };
  packagingZoom: {
    openButtonLabel: string;
    closeButtonLabel: string;
    zoomOutLabel: string;
    zoomInLabel: string;
    resetZoomLabel: string;
    dialogAriaLabel: string;
    hintText: string;
  };
  officialReferenceLinks: Record<string, OfficialReferenceLink[]>;
  footerPremium: {
    colophonKicker: string;
    editorialSummary: string;
    navigationHeading: string;
    resourcesHeading: string;
    referencesHeading: string;
    languageHeading: string;
    packagingLinkLabel: string;
    bmiToolLinkLabel: string;
    checklistLinkLabel: string;
    governanceTitle: string;
    backToTopLabel: string;
    editionNote: string;
  };
}

export const EDITORIAL_ENHANCEMENTS: Record<
  LanguageCode,
  EditorialEnhancementsContent
> = {
  pt: {
    bmiCalculator: {
      kicker: 'Ferramenta Educativa · Referência de IMC',
      title: 'Simulador informativo de Índice de Massa Corporal',
      description:
        'Calcule o IMC para compreender como os limiares regulatórios (≥ 27 e ≥ 30 kg/m²) são utilizados na avaliação médica inicial.',
      weightLabel: 'Peso corporal (kg)',
      weightPlaceholder: 'Ex.: 88',
      heightLabel: 'Altura (cm)',
      heightPlaceholder: 'Ex.: 172',
      calculateLabel: 'Calcular IMC',
      resetLabel: 'Limpar',
      resultLabel: 'IMC estimado',
      unitLabel: 'kg/m²',
      emptyPrompt:
        'Informe peso e altura válidos para visualizar a faixa educativa de IMC.',
      invalidInputMessage:
        'Informe um peso entre 30 e 300 kg e uma altura entre 120 e 230 cm.',
      disclaimer:
        'Cálculo exclusivamente educativo. O IMC isolado não substitui o diagnóstico clínico, a avaliação de composição corporal nem a decisão médica individualizada.',
      categories: {
        underweight: {
          label: 'Abaixo do peso de referência',
          rangeLabel: '< 18,5 kg/m²',
          guidance:
            'Faixa abaixo dos parâmetros de controle crônico de peso em bula. Qualquer investigação nutricional ou metabólica deve ser conduzida por um médico.',
          criterionNote: 'Fora dos critérios de excesso de peso',
        },
        normal: {
          label: 'Faixa eutrófica de referência',
          rangeLabel: '18,5 a 24,9 kg/m²',
          guidance:
            'Peso corporal dentro da faixa de referência populacional. A indicação da tirzepatida nesta faixa restringe-se a contextos clínicos específicos, como diabetes mellitus tipo 2 sob critérios médicos.',
          criterionNote: 'Referência eutrófica',
        },
        overweight_low: {
          label: 'Sobrepeso inicial',
          rangeLabel: '25,0 a 26,9 kg/m²',
          guidance:
            'Faixa de sobrepeso abaixo do limiar de 27 kg/m² utilizado nas diretrizes de controle crônico do peso. Priorize orientação nutricional, atividade física e acompanhamento clínico regular.',
          criterionNote: 'Abaixo do limiar IMC ≥ 27',
        },
        overweight_clinical: {
          label: 'Sobrepeso — limiar IMC ≥ 27',
          rangeLabel: '27,0 a 29,9 kg/m²',
          guidance:
            'Nas bulas aprovadas para controle crônico do peso, esta faixa pode ser avaliada pelo médico quando associada a pelo menos uma condição relacionada ao excesso de peso (como hipertensão, dislipidemia ou pré-diabetes).',
          criterionNote: 'Critério IMC ≥ 27 com comorbidade',
        },
        obesity: {
          label: 'Obesidade — limiar IMC ≥ 30',
          rangeLabel: '≥ 30,0 kg/m²',
          guidance:
            'Faixa contemplada nos critérios regulatórios para avaliação médica de manejo crônico do peso, sempre associada à alimentação equilibrada, atividade física e análise completa de contraindicações.',
          criterionNote: 'Critério IMC ≥ 30 kg/m²',
        },
      },
    },
    glossary: {
      kicker: 'Glossário Científico',
      buttonLabel: 'Glossário científico',
      drawerTitle: 'Glossário Científico e Regulatório',
      drawerSubtitle:
        'Definições objetivas dos termos farmacológicos, metabólicos e clínicos mencionados neste dossiê.',
      searchPlaceholder: 'Buscar termo (ex.: GIP, HbA1c, NEM 2)…',
      emptySearch: 'Nenhum termo encontrado para esta busca.',
      clinicalContextLabel: 'Contexto neste dossiê',
      closeLabel: 'Fechar glossário',
      quickAccessLabel: 'Consultar termos técnicos:',
      terms: [
        {
          id: 'gip',
          term: 'GIP',
          fullName: 'Polipeptídeo insulinotrópico dependente de glicose',
          category: 'Farmacologia',
          definition:
            'Hormônio incretínico produzido pelo intestino em resposta à ingestão de nutrientes, que estimula a secreção de insulina dependente da glicose e participa da regulação do tecido adiposo.',
          clinicalContext:
            'Um dos dois receptores ativados simultaneamente pela molécula tirzepatida.',
        },
        {
          id: 'glp1',
          term: 'GLP-1',
          fullName: 'Peptídeo semelhante ao glucagon-1',
          category: 'Farmacologia',
          definition:
            'Hormônio incretínico envolvido na sinalização de saciedade no sistema nervoso central, no retardamento do esvaziamento gástrico e na regulação pós-prandial da glicose.',
          clinicalContext:
            'Atua em sinergia com o receptor GIP na resposta metabólica e de apetite.',
        },
        {
          id: 'dual-agonist',
          term: 'Agonista duplo',
          fullName: 'Agonista dual de receptores incretínicos',
          category: 'Mecanismo',
          definition:
            'Substância capaz de se ligar e ativar dois receptores celulares distintos de maneira coordenada, integrando respostas fisiológicas complementares.',
          clinicalContext:
            'Define a classe farmacológica da tirzepatida (ativação conjunta de GIP e GLP-1).',
        },
        {
          id: 'hba1c',
          term: 'HbA1c',
          fullName: 'Hemoglobina glicada',
          category: 'Exame laboratorial',
          definition:
            'Marcador sanguíneo que reflete a média dos níveis de glicose no sangue nos últimos 2 a 3 meses, expresso em porcentagem.',
          clinicalContext:
            'Principal desfecho primário avaliado no ensaio clínico SURPASS-2 em adultos com diabetes tipo 2.',
        },
        {
          id: 'gastric-emptying',
          term: 'Esvaziamento gástrico',
          fullName: 'Velocidade de passagem do alimento pelo estômago',
          category: 'Fisiologia',
          definition:
            'Processo fisiológico pelo qual o conteúdo alimentar deixa o estômago em direção ao intestino delgado.',
          clinicalContext:
            'Sua lentificação contribui para a saciedade prolongada, mas exige cautela em doenças gastrointestinais graves.',
        },
        {
          id: 'imc',
          term: 'IMC',
          fullName: 'Índice de Massa Corporal',
          category: 'Avaliação clínica',
          definition:
            'Indicador calculado pela razão entre o peso corporal (kg) e o quadrado da altura (m²), utilizado como referência populacional de triagem clínica.',
          clinicalContext:
            'Os limiares ≥ 30 kg/m² e ≥ 27 kg/m² (com comorbidades) fundamentam critérios regulatórios de indicação.',
        },
        {
          id: 'cmt-nem2',
          term: 'CMT / NEM 2',
          fullName:
            'Carcinoma Medular da Tireoide e Neoplasia Endócrina Múltipla tipo 2',
          category: 'Segurança clínica',
          definition:
            'Condições endócrinas específicas (de origem esporádica ou hereditária) associadas às células C da tireoide.',
          clinicalContext:
            'Constituem contraindicação formal em bula para medicamentos à base de tirzepatida.',
        },
        {
          id: 'titration',
          term: 'Titulação de dose',
          fullName: 'Escalonamento gradual prescrito pelo médico',
          category: 'Acompanhamento',
          definition:
            'Estratégia médica de iniciar o tratamento em dose baixa e avaliar aumentos progressivos em intervalos definidos conforme a tolerabilidade individual.',
          clinicalContext:
            'Adotada para favorecer a adaptação gastrointestinal e o monitoramento seguro da resposta clínica.',
        },
      ],
    },
    careTimeline: {
      kicker: 'Jornada de Cuidado Responsável',
      title: 'Etapas do acompanhamento médico contínuo',
      lead: 'Da avaliação diagnóstica inicial ao monitoramento de longo prazo, o cuidado clínico segue etapas estruturadas e individualizadas.',
      medicalFocusLabel: 'Papel da avaliação médica',
      patientFocusLabel: 'Participação ativa do paciente',
      steps: [
        {
          id: 'assessment',
          stepNumber: '01',
          phase: 'Diagnóstico',
          title: 'Avaliação clínica e histórico completo',
          summary:
            'Consulta médica aprofundada para revisar histórico pessoal e familiar, medicamentos em uso, exames laboratoriais e eventuais contraindicações.',
          medicalFocus:
            'Confirmar elegibilidade clínica, rastrear fatores de risco (como histórico de pancreatite ou CMT/NEM 2) e estabelecer metas realistas.',
          patientFocus:
            'Compartilhar integralmente sintomas, suplementos, medicações atuais e expectativas de saúde com o profissional.',
        },
        {
          id: 'plan',
          stepNumber: '02',
          phase: 'Planejamento',
          title: 'Prescrição e plano multidisciplinar',
          summary:
            'Quando clinicamente indicada, a prescrição é integrada a orientações nutricionais, atividade física progressiva e educação sobre sinais de alerta.',
          medicalFocus:
            'Definir a dose inicial adequada, revisar terapias concomitantes para diabetes e orientar sobre administração correta.',
          patientFocus:
            'Esclarecer dúvidas sobre rotina semanal, hidratação, alimentação equilibrada e canais de contato com a equipe.',
        },
        {
          id: 'adaptation',
          stepNumber: '03',
          phase: 'Adaptação',
          title: 'Titulação gradual e tolerabilidade',
          summary:
            'Acompanhamento próximo nas semanas iniciais para observar a adaptação gastrointestinal e decidir, com critério médico, qualquer ajuste de dose.',
          medicalFocus:
            'Avaliar tolerabilidade, resposta metabólica e necessidade de manter ou progredir a dose conforme protocolo clínico.',
          patientFocus:
            'Registrar eventuais sintomas gastrointestinais, manter boa hidratação e nunca alterar a dose sem orientação médica.',
        },
        {
          id: 'long-term',
          stepNumber: '04',
          phase: 'Continuidade',
          title: 'Monitoramento contínuo e sustentabilidade',
          summary:
            'Reavaliações periódicas de exames, composição corporal, parâmetros metabólicos e hábitos sustentáveis para cuidado seguro no longo prazo.',
          medicalFocus:
            'Reavaliar continuamente relação risco-benefício, marcadores glicêmicos/metabólicos e plano de manutenção.',
          patientFocus:
            'Sustentar alimentação nutritiva, exercícios físicos regulares e comparecer às consultas de revisão programadas.',
        },
      ],
    },
    consultationGuide: {
      kicker: 'Roteiro Prático · Consulta Médica',
      title: 'Checklist de preparação para conversar com seu médico',
      lead: 'Marque os tópicos relevantes para o seu histórico e leve este roteiro impresso ou copiado para apoiar uma conversa clara e objetiva no consultório.',
      selectedCountLabel: 'selecionados',
      copyButtonLabel: 'Copiar roteiro',
      copiedLabel: 'Roteiro copiado',
      printButtonLabel: 'Imprimir roteiro',
      resetSelectionLabel: 'Limpar seleção',
      printHeaderNote:
        'Roteiro informativo para apoio à consulta médica — Ciência, conhecimento e cuidado.',
      printFooterNote:
        'Material educativo independente. Não substitui avaliação clínica, exames nem prescrição médica.',
      items: [
        {
          id: 'history-thyroid',
          topic: 'Histórico pessoal e familiar (tireoide e pâncreas)',
          detail:
            'Informar qualquer antecedente pessoal ou familiar de carcinoma medular da tireoide (CMT), NEM 2 ou episódios prévios de pancreatite.',
        },
        {
          id: 'current-meds',
          topic: 'Lista completa de medicamentos e suplementos',
          detail:
            'Levar nomes e doses de medicamentos atuais, especialmente insulina, sulfonilureias ou fármacos de absorção oral sensível.',
        },
        {
          id: 'labs-metrics',
          topic: 'Exames laboratoriais recentes e indicadores clínicos',
          detail:
            'Reunir resultados recentes de glicemia, HbA1c, perfil lipídico, função renal e pressão arterial.',
        },
        {
          id: 'gi-conditions',
          topic: 'Condições gastrointestinais e gravidez',
          detail:
            'Comunicar doenças gastrointestinais graves, sintomas digestivos frequentes, gestação, amamentação ou planejamento reprodutivo.',
        },
        {
          id: 'lifestyle-routine',
          topic: 'Rotina alimentar, sono e atividade física',
          detail:
            'Descrever hábitos atuais para estruturar metas sustentáveis de alimentação equilibrada e exercício orientado.',
        },
        {
          id: 'safety-plan',
          topic: 'Dúvidas sobre tolerabilidade e sinais de alerta',
          detail:
            'Alinhar com o médico como manejar náuseas iniciais e em quais situações procurar atendimento imediato.',
        },
      ],
    },
    packagingZoom: {
      openButtonLabel: 'Ampliar em alta definição',
      closeButtonLabel: 'Fechar visualização ampliada',
      zoomOutLabel: 'Reduzir zoom',
      zoomInLabel: 'Aumentar zoom',
      resetZoomLabel: 'Ajustar (100%)',
      dialogAriaLabel: 'Visualização ampliada do sistema de embalagens TZ15®',
      hintText: 'Use os controles de ampliação para inspecionar tipografia, acabamentos e proporções.',
    },
    officialReferenceLinks: {
      anvisa: [
        {
          label: 'Portal oficial da Anvisa',
          url: 'https://www.gov.br/anvisa/pt-br',
        },
      ],
      ema: [
        {
          label: 'Relatório EPAR na EMA (Tirzepatida)',
          url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/mounjaro',
        },
      ],
      'peer-reviewed': [
        {
          label: 'SURMOUNT-1 · NEJM (2022)',
          url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2206038',
        },
        {
          label: 'SURPASS-2 · NEJM (2021)',
          url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2107519',
        },
      ],
    },
    footerPremium: {
      colophonKicker: 'Dossiê Editorial Científico · Estudo Privado',
      editorialSummary:
        'Síntese educativa independente sobre a molécula tirzepatida, fundamentada em fontes regulatórias oficiais e integrada ao estudo privado de design TZ15®.',
      navigationHeading: 'Índice do Dossiê',
      resourcesHeading: 'Ferramentas & Fontes',
      referencesHeading: 'Referências Oficiais',
      languageHeading: 'Idioma da edição',
      packagingLinkLabel: 'Sistema de Embalagens TZ15®',
      bmiToolLinkLabel: 'Simulador informativo de IMC',
      checklistLinkLabel: 'Roteiro para consulta médica',
      governanceTitle: 'Compromisso editorial e responsabilidade médica',
      backToTopLabel: 'Voltar ao topo',
      editionNote: 'Edição trilíngue · PT · ES · DE',
    },
  },
  es: {
    bmiCalculator: {
      kicker: 'Herramienta Educativa · Referencia de IMC',
      title: 'Simulador informativo de Índice de Masa Corporal',
      description:
        'Calcule el IMC para comprender cómo se emplean los umbrales regulatorios (≥ 27 y ≥ 30 kg/m²) en la evaluación médica inicial.',
      weightLabel: 'Peso corporal (kg)',
      weightPlaceholder: 'Ej.: 88',
      heightLabel: 'Estatura (cm)',
      heightPlaceholder: 'Ej.: 172',
      calculateLabel: 'Calcular IMC',
      resetLabel: 'Limpiar',
      resultLabel: 'IMC estimado',
      unitLabel: 'kg/m²',
      emptyPrompt:
        'Ingrese un peso y una estatura válidos para visualizar el rango educativo de IMC.',
      invalidInputMessage:
        'Ingrese un peso entre 30 y 300 kg y una estatura entre 120 y 230 cm.',
      disclaimer:
        'Cálculo estrictamente educativo. El IMC aislado no sustituye el diagnóstico clínico, la evaluación corporal ni el criterio médico individualizado.',
      categories: {
        underweight: {
          label: 'Por debajo del peso de referencia',
          rangeLabel: '< 18,5 kg/m²',
          guidance:
            'Rango inferior a los parámetros de control crónico del peso en ficha técnica. Toda evaluación nutricional o metabólica debe realizarla un médico.',
          criterionNote: 'Fuera de los criterios de exceso de peso',
        },
        normal: {
          label: 'Rango normopeso de referencia',
          rangeLabel: '18,5 a 24,9 kg/m²',
          guidance:
            'Peso dentro del rango poblacional de referencia. En este rango, la evaluación clínica de la tirzepatida se limita a contextos específicos como diabetes mellitus tipo 2 según criterio médico.',
          criterionNote: 'Referencia normopeso',
        },
        overweight_low: {
          label: 'Sobrepeso inicial',
          rangeLabel: '25,0 a 26,9 kg/m²',
          guidance:
            'Rango de sobrepeso por debajo del umbral de 27 kg/m² de las guías para el control crónico del peso. Priorice alimentación equilibrada, ejercicio y seguimiento médico regular.',
          criterionNote: 'Por debajo del umbral IMC ≥ 27',
        },
        overweight_clinical: {
          label: 'Sobrepeso — umbral IMC ≥ 27',
          rangeLabel: '27,0 a 29,9 kg/m²',
          guidance:
            'En las fichas técnicas aprobadas para control crónico del peso, este rango puede ser evaluado por el médico cuando se asocia al menos a una comorbilidad relacionada con el peso.',
          criterionNote: 'Criterio IMC ≥ 27 con comorbilidad',
        },
        obesity: {
          label: 'Obesidad — umbral IMC ≥ 30',
          rangeLabel: '≥ 30,0 kg/m²',
          guidance:
            'Rango contemplado en los criterios regulatorios para valoración médica del manejo crónico del peso, siempre junto a dieta equilibrada, actividad física y revisión de contraindicaciones.',
          criterionNote: 'Criterio IMC ≥ 30 kg/m²',
        },
      },
    },
    glossary: {
      kicker: 'Glosario Científico',
      buttonLabel: 'Glosario científico',
      drawerTitle: 'Glosario Científico y Regulatorio',
      drawerSubtitle:
        'Definiciones claras de los términos farmacológicos, metabólicos y clínicos empleados en este dossier.',
      searchPlaceholder: 'Buscar término (ej.: GIP, HbA1c, NEM 2)…',
      emptySearch: 'No se encontraron términos para esta búsqueda.',
      clinicalContextLabel: 'Contexto en este dossier',
      closeLabel: 'Cerrar glosario',
      quickAccessLabel: 'Consultar términos técnicos:',
      terms: [
        {
          id: 'gip',
          term: 'GIP',
          fullName: 'Polipéptido insulinotrópico dependiente de glucosa',
          category: 'Farmacología',
          definition:
            'Hormona incretínica secretada por el intestino tras la ingesta de alimentos que estimula la secreción de insulina dependiente de glucosa y participa en el metabolismo energético.',
          clinicalContext:
            'Uno de los dos receptores activados simultáneamente por la molécula tirzepatida.',
        },
        {
          id: 'glp1',
          term: 'GLP-1',
          fullName: 'Péptido similar al glucagón tipo 1',
          category: 'Farmacología',
          definition:
            'Hormona incretínica implicada en la señalización de saciedad cerebral, el retraso del vaciamiento gástrico y el control glucémico posprandial.',
          clinicalContext:
            'Actúa de forma coordinada con el receptor GIP sobre el metabolismo y el apetito.',
        },
        {
          id: 'dual-agonist',
          term: 'Agonista dual',
          fullName: 'Agonista dual de receptores incretínicos',
          category: 'Mecanismo',
          definition:
            'Sustancia capaz de unirse y activar dos receptores celulares distintos de manera simultánea, integrando respuestas fisiológicas complementarias.',
          clinicalContext:
            'Define el perfil farmacológico de la tirzepatida sobre los receptores GIP y GLP-1.',
        },
        {
          id: 'hba1c',
          term: 'HbA1c',
          fullName: 'Hemoglobina glucosilada',
          category: 'Laboratorio',
          definition:
            'Indicador sanguíneo que refleja el promedio de glucosa en sangre durante los últimos 2 a 3 meses, expresado en porcentaje.',
          clinicalContext:
            'Variable principal evaluada en el ensayo clínico SURPASS-2 en adultos con diabetes tipo 2.',
        },
        {
          id: 'gastric-emptying',
          term: 'Vaciamiento gástrico',
          fullName: 'Velocidad de paso del alimento desde el estómago',
          category: 'Fisiología',
          definition:
            'Proceso fisiológico mediante el cual el alimento pasa del estómago al intestino delgado durante la digestión.',
          clinicalContext:
            'Su enlentecimiento favorece una saciedad más prolongada, pero requiere precaución en trastornos gastrointestinales graves.',
        },
        {
          id: 'imc',
          term: 'IMC',
          fullName: 'Índice de Masa Corporal',
          category: 'Evaluación clínica',
          definition:
            'Medida obtenida al dividir el peso corporal (kg) por el cuadrado de la estatura (m²), utilizada como referencia inicial de cribado clínico.',
          clinicalContext:
            'Los umbrales ≥ 30 kg/m² y ≥ 27 kg/m² (con comorbilidades) orientan los criterios regulatorios de indicación.',
        },
        {
          id: 'cmt-nem2',
          term: 'CMT / NEM 2',
          fullName:
            'Carcinoma Medular de Tiroides y Neoplasia Endocrina Múltiple tipo 2',
          category: 'Seguridad clínica',
          definition:
            'Trastornos endocrinos específicos, esporádicos o hereditarios, relacionados con las células C de la tiroides.',
          clinicalContext:
            'Representan una contraindicación formal en ficha técnica para medicamentos con tirzepatida.',
        },
        {
          id: 'titration',
          term: 'Titulación de dosis',
          fullName: 'Incremento escalonado bajo supervisión médica',
          category: 'Seguimiento',
          definition:
            'Pauta clínica que inicia con dosis bajas y valora aumentos progresivos en intervalos definidos según la tolerabilidad individual.',
          clinicalContext:
            'Favorece la adaptación gastrointestinal y el seguimiento seguro de la respuesta clínica.',
        },
      ],
    },
    careTimeline: {
      kicker: 'Trayectoria de Cuidado Responsable',
      title: 'Etapas del seguimiento médico continuo',
      lead: 'Desde la evaluación diagnóstica inicial hasta el monitoreo a largo plazo, el cuidado clínico sigue fases estructuradas e individualizadas.',
      medicalFocusLabel: 'Rol de la evaluación médica',
      patientFocusLabel: 'Participación activa del paciente',
      steps: [
        {
          id: 'assessment',
          stepNumber: '01',
          phase: 'Diagnóstico',
          title: 'Evaluación clínica e historial completo',
          summary:
            'Consulta médica detallada para revisar antecedentes personales y familiares, medicación actual, análisis de laboratorio y posibles contraindicaciones.',
          medicalFocus:
            'Confirmar elegibilidad clínica, evaluar factores de riesgo (pancreatitis o CMT/NEM 2) y definir objetivos realistas.',
          patientFocus:
            'Compartir de forma completa síntomas, fármacos actuales, suplementos y metas de salud con el especialista.',
        },
        {
          id: 'plan',
          stepNumber: '02',
          phase: 'Planificación',
          title: 'Prescripción y plan multidisciplinario',
          summary:
            'Cuando existe indicación médica, la prescripción se integra con pautas de alimentación equilibrada, ejercicio físico y educación sobre señales de alerta.',
          medicalFocus:
            'Establecer la dosis inicial, revisar tratamientos concomitantes para diabetes y explicar el uso correcto.',
          patientFocus:
            'Resolver dudas sobre la rutina semanal, hidratación, hábitos saludables y contacto con el equipo médico.',
        },
        {
          id: 'adaptation',
          stepNumber: '03',
          phase: 'Adaptación',
          title: 'Titulación gradual y tolerabilidad',
          summary:
            'Seguimiento estrecho en las primeras semanas para observar la tolerabilidad gastrointestinal y valorar, solo con criterio médico, ajustes de dosis.',
          medicalFocus:
            'Evaluar tolerabilidad, respuesta metabólica y conveniencia de mantener o escalar la dosis conforme a protocolo.',
          patientFocus:
            'Registrar síntomas digestivos, mantener adecuada hidratación y nunca modificar la dosis por cuenta propia.',
        },
        {
          id: 'long-term',
          stepNumber: '04',
          phase: 'Continuidad',
          title: 'Monitoreo continuo y sostenibilidad',
          summary:
            'Controles periódicos de laboratorio, parámetros metabólicos y hábitos de vida para sostener un cuidado seguro en el tiempo.',
          medicalFocus:
            'Reevaluar de manera continua la relación beneficio-riesgo, marcadores metabólicos y plan de mantenimiento.',
          patientFocus:
            'Mantener alimentación nutritiva, actividad física regular y acudir a las revisiones programadas.',
        },
      ],
    },
    consultationGuide: {
      kicker: 'Guía Práctica · Consulta Médica',
      title: 'Lista de preparación para conversar con su médico',
      lead: 'Marque los puntos pertinentes para su historial y lleve esta guía impresa o copiada para facilitar una consulta médica clara y productiva.',
      selectedCountLabel: 'seleccionados',
      copyButtonLabel: 'Copiar guía',
      copiedLabel: 'Guía copiada',
      printButtonLabel: 'Imprimir guía',
      resetSelectionLabel: 'Limpiar selección',
      printHeaderNote:
        'Guía informativa de apoyo para la consulta médica — Ciencia, conocimiento y cuidado.',
      printFooterNote:
        'Material educativo independiente. No sustituye la valoración clínica, análisis ni prescripción médica.',
      items: [
        {
          id: 'history-thyroid',
          topic: 'Antecedentes personales y familiares (tiroides y páncreas)',
          detail:
            'Informar cualquier antecedente personal o familiar de carcinoma medular de tiroides (CMT), NEM 2 o pancreatitis previa.',
        },
        {
          id: 'current-meds',
          topic: 'Lista completa de medicamentos y suplementos',
          detail:
            'Llevar nombres y dosis de tratamientos actuales, especialmente insulina, sulfonilureas o fármacos orales sensibles.',
        },
        {
          id: 'labs-metrics',
          topic: 'Análisis de laboratorio recientes y parámetros clínicos',
          detail:
            'Reunir resultados recientes de glucemia, HbA1c, perfil lipídico, función renal y presión arterial.',
        },
        {
          id: 'gi-conditions',
          topic: 'Afecciones gastrointestinales y embarazo',
          detail:
            'Comunicar trastornos gastrointestinales graves, síntomas digestivos frecuentes, embarazo, lactancia o planes reproductivos.',
        },
        {
          id: 'lifestyle-routine',
          topic: 'Rutina alimentaria, descanso y actividad física',
          detail:
            'Describir hábitos actuales para acordar objetivos sostenibles de nutrición y ejercicio supervisado.',
        },
        {
          id: 'safety-plan',
          topic: 'Dudas sobre tolerabilidad y señales de alerta',
          detail:
            'Acordar con el médico cómo afrontar náuseas iniciales y ante qué síntomas acudir a atención inmediata.',
        },
      ],
    },
    packagingZoom: {
      openButtonLabel: 'Ampliar en alta definición',
      closeButtonLabel: 'Cerrar vista ampliada',
      zoomOutLabel: 'Reducir zoom',
      zoomInLabel: 'Aumentar zoom',
      resetZoomLabel: 'Ajustar (100%)',
      dialogAriaLabel: 'Vista ampliada del sistema de envases TZ15®',
      hintText:
        'Utilice los controles de ampliación para inspeccionar tipografía, acabados y proporciones.',
    },
    officialReferenceLinks: {
      anvisa: [
        {
          label: 'Portal oficial de Anvisa',
          url: 'https://www.gov.br/anvisa/pt-br',
        },
      ],
      ema: [
        {
          label: 'Informe EPAR en la EMA (Tirzepatida)',
          url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/mounjaro',
        },
      ],
      'peer-reviewed': [
        {
          label: 'SURMOUNT-1 · NEJM (2022)',
          url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2206038',
        },
        {
          label: 'SURPASS-2 · NEJM (2021)',
          url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2107519',
        },
      ],
    },
    footerPremium: {
      colophonKicker: 'Dossier Editorial Científico · Estudio Privado',
      editorialSummary:
        'Síntesis educativa independiente sobre la molécula tirzepatida, respaldada por fuentes regulatorias oficiales e integrada al estudio privado de diseño TZ15®.',
      navigationHeading: 'Índice del Dossier',
      resourcesHeading: 'Herramientas y Fuentes',
      referencesHeading: 'Referencias Oficiales',
      languageHeading: 'Idioma de la edición',
      packagingLinkLabel: 'Sistema de Envases TZ15®',
      bmiToolLinkLabel: 'Simulador informativo de IMC',
      checklistLinkLabel: 'Guía para consulta médica',
      governanceTitle: 'Compromiso editorial y responsabilidad médica',
      backToTopLabel: 'Volver arriba',
      editionNote: 'Edición trilingüe · PT · ES · DE',
    },
  },
  de: {
    bmiCalculator: {
      kicker: 'Informationswerkzeug · BMI-Referenz',
      title: 'Informativer Body-Mass-Index-Rechner',
      description:
        'Berechnen Sie den BMI, um nachzuvollziehen, wie regulatorische Schwellenwerte (≥ 27 und ≥ 30 kg/m²) in der ärztlichen Ersteinschätzung herangezogen werden.',
      weightLabel: 'Körpergewicht (kg)',
      weightPlaceholder: 'Z. B. 88',
      heightLabel: 'Körpergröße (cm)',
      heightPlaceholder: 'Z. B. 172',
      calculateLabel: 'BMI berechnen',
      resetLabel: 'Zurücksetzen',
      resultLabel: 'Geschätzter BMI',
      unitLabel: 'kg/m²',
      emptyPrompt:
        'Geben Sie Gewicht und Körpergröße ein, um den informativen BMI-Bereich anzuzeigen.',
      invalidInputMessage:
        'Bitte geben Sie ein Gewicht zwischen 30 und 300 kg sowie eine Größe zwischen 120 und 230 cm ein.',
      disclaimer:
        'Rein informative Berechnung. Der BMI allein ersetzt weder eine klinische Diagnose noch eine individuelle ärztliche Beratung.',
      categories: {
        underweight: {
          label: 'Unterhalb des Referenzgewichts',
          rangeLabel: '< 18,5 kg/m²',
          guidance:
            'Bereich unterhalb der Parameter für chronisches Gewichtsmanagement. Jede ernährungsmedizinische Abklärung sollte ärztlich erfolgen.',
          criterionNote: 'Außerhalb der Übergewichtskriterien',
        },
        normal: {
          label: 'Normalgewicht (Referenzbereich)',
          rangeLabel: '18,5 bis 24,9 kg/m²',
          guidance:
            'Körpergewicht im Referenzbereich. Eine ärztliche Prüfung von Tirzepatid betrifft in diesem Bereich spezifische Indikationen wie Typ-2-Diabetes gemäß Fachinformation.',
          criterionNote: 'Normalgewichts-Referenz',
        },
        overweight_low: {
          label: 'Leichtes Übergewicht',
          rangeLabel: '25,0 bis 26,9 kg/m²',
          guidance:
            'Übergewicht unterhalb des Schwellenwerts von 27 kg/m² für das chronische Gewichtsmanagement. Im Vordergrund stehen ausgewogene Ernährung, Bewegung und ärztliche Vorsorge.',
          criterionNote: 'Unterhalb des Schwellenwerts BMI ≥ 27',
        },
        overweight_clinical: {
          label: 'Übergewicht — Schwellenwert BMI ≥ 27',
          rangeLabel: '27,0 bis 29,9 kg/m²',
          guidance:
            'Gemäß zugelassener Fachinformationen kann dieser Bereich ärztlich geprüft werden, wenn mindestens eine gewichtsbedingte Begleiterkrankung vorliegt.',
          criterionNote: 'Kriterium BMI ≥ 27 mit Begleiterkrankung',
        },
        obesity: {
          label: 'Adipositas — Schwellenwert BMI ≥ 30',
          rangeLabel: '≥ 30,0 kg/m²',
          guidance:
            'Bereich innerhalb der regulatorischen Kriterien für eine ärztliche Bewertung des chronischen Gewichtsmanagements — stets ergänzend zu Ernährung, Bewegung und Prüfung von Gegenanzeigen.',
          criterionNote: 'Kriterium BMI ≥ 30 kg/m²',
        },
      },
    },
    glossary: {
      kicker: 'Wissenschaftliches Glossar',
      buttonLabel: 'Wissenschaftliches Glossar',
      drawerTitle: 'Wissenschaftliches & Regulatorisches Glossar',
      drawerSubtitle:
        'Präzise Erläuterungen pharmakologischer, metabolischer und klinischer Fachbegriffe dieses Dossiers.',
      searchPlaceholder: 'Begriff suchen (z. B. GIP, HbA1c, MEN 2)…',
      emptySearch: 'Keine Begriffe für diese Suche gefunden.',
      clinicalContextLabel: 'Kontext in diesem Dossier',
      closeLabel: 'Glossar schließen',
      quickAccessLabel: 'Fachbegriffe nachschlagen:',
      terms: [
        {
          id: 'gip',
          term: 'GIP',
          fullName: 'Glukoseabhängiges insulinotropes Polypeptid',
          category: 'Pharmakologie',
          definition:
            'Inkretinhormon aus dem Darm, das nach der Nahrungsaufnahme die glukoseabhängige Insulinfreisetzung unterstützt und an Stoffwechselprozessen beteiligt ist.',
          clinicalContext:
            'Einer der beiden Rezeptoren, die gleichzeitig von Tirzepatid aktiviert werden.',
        },
        {
          id: 'glp1',
          term: 'GLP-1',
          fullName: 'Glucagon-like Peptide-1',
          category: 'Pharmakologie',
          definition:
            'Inkretinhormon, das an Sättigungssignalen im Zentralnervensystem, an der verzögerten Magenentleerung und an der postprandialen Blutzuckerregulation mitwirkt.',
          clinicalContext:
            'Wirkt gemeinsam mit dem GIP-Rezeptor auf Appetitregulation und Stoffwechsel.',
        },
        {
          id: 'dual-agonist',
          term: 'Dualer Agonist',
          fullName: 'Dualer Inkretinrezeptor-Agonist',
          category: 'Wirkmechanismus',
          definition:
            'Wirkstoff, der gleichzeitig an zwei unterschiedliche Zellrezeptoren bindet und deren sich ergänzende physiologische Signalwege aktiviert.',
          clinicalContext:
            'Kennzeichnet das pharmakologische Prinzip von Tirzepatid (GIP + GLP-1).',
        },
        {
          id: 'hba1c',
          term: 'HbA1c',
          fullName: 'Glykiertes Hämoglobin',
          category: 'Labordiagnostik',
          definition:
            'Laborwert, der den durchschnittlichen Blutzuckerspiegel der vergangenen 2 bis 3 Monate in Prozent widerspiegelt.',
          clinicalContext:
            'Primärer Endpunkt der Phase-3-Studie SURPASS-2 bei Erwachsenen mit Typ-2-Diabetes.',
        },
        {
          id: 'gastric-emptying',
          term: 'Magenentleerung',
          fullName: 'Weiterleitung der Nahrung aus dem Magen',
          category: 'Physiologie',
          definition:
            'Physiologischer Vorgang, bei dem der Mageninhalt schrittweise in den Dünndarm weitergeleitet wird.',
          clinicalContext:
            'Eine Verlangsamung unterstützt anhaltende Sättigung, erfordert jedoch besondere Vorsicht bei schweren Magen-Darm-Erkrankungen.',
        },
        {
          id: 'imc',
          term: 'BMI',
          fullName: 'Body-Mass-Index',
          category: 'Klinische Bewertung',
          definition:
            'Kennzahl aus Körpergewicht (kg) geteilt durch das Quadrat der Körpergröße (m²), genutzt als standardisierte Orientierungsgröße.',
          clinicalContext:
            'Die Schwellenwerte ≥ 30 kg/m² sowie ≥ 27 kg/m² (mit Begleiterkrankungen) prägen die Indikationskriterien.',
        },
        {
          id: 'cmt-nem2',
          term: 'MTC / MEN 2',
          fullName:
            'Medulläres Schilddrüsenkarzinom & Multiple Endokrine Neoplasie Typ 2',
          category: 'Sicherheit',
          definition:
            'Spezifische endokrine Erkrankungen (sporadisch oder erblich), die die C-Zellen der Schilddrüse betreffen.',
          clinicalContext:
            'Gelten in der Fachinformation als Gegenanzeige für Tirzepatid-haltige Arzneimittel.',
        },
        {
          id: 'titration',
          term: 'Dosistitration',
          fullName: 'Schrittweise ärztlich begleitete Dosisanpassung',
          category: 'Begleitung',
          definition:
            'Klinisches Vorgehen, bei dem eine Behandlung niedrig dosiert beginnt und mögliche Anpassungen nach individueller Verträglichkeit erfolgen.',
          clinicalContext:
            'Unterstützt die gastrointestinale Verträglichkeit und eine sichere klinische Überwachung.',
        },
      ],
    },
    careTimeline: {
      kicker: 'Verantwortungsvolle Begleitung',
      title: 'Phasen der kontinuierlichen ärztlichen Betreuung',
      lead: 'Von der ersten diagnostischen Abklärung bis zur langfristigen Begleitung folgt die klinische Versorgung strukturierten, individuellen Schritten.',
      medicalFocusLabel: 'Ärztliche Beurteilung',
      patientFocusLabel: 'Aktive Mitwirkung',
      steps: [
        {
          id: 'assessment',
          stepNumber: '01',
          phase: 'Diagnostik',
          title: 'Klinische Untersuchung und vollständige Anamnese',
          summary:
            'Gründliches Arztgespräch zu Eigen- und Familienanamnese, aktuellen Medikamenten, Laborwerten sowie möglichen Gegenanzeigen.',
          medicalFocus:
            'Indikation prüfen, Risikofaktoren (z. B. Pankreatitis oder MTC/MEN 2) abklären und realistische Therapieziele definieren.',
          patientFocus:
            'Alle Beschwerden, Arzneimittel, Nahrungsergänzungen und persönlichen Gesundheitsziele vollständig mitteilen.',
        },
        {
          id: 'plan',
          stepNumber: '02',
          phase: 'Therapieplan',
          title: 'Verordnung und ganzheitlicher Plan',
          summary:
            'Bei gegebener Indikation wird die Verordnung mit ausgewogener Ernährung, angepasster Bewegung und Aufklärung über Warnzeichen verbunden.',
          medicalFocus:
            'Anfangsdosis festlegen, begleitende Diabetesmedikamente prüfen und die sachgerechte Anwendung erläutern.',
          patientFocus:
            'Fragen zu Wochenrhythmus, Flüssigkeitszufuhr, Alltagsgewohnheiten und ärztlicher Erreichbarkeit klären.',
        },
        {
          id: 'adaptation',
          stepNumber: '03',
          phase: 'Anpassung',
          title: 'Schrittweise Titration und Verträglichkeit',
          summary:
            'Engmaschige Beobachtung in den ersten Wochen zur Beurteilung der Magen-Darm-Verträglichkeit und ärztlichen Entscheidung über Dosisanpassungen.',
          medicalFocus:
            'Verträglichkeit und Stoffwechselverlauf bewerten und über Beibehaltung oder schrittweise Anpassung entscheiden.',
          patientFocus:
            'Mögliche Magen-Darm-Symptome dokumentieren, ausreichend trinken und die Dosis niemals eigenmächtig ändern.',
        },
        {
          id: 'long-term',
          stepNumber: '04',
          phase: 'Kontinuität',
          title: 'Langfristige Verlaufskontrolle',
          summary:
            'Regelmäßige Überprüfung von Laborwerten, Stoffwechselparametern und nachhaltigen Lebensgewohnheiten für eine sichere Langzeitbetreuung.',
          medicalFocus:
            'Nutzen-Risiko-Verhältnis, Stoffwechselmarker und langfristiges Betreuungskonzept laufend neu bewerten.',
          patientFocus:
            'Ausgewogene Ernährung, regelmäßige Bewegung und vereinbarte Kontrolltermine konsequent wahrnehmen.',
        },
      ],
    },
    consultationGuide: {
      kicker: 'Praxisleitfaden · Arztgespräch',
      title: 'Checkliste zur Vorbereitung auf die ärztliche Beratung',
      lead: 'Wählen Sie relevante Punkte für Ihre Krankengeschichte aus und nehmen Sie diese Übersicht ausgedruckt oder kopiert zum Arzttermin mit.',
      selectedCountLabel: 'ausgewählt',
      copyButtonLabel: 'Leitfaden kopieren',
      copiedLabel: 'Leitfaden kopiert',
      printButtonLabel: 'Leitfaden drucken',
      resetSelectionLabel: 'Auswahl zurücksetzen',
      printHeaderNote:
        'Informativer Gesprächsleitfaden für die ärztliche Beratung — Wissenschaft, Wissen und Fürsorge.',
      printFooterNote:
        'Unabhängiges Informationsmaterial. Ersetzt weder ärztliche Untersuchung noch Diagnostik oder Verordnung.',
      items: [
        {
          id: 'history-thyroid',
          topic: 'Eigen- und Familienanamnese (Schilddrüse & Pankreas)',
          detail:
            'Hinweise auf medulläres Schilddrüsenkarzinom (MTC), MEN 2 oder frühere Bauchspeicheldrüsenentzündungen angeben.',
        },
        {
          id: 'current-meds',
          topic: 'Vollständige Liste aktueller Medikamente',
          detail:
            'Namen und Dosierungen aller eingenommenen Präparate mitbringen — insbesondere Insulin, Sulfonylharnstoffe oder orale Arzneimittel.',
        },
        {
          id: 'labs-metrics',
          topic: 'Aktuelle Laborwerte und klinische Messdaten',
          detail:
            'Vorhandene Befunde zu Blutzucker, HbA1c, Blutfetten, Nierenfunktion und Blutdruck bereithalten.',
        },
        {
          id: 'gi-conditions',
          topic: 'Magen-Darm-Erkrankungen und Schwangerschaft',
          detail:
            'Schwere gastrointestinale Erkrankungen, häufige Verdauungsbeschwerden, Schwangerschaft, Stillzeit oder Kinderwunsch besprechen.',
        },
        {
          id: 'lifestyle-routine',
          topic: 'Ernährungs-, Schlaf- und Bewegungsgewohnheiten',
          detail:
            'Aktuelle Alltagsroutinen schildern, um nachhaltige Ziele für Ernährung und regelmäßige Bewegung zu vereinbaren.',
        },
        {
          id: 'safety-plan',
          topic: 'Fragen zu Verträglichkeit und Warnzeichen',
          detail:
            'Mit der Ärztin oder dem Arzt klären, wie anfängliche Übelkeit eingeordnet wird und wann sofortige ärztliche Hilfe nötig ist.',
        },
      ],
    },
    packagingZoom: {
      openButtonLabel: 'In hoher Auflösung vergrößern',
      closeButtonLabel: 'Vergrößerte Ansicht schließen',
      zoomOutLabel: 'Verkleinern',
      zoomInLabel: 'Vergrößern',
      resetZoomLabel: 'Anpassen (100%)',
      dialogAriaLabel: 'Vergrößerte Ansicht des TZ15®-Verpackungssystems',
      hintText:
        'Nutzen Sie die Zoom-Steuerung, um Typografie, Veredelungen und Proportionen im Detail zu prüfen.',
    },
    officialReferenceLinks: {
      anvisa: [
        {
          label: 'Offizielles Anvisa-Portal',
          url: 'https://www.gov.br/anvisa/pt-br',
        },
      ],
      ema: [
        {
          label: 'EMA EPAR-Bewertungsbericht (Tirzepatid)',
          url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/mounjaro',
        },
      ],
      'peer-reviewed': [
        {
          label: 'SURMOUNT-1 · NEJM (2022)',
          url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2206038',
        },
        {
          label: 'SURPASS-2 · NEJM (2021)',
          url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2107519',
        },
      ],
    },
    footerPremium: {
      colophonKicker: 'Wissenschaftliches Dossier · Private Studie',
      editorialSummary:
        'Unabhängige Fachinformation zum Wirkstoff Tirzepatid auf Grundlage offizieller Behördenquellen, verbunden mit der privaten Designstudie TZ15®.',
      navigationHeading: 'Dossier-Verzeichnis',
      resourcesHeading: 'Werkzeuge & Quellen',
      referencesHeading: 'Offizielle Referenzen',
      languageHeading: 'Sprache der Ausgabe',
      packagingLinkLabel: 'TZ15® Verpackungssystem',
      bmiToolLinkLabel: 'Informativer BMI-Rechner',
      checklistLinkLabel: 'Checkliste für das Arztgespräch',
      governanceTitle: 'Redaktionelle Transparenz & ärztliche Verantwortung',
      backToTopLabel: 'Nach oben',
      editionNote: 'Dreisprachige Ausgabe · PT · ES · DE',
    },
  },
};
