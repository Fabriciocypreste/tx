export type LanguageCode = 'pt' | 'es' | 'de';

export type PackagingViewId = 'pair' | 'vial' | 'carton';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  htmlLang: string;
}

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  { code: 'pt', label: 'Português', htmlLang: 'pt-BR' },
  { code: 'es', label: 'Español', htmlLang: 'es-ES' },
  { code: 'de', label: 'Deutsch', htmlLang: 'de-DE' },
];

export interface ColorSwatchSpec {
  id: string;
  name: string;
  role: string;
  hex: string;
  pantone: string;
  textLight: boolean;
}

export interface PackagingDetailPoint {
  id: string;
  title: string;
  detail: string;
  spec: string;
}

export interface PackagingViewSpec {
  id: PackagingViewId;
  tabLabel: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  dimensions: string;
  material: string;
  finish: string;
  points: PackagingDetailPoint[];
}

export interface TechnicalSpecRow {
  label: string;
  value: string;
  note: string;
}

export interface SiteContent {
  metaTitle: string;
  nav: {
    home: string;
    tirzepatide: string;
    mechanism: string;
    clinicalStudies: string;
    indications: string;
    safety: string;
    faq: string;
    packaging: string;
    identity: string;
    information: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    motto: string;
    headlinePrefix: string;
    headlineEmphasis: string;
    headlineLineTwo: string;
    subtitleLineOne: string;
    subtitleLineTwo: string;
    footnote: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  pillars: {
    identity: { title: string; description: string };
    packaging: { title: string; description: string };
    technical: { title: string; description: string };
  };
  identitySection: {
    indexLabel: string;
    title: string;
    lead: string;
    paletteHeading: string;
    copyHint: string;
    copiedLabel: string;
    swatches: ColorSwatchSpec[];
    typographyHeading: string;
    typographySpecimenNote: string;
    typographyRoles: {
      displayLabel: string;
      displaySample: string;
      displayMeta: string;
      bodyLabel: string;
      bodySample: string;
      bodyMeta: string;
    };
    brandArchitectureHeading: string;
    brandArchitectureItems: {
      title: string;
      description: string;
    }[];
  };
  packagingSection: {
    indexLabel: string;
    title: string;
    lead: string;
    specLabels: {
      dimensions: string;
      material: string;
      finish: string;
    };
    views: Record<PackagingViewId, PackagingViewSpec>;
  };
  technicalSection: {
    indexLabel: string;
    title: string;
    lead: string;
    tableHeading: string;
    tableHeaders: {
      parameter: string;
      specification: string;
      application: string;
    };
    specs: TechnicalSpecRow[];
    evaluation: {
      heading: string;
      description: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      decisionLabel: string;
      decisions: {
        approve: string;
        revisions: string;
        meeting: string;
      };
      notesLabel: string;
      notesPlaceholder: string;
      submitButton: string;
      resetButton: string;
      successTitle: string;
      successBody: string;
      summaryLabels: {
        reviewer: string;
        decision: string;
        notes: string;
      };
      errors: {
        nameRequired: string;
        emailInvalid: string;
        notesRequired: string;
      };
    };
  };
  footer: {
    disclaimer: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, SiteContent> = {
  pt: {
    metaTitle: 'TZ15® — Ciência, Conhecimento e Cuidado | Editorial Científico',
    nav: {
      home: 'Início',
      tirzepatide: 'Tirzepatida',
      mechanism: 'Como funciona',
      clinicalStudies: 'Estudos clínicos',
      indications: 'Indicações',
      safety: 'Segurança',
      faq: 'FAQ',
      packaging: 'Embalagens',
      identity: 'Identidade',
      information: 'Informações',
      menuOpenLabel: 'Abrir menu de navegação',
      menuCloseLabel: 'Fechar menu de navegação',
      languageLabel: 'Selecionar idioma',
    },
    hero: {
      kicker: 'TZ15® · Editorial Científico',
      motto: 'Ciência, conhecimento e cuidado.',
      headlinePrefix: 'Ciência, ',
      headlineEmphasis: 'conhecimento',
      headlineLineTwo: 'e cuidado.',
      subtitleLineOne: 'Informação científica clara e equilibrada sobre a tirzepatida,',
      subtitleLineTwo: 'seu mecanismo de ação, evidências clínicas e segurança no cuidado médico.',
      footnote: 'Conteúdo científico educativo · Uso sob prescrição e acompanhamento médico',
      primaryCta: 'Explorar a Tirzepatida',
      secondaryCta: 'Guia de Aplicação',
      imageAlt:
        'Apresentação institucional TZ15® Tirzepatida 15 mg/0,7 ml.',
    },
    pillars: {
      identity: {
        title: 'Evidência Científica',
        description: 'Informação equilibrada sobre a tirzepatida baseada em Anvisa, EMA e estudos publicados.',
      },
      packaging: {
        title: 'Guia de Aplicação',
        description: 'Tutoriais passo a passo sobre caneta injetora, rodízio subcutâneo e descarte seguro.',
      },
      technical: {
        title: 'Acompanhamento Médico',
        description: 'Segurança clínica, critérios de indicação e decisão sempre compartilhada com o médico.',
      },
    },
    identitySection: {
      indexLabel: 'Estudo Conceitual TZ15® · Identidade Visual',
      title: 'Direção de arte e arquitetura de marca',
      lead: 'Cada elemento cromático, tipográfico e tátil foi projetado para equilibrar rigor farmacêutico com distinção editorial de alto valor percebido.',
      paletteHeading: 'Sistema Cromático',
      copyHint: 'Copiar código',
      copiedLabel: 'Copiado',
      swatches: [
        {
          id: 'gold',
          name: 'Ouro Imperial',
          role: 'Assinatura TZ15®, selo de louro e faixa metálica',
          hex: '#C5932C',
          pantone: 'PMS 871 C',
          textLight: false,
        },
        {
          id: 'ivory',
          name: 'Marfim Clínico',
          role: 'Cartucho estrutural, rótulo primário e superfícies',
          hex: '#F7F1E7',
          pantone: 'Warm White 01',
          textLight: false,
        },
        {
          id: 'amber',
          name: 'Âmbar Fotoprotetor',
          role: 'Vidro borossilicato Tipo I com proteção UV',
          hex: '#5C2608',
          pantone: 'Amber Glass 4625',
          textLight: true,
        },
        {
          id: 'obsidian',
          name: 'Obsidiana Mineral',
          role: 'Tipografia técnica, contraste e cenário de apresentação',
          hex: '#14100C',
          pantone: 'Black 6 C',
          textLight: true,
        },
      ],
      typographyHeading: 'Hierarquia Tipográfica',
      typographySpecimenNote:
        'Contraste clássico entre serifa itálica de assinatura e serifa editorial de leitura precisa para dosagem e nomenclatura clínica.',
      typographyRoles: {
        displayLabel: 'Assinatura & Títulos',
        displaySample: 'TZ15® Tirzepatida',
        displayMeta: 'Playfair Display · Itálico 700 & Regular 500',
        bodyLabel: 'Nomenclatura & Especificações',
        bodySample: 'Solução conceitual 15 mg/0,7 ml — padrão visual de apresentação.',
        bodyMeta: 'Source Serif 4 · Regular 400 & Semibold 600',
      },
      brandArchitectureHeading: 'Elementos Proprietários',
      brandArchitectureItems: [
        {
          title: 'Selo Superior com Ramos de Louro',
          description:
            'Lacre dourado aplicado sobre a dobra superior do cartucho, reforçando autenticidade visual e integridade de abertura.',
        },
        {
          title: 'Onda Metálica Contínua',
          description:
            'Faixa curva em ouro escovado que conecta visualmente o rótulo do frasco-ampola à base frontal do cartucho externo.',
        },
        {
          title: 'Monograma Institucional GF®',
          description:
            'Assinatura posicionada na zona inferior de ancoragem com alto contraste sobre o acabamento metálico.',
        },
      ],
    },
    packagingSection: {
      indexLabel: 'Estudo Conceitual TZ15® · Sistema de Embalagens',
      title: 'Integração entre frasco primário e cartucho externo',
      lead: 'Explore individualmente os componentes do sistema TZ15® para avaliar proporções, leitura frontal de dosagem e acabamentos gráficos.',
      specLabels: {
        dimensions: 'Dimensões',
        material: 'Material',
        finish: 'Acabamento',
      },
      views: {
        pair: {
          id: 'pair',
          tabLabel: 'Conjunto Completo',
          title: 'Harmonização Primária e Secundária',
          subtitle:
            'Alinhamento rigoroso entre a hierarquia frontal do cartucho e o rótulo envolvente do frasco âmbar.',
          imageSrc: '/assets/aistudio/conjunto_d4fffc09.webp',
          imageAlt: 'Conjunto completo TZ15® com frasco âmbar e cartucho branco e dourado.',
          dimensions: 'Cartucho 42 × 42 × 78 mm · Frasco Ø 22 × 54 mm',
          material: 'Cartão de alta gramatura + Frasco âmbar (especificação conceitual)',
          finish: 'Hot-stamping dourado, relevo seco e verniz fosco suave',
          points: [
            {
              id: 'alignment',
              title: 'Alinhamento de Dosagem',
              detail: 'O bloco dourado de 15 mg/0,7 ml mantém leitura imediata na mesma linha visual nos dois suportes.',
              spec: 'Alta legibilidade',
            },
            {
              id: 'wave',
              title: 'Continuidade da Faixa Ouro',
              detail: 'A curva metálica inferior cria identidade de linha imediata quando expostos lado a lado.',
              spec: 'Foil ouro acetinado',
            },
            {
              id: 'proportion',
              title: 'Proporção Ergonômica',
              detail: 'Berço interno calibrado protege o frasco durante transporte e valoriza a abertura.',
              spec: 'Estudo estrutural',
            },
          ],
        },
        vial: {
          id: 'vial',
          tabLabel: 'Frasco Âmbar',
          title: 'Embalagem Primária — Frasco 15 mg/0,7 ml',
          subtitle:
            'Vidro âmbar fotoprotetor com tampa flip-off dourada metálica, colarinho em alumínio anodizado e rótulo clínico de alta definição.',
          imageSrc: '/assets/aistudio/frasco-ambar_9dba6f2c.webp',
          imageAlt: 'Detalhe aproximado do frasco-ampola âmbar TZ15® Tirzepatida 15 mg/0,7 ml.',
          dimensions: 'Proporção conceitual de frasco-ampola',
          material: 'Vidro âmbar fotoprotetor (especificação conceitual)',
          finish: 'Tampa metálica dourada fosca + selo alumínio prateado',
          points: [
            {
              id: 'cap',
              title: 'Tampa Flip-Off Dourada',
              detail: 'Acabamento metálico acetinado combinando com o dourado tipográfico do rótulo.',
              spec: 'Acabamento metálico',
            },
            {
              id: 'glass',
              title: 'Proteção Fotossensível',
              detail: 'Corpo em vidro âmbar escuro desenhado como proposta visual para formulações sensíveis à luz.',
              spec: 'Vidro âmbar',
            },
            {
              id: 'label',
              title: 'Rótulo Perolado de Alta Nitidez',
              detail: 'Proposta de rótulo envolvente desenhada para manter leitura clara sob diferentes condições de uso.',
              spec: 'Estudo gráfico',
            },
          ],
        },
        carton: {
          id: 'carton',
          tabLabel: 'Cartucho Externo',
          title: 'Embalagem Secundária — Cartucho Estrutural',
          subtitle:
            'Cartucho vertical em papel cartão marfim de alta gramatura com lacre superior em louro dourado e gravação lateral em relevo seco.',
          imageSrc: '/assets/aistudio/caixa_cfcf1a27.webp',
          imageAlt: 'Detalhe do cartucho externo branco e dourado TZ15® com selo de louro.',
          dimensions: 'Proporção conceitual de cartucho vertical',
          material: 'Papel cartão de alta gramatura (especificação conceitual)',
          finish: 'Laminação soft-touch + hot-stamping ouro + alto-relevo',
          points: [
            {
              id: 'seal',
              title: 'Lacre de Autenticidade',
              detail: 'Selo circular com ramos de louro e gravação TZ15® dobrado sobre a aba superior.',
              spec: 'Selo inviolável',
            },
            {
              id: 'emboss',
              title: 'Relevo Lateral Discreto',
              detail: 'Marca TZ15® em baixo-relevo tonal na face lateral para sofisticação sob luz dirigida.',
              spec: 'Relevo seco 0,4 mm',
            },
            {
              id: 'dose',
              title: 'Cartucho de Dosagem',
              detail: 'Faixa dourada central com 15 mg/0,7 ml em branco puro para diferenciação instantânea.',
              spec: 'Leitura a 1,5 m',
            },
          ],
        },
      },
    },
    technicalSection: {
      indexLabel: 'Estudo Conceitual TZ15® · Apresentação Técnica',
      title: 'Especificações estruturais e parecer do cliente',
      lead: 'Resumo técnico consolidado para revisão estratégica, aprovação de direção visual ou solicitação de ajustes finos antes da etapa produtiva.',
      tableHeading: 'Ficha de Especificação Visual',
      tableHeaders: {
        parameter: 'Parâmetro',
        specification: 'Especificação Conceitual',
        application: 'Aplicação',
      },
      specs: [
        {
          label: 'Identificação',
          value: 'TZ15® · Tirzepatida',
          note: 'Marca principal e denominação',
        },
        {
          label: 'Concentração Visual',
          value: '15 mg/0,7 ml',
          note: 'Destaque central em faixa ouro',
        },
        {
          label: 'Embalagem Primária',
          value: 'Frasco âmbar Tipo I · 2 ml',
          note: 'Tampa dourada + colarinho alumínio',
        },
        {
          label: 'Embalagem Secundária',
          value: 'Cartucho 42 × 42 × 78 mm',
          note: 'Cartão 350 g/m² soft-touch marfim',
        },
        {
          label: 'Acabamentos Gráficos',
          value: 'Hot-stamping ouro + relevo seco',
          note: 'Selo de louro, logo TZ15® e onda',
        },
        {
          label: 'Assinatura Institucional',
          value: 'GF®',
          note: 'Ancoragem inferior frontal',
        },
      ],
      evaluation: {
        heading: 'Parecer da Avaliação Privada',
        description:
          'Registre sua decisão ou observações sobre o estudo conceitual TZ15® para encaminhamento imediato à equipe de direção.',
        nameLabel: 'Nome completo',
        namePlaceholder: 'Ex.: Dr. Henrique Almeida',
        emailLabel: 'E-mail corporativo',
        emailPlaceholder: 'nome@empresa.com',
        decisionLabel: 'Decisão sobre o estudo',
        decisions: {
          approve: 'Aprovar direção visual',
          revisions: 'Solicitar ajustes pontuais',
          meeting: 'Agendar revisão executiva',
        },
        notesLabel: 'Observações estratégicas',
        notesPlaceholder:
          'Compartilhe considerações sobre tipografia, acabamentos metálicos, hierarquia de dosagem ou próximos passos...',
        submitButton: 'Registrar parecer privado',
        resetButton: 'Enviar nova observação',
        successTitle: 'Parecer registrado com sucesso',
        successBody:
          'Sua avaliação sobre o estudo conceitual TZ15® foi consolidada para o próximo ciclo de revisão.',
        summaryLabels: {
          reviewer: 'Avaliador',
          decision: 'Diretriz selecionada',
          notes: 'Observações',
        },
        errors: {
          nameRequired: 'Informe seu nome para registrar a avaliação.',
          emailInvalid: 'Informe um endereço de e-mail válido.',
          notesRequired: 'Adicione ao menos uma observação breve (mínimo de 10 caracteres).',
        },
      },
    },
    footer: {
      disclaimer:
        'Conteúdo informativo de caráter educativo sobre a tirzepatida, fundamentado em literatura científica e documentos regulatórios oficiais. Não substitui consulta, diagnóstico, prescrição médica ou a leitura integral da bula.',
      copyright: '© TZ15® · Editorial Científico',
    },
  },

  es: {
    metaTitle: 'TZ15® — Ciencia, Conocimiento y Cuidado | Editorial Científico',
    nav: {
      home: 'Inicio',
      tirzepatide: 'Tirzepatida',
      mechanism: 'Cómo actúa',
      clinicalStudies: 'Estudios clínicos',
      indications: 'Indicaciones',
      safety: 'Seguridad',
      faq: 'FAQ',
      packaging: 'Envases',
      identity: 'Identidad',
      information: 'Información',
      menuOpenLabel: 'Abrir menú de navegación',
      menuCloseLabel: 'Cerrar menú de navegación',
      languageLabel: 'Seleccionar idioma',
    },
    hero: {
      kicker: 'TZ15® · Editorial Científico',
      motto: 'Ciencia, conocimiento y cuidado.',
      headlinePrefix: 'Ciencia, ',
      headlineEmphasis: 'conocimiento',
      headlineLineTwo: 'y cuidado.',
      subtitleLineOne: 'Información científica clara y equilibrada sobre la tirzepatida,',
      subtitleLineTwo: 'su mecanismo de acción, evidencia clínica y seguridad bajo seguimiento médico.',
      footnote: 'Contenido científico educativo · Uso bajo prescripción y seguimiento médico',
      primaryCta: 'Explorar la Tirzepatida',
      secondaryCta: 'Guía de Aplicación',
      imageAlt:
        'Presentación institucional TZ15® Tirzepatida 15 mg/0,7 ml.',
    },
    pillars: {
      identity: {
        title: 'Evidencia Científica',
        description: 'Información equilibrada sobre la tirzepatida respaldada por Anvisa, EMA y ensayos publicados.',
      },
      packaging: {
        title: 'Guía de Aplicación',
        description: 'Tutoriales paso a paso sobre pluma inyectora, rotación subcutánea y desecho seguro.',
      },
      technical: {
        title: 'Seguimiento Médico',
        description: 'Seguridad clínica, criterios de indicación y decisión siempre orientada por un médico.',
      },
    },
    identitySection: {
      indexLabel: 'Estudio Conceptual TZ15® · Identidad Visual',
      title: 'Dirección de arte y arquitectura de marca',
      lead: 'Cada recurso cromático, tipográfico y táctil equilibra la precisión farmacéutica con una presencia editorial de alto valor percibido.',
      paletteHeading: 'Sistema Cromático',
      copyHint: 'Copiar código',
      copiedLabel: 'Copiado',
      swatches: [
        {
          id: 'gold',
          name: 'Oro Imperial',
          role: 'Firma TZ15®, sello de laurel y banda metálica',
          hex: '#C5932C',
          pantone: 'PMS 871 C',
          textLight: false,
        },
        {
          id: 'ivory',
          name: 'Marfil Clínico',
          role: 'Estuche estructural, etiqueta primaria y superficies',
          hex: '#F7F1E7',
          pantone: 'Warm White 01',
          textLight: false,
        },
        {
          id: 'amber',
          name: 'Ámbar Fotoprotector',
          role: 'Vidrio borosilicato Tipo I con protección UV',
          hex: '#5C2608',
          pantone: 'Amber Glass 4625',
          textLight: true,
        },
        {
          id: 'obsidian',
          name: 'Obsidiana Mineral',
          role: 'Tipografía técnica, contraste y escenario visual',
          hex: '#14100C',
          pantone: 'Black 6 C',
          textLight: true,
        },
      ],
      typographyHeading: 'Jerarquía Tipográfica',
      typographySpecimenNote:
        'Contraste clásico entre serifa itálica de firma y serifa editorial de lectura nítida para dosificación y denominación clínica.',
      typographyRoles: {
        displayLabel: 'Firma y Titulares',
        displaySample: 'TZ15® Tirzepatida',
        displayMeta: 'Playfair Display · Itálica 700 y Regular 500',
        bodyLabel: 'Nomenclatura y Especificaciones',
        bodySample: 'Solución conceptual 15 mg/0,7 ml — estándar visual de presentación.',
        bodyMeta: 'Source Serif 4 · Regular 400 y Semibold 600',
      },
      brandArchitectureHeading: 'Elementos Propietarios',
      brandArchitectureItems: [
        {
          title: 'Sello Superior de Laurel',
          description:
            'Precinto dorado aplicado sobre el pliegue superior del estuche, reforzando autenticidad visual e integridad.',
        },
        {
          title: 'Onda Metálica Continua',
          description:
            'Banda curva en oro satinado que une visualmente la etiqueta del vial con la base frontal del estuche.',
        },
        {
          title: 'Monograma Institucional GF®',
          description:
            'Firma posicionada en la zona inferior con alto contraste sobre el acabado metálico.',
        },
      ],
    },
    packagingSection: {
      indexLabel: 'Estudio Conceptual TZ15® · Sistema de Envases',
      title: 'Integración de frasco primario y estuche exterior',
      lead: 'Explore cada componente del sistema TZ15® para revisar proporciones, legibilidad frontal de dosis y acabados gráficos.',
      specLabels: {
        dimensions: 'Dimensiones',
        material: 'Material',
        finish: 'Acabado',
      },
      views: {
        pair: {
          id: 'pair',
          tabLabel: 'Conjunto Completo',
          title: 'Armonización Primaria y Secundaria',
          subtitle:
            'Alineación precisa entre la jerarquía frontal del estuche y la etiqueta envolvente del vial ámbar.',
          imageSrc: '/assets/aistudio/conjunto_d4fffc09.webp',
          imageAlt: 'Conjunto completo TZ15® con vial ámbar y estuche blanco y dorado.',
          dimensions: 'Estuche 42 × 42 × 78 mm · Vial Ø 22 × 54 mm',
          material: 'Cartulina de alto gramaje + Frasco ámbar (especificación conceptual)',
          finish: 'Estampado dorado, golpe seco y barniz mate suave',
          points: [
            {
              id: 'alignment',
              title: 'Alineación de Dosificación',
              detail: 'El bloque dorado 15 mg/0,7 ml mantiene lectura inmediata a la misma altura visual.',
              spec: 'Alta legibilidad',
            },
            {
              id: 'wave',
              title: 'Continuidad de la Banda Oro',
              detail: 'La curva metálica inferior construye cohesión inmediata entre ambos soportes.',
              spec: 'Foil oro satinado',
            },
            {
              id: 'proportion',
              title: 'Proporción Ergonómica',
              detail: 'Cuna interior calibrada que protege el frasco y eleva la experiencia de apertura.',
              spec: 'Estudio estructural',
            },
          ],
        },
        vial: {
          id: 'vial',
          tabLabel: 'Frasco Ámbar',
          title: 'Envase Primario — Vial 15 mg/0,7 ml',
          subtitle:
            'Vidrio ámbar fotoprotector con tapa flip-off dorada metálica, casquillo de aluminio y etiqueta clínica de alta definición.',
          imageSrc: '/assets/aistudio/frasco-ambar_9dba6f2c.webp',
          imageAlt: 'Detalle del vial ámbar TZ15® Tirzepatida 15 mg/0,7 ml.',
          dimensions: 'Proporción conceptual de vial',
          material: 'Vidrio ámbar fotoprotector (especificación conceptual)',
          finish: 'Tapa metálica dorada mate + sello de aluminio plateado',
          points: [
            {
              id: 'cap',
              title: 'Tapa Flip-Off Dorada',
              detail: 'Acabado metálico cepillado en armonía con el tono dorado de la etiqueta.',
              spec: 'Acabado metálico',
            },
            {
              id: 'glass',
              title: 'Protección Fotosensible',
              detail: 'Cuerpo en vidrio ámbar oscuro concebido como propuesta visual para protección lumínica.',
              spec: 'Vidrio ámbar',
            },
            {
              id: 'label',
              title: 'Etiqueta Perlada de Alta Nitidez',
              detail: 'Propuesta gráfica envolvente diseñada para conservar nitidez y legibilidad.',
              spec: 'Estudio gráfico',
            },
          ],
        },
        carton: {
          id: 'carton',
          tabLabel: 'Estuche Exterior',
          title: 'Envase Secundario — Estuche Estructural',
          subtitle:
            'Estuche vertical en cartulina marfil de alto gramaje con precinto de laurel dorado y relieve seco lateral.',
          imageSrc: '/assets/aistudio/caixa_cfcf1a27.webp',
          imageAlt: 'Detalle del estuche blanco y dorado TZ15® con sello de laurel.',
          dimensions: 'Proporción conceptual de estuche vertical',
          material: 'Cartulina de alto gramaje (especificación conceptual)',
          finish: 'Laminado soft-touch + hot-stamping oro + alto relieve',
          points: [
            {
              id: 'seal',
              title: 'Precinto de Autenticidad',
              detail: 'Sello circular con corona de laurel y marca TZ15® sobre la solapa superior.',
              spec: 'Sello inviolable',
            },
            {
              id: 'emboss',
              title: 'Relieve Lateral Sutil',
              detail: 'Logotipo TZ15® en bajorrelieve tonal sobre el lateral para elegancia bajo luz rasante.',
              spec: 'Relieve seco 0,4 mm',
            },
            {
              id: 'dose',
              title: 'Bloque de Dosificación',
              detail: 'Banda dorada central con 15 mg/0,7 ml en blanco puro de rápida identificación.',
              spec: 'Lectura a 1,5 m',
            },
          ],
        },
      },
    },
    technicalSection: {
      indexLabel: 'Estudio Conceptual TZ15® · Presentación Técnica',
      title: 'Especificaciones estructurales y evaluación del cliente',
      lead: 'Resumen técnico consolidado para la revisión estratégica, aprobación visual o solicitud de ajustes previos a producción.',
      tableHeading: 'Ficha de Especificación Visual',
      tableHeaders: {
        parameter: 'Parámetro',
        specification: 'Especificación Conceptual',
        application: 'Aplicación',
      },
      specs: [
        {
          label: 'Identificación',
          value: 'TZ15® · Tirzepatida',
          note: 'Marca principal y denominación',
        },
        {
          label: 'Concentración Visual',
          value: '15 mg/0,7 ml',
          note: 'Destaque central en banda oro',
        },
        {
          label: 'Envase Primario',
          value: 'Vial ámbar Tipo I · 2 ml',
          note: 'Tapa dorada + anillo de aluminio',
        },
        {
          label: 'Envase Secundario',
          value: 'Estuche 42 × 42 × 78 mm',
          note: 'Cartulina 350 g/m² soft-touch marfil',
        },
        {
          label: 'Acabados Gráficos',
          value: 'Hot-stamping oro + relieve seco',
          note: 'Sello de laurel, logo TZ15® y onda',
        },
        {
          label: 'Firma Institucional',
          value: 'GF®',
          note: 'Anclaje frontal inferior',
        },
      ],
      evaluation: {
        heading: 'Dictamen de Evaluación Privada',
        description:
          'Registre su decisión u observaciones sobre el estudio conceptual TZ15® para coordinación directa con el equipo.',
        nameLabel: 'Nombre completo',
        namePlaceholder: 'Ej.: Dra. Sofía Navarro',
        emailLabel: 'Correo corporativo',
        emailPlaceholder: 'nombre@empresa.com',
        decisionLabel: 'Decisión sobre el estudio',
        decisions: {
          approve: 'Aprobar dirección visual',
          revisions: 'Solicitar ajustes puntuales',
          meeting: 'Programar revisión ejecutiva',
        },
        notesLabel: 'Observaciones estratégicas',
        notesPlaceholder:
          'Indique comentarios sobre tipografía, acabados metálicos, jerarquía de dosis o próximos pasos...',
        submitButton: 'Registrar dictamen privado',
        resetButton: 'Enviar nueva observación',
        successTitle: 'Dictamen registrado correctamente',
        successBody:
          'Su evaluación del estudio conceptual TZ15® ha sido registrada para la siguiente etapa de revisión.',
        summaryLabels: {
          reviewer: 'Evaluador',
          decision: 'Directriz seleccionada',
          notes: 'Observaciones',
        },
        errors: {
          nameRequired: 'Ingrese su nombre para registrar la evaluación.',
          emailInvalid: 'Ingrese un correo electrónico válido.',
          notesRequired: 'Incluya una breve observación (mínimo 10 caracteres).',
        },
      },
    },
    footer: {
      disclaimer:
        'Contenido informativo de carácter educativo sobre la tirzepatida, respaldado en literatura científica y documentos regulatorios oficiales. No sustituye la consulta, el diagnóstico, la prescripción médica ni la lectura íntegra del prospecto.',
      copyright: '© TZ15® · Editorial Científico',
    },
  },

  de: {
    metaTitle: 'TZ15® — Wissenschaft, Wissen und Fürsorge | Wissenschaftliches Editorial',
    nav: {
      home: 'Start',
      tirzepatide: 'Tirzepatid',
      mechanism: 'Wirkmechanismus',
      clinicalStudies: 'Klinische Studien',
      indications: 'Indikationen',
      safety: 'Sicherheit',
      faq: 'FAQ',
      packaging: 'Verpackung',
      identity: 'Identität',
      information: 'Informationen',
      menuOpenLabel: 'Navigationsmenü öffnen',
      menuCloseLabel: 'Navigationsmenü schließen',
      languageLabel: 'Sprache auswählen',
    },
    hero: {
      kicker: 'TZ15® · Wissenschaftliches Editorial',
      motto: 'Wissenschaft, Wissen und Fürsorge.',
      headlinePrefix: 'Wissenschaft, ',
      headlineEmphasis: 'Wissen',
      headlineLineTwo: 'und Fürsorge.',
      subtitleLineOne: 'Fundierte, ausgewogene Fachinformation zu Tirzepatid,',
      subtitleLineTwo: 'Wirkmechanismus, klinischer Evidenz und Sicherheit in der ärztlichen Begleitung.',
      footnote: 'Medizinische Fachinformation · Anwendung nur nach ärztlicher Verordnung',
      primaryCta: 'Tirzepatid entdecken',
      secondaryCta: 'Anwendungsleitfaden',
      imageAlt:
        'Institutionelle Darstellung TZ15® Tirzepatid 15 mg/0,7 ml.',
    },
    pillars: {
      identity: {
        title: 'Wissenschaftliche Evidenz',
        description: 'Ausgewogene Information zu Tirzepatid nach Anvisa, EMA und Peer-Review-Studien.',
      },
      packaging: {
        title: 'Anwendungsleitfaden',
        description: 'Schritt-für-Schritt-Guides zu Injektionspen, Injektionsstellen-Rotation und Entsorgung.',
      },
      technical: {
        title: 'Ärztliche Begleitung',
        description: 'Klinische Sicherheit, Indikationskriterien und individuelle ärztliche Entscheidung.',
      },
    },
    identitySection: {
      indexLabel: 'Konzeptstudie TZ15® · Visuelle Identität',
      title: 'Art-Direktion und Markenarchitektur',
      lead: 'Jedes farbige, typografische und haptische Detail verbindet pharmazeutische Präzision mit einer außergewöhnlich hochwertigen visuellen Präsenz.',
      paletteHeading: 'Farbsystem',
      copyHint: 'Farbcode kopieren',
      copiedLabel: 'Kopiert',
      swatches: [
        {
          id: 'gold',
          name: 'Imperialgold',
          role: 'TZ15®-Wortmarke, Lorbeersiegel und Metallband',
          hex: '#C5932C',
          pantone: 'PMS 871 C',
          textLight: false,
        },
        {
          id: 'ivory',
          name: 'Klinisches Elfenbein',
          role: 'Faltschachtel, Primäretikett und Flächen',
          hex: '#F7F1E7',
          pantone: 'Warm White 01',
          textLight: false,
        },
        {
          id: 'amber',
          name: 'Lichtschutz-Bernstein',
          role: 'Typ-I-Borosilikatglas mit UV-Filterung',
          hex: '#5C2608',
          pantone: 'Amber Glass 4625',
          textLight: true,
        },
        {
          id: 'obsidian',
          name: 'Mineral-Obsidian',
          role: 'Fachtypografie, Kontrast und Studio-Bühne',
          hex: '#14100C',
          pantone: 'Black 6 C',
          textLight: true,
        },
      ],
      typographyHeading: 'Typografische Hierarchie',
      typographySpecimenNote:
        'Klassischer Kontrast zwischen kursiver Display-Serife für die Wortmarke und präziser Editorial-Serife für Dosierung und Bezeichnung.',
      typographyRoles: {
        displayLabel: 'Wortmarke & Überschriften',
        displaySample: 'TZ15® Tirzepatida',
        displayMeta: 'Playfair Display · Kursiv 700 & Regular 500',
        bodyLabel: 'Nomenklatur & Spezifikation',
        bodySample: 'Konzeptlösung 15 mg/0,7 ml — visueller Präsentationsstandard.',
        bodyMeta: 'Source Serif 4 · Regular 400 & Semibold 600',
      },
      brandArchitectureHeading: 'Markenelemente',
      brandArchitectureItems: [
        {
          title: 'Oberes Lorbeer-Siegel',
          description:
            'Goldenes Verschlusssiegel über der Deckellasche als Zeichen visueller Authentizität und Unversehrtheit.',
        },
        {
          title: 'Durchgehende Goldwelle',
          description:
            'Geschwungenes Metallband, das Primäretikett und Faltschachtel visuell zu einer Einheit verbindet.',
        },
        {
          title: 'Institutionelles Monogramm GF®',
          description:
            'Klare Platzierung im unteren Markenanker mit hohem Kontrast auf metallischem Untergrund.',
        },
      ],
    },
    packagingSection: {
      indexLabel: 'Konzeptstudie TZ15® · Verpackungssystem',
      title: 'Abstimmung von Primärfläschchen und Faltschachtel',
      lead: 'Prüfen Sie die einzelnen Komponenten des TZ15®-Systems im Detail — von Proportionen bis hin zur Veredelung.',
      specLabels: {
        dimensions: 'Abmessungen',
        material: 'Material',
        finish: 'Veredelung',
      },
      views: {
        pair: {
          id: 'pair',
          tabLabel: 'Gesamtensemble',
          title: 'Primär- und Sekundärharmonie',
          subtitle:
            'Präzise Abstimmung zwischen Frontlayout der Faltschachtel und umlaufendem Etikett des Braunglas-Fläschchens.',
          imageSrc: '/assets/aistudio/conjunto_d4fffc09.webp',
          imageAlt: 'TZ15® Gesamtensemble aus Braunglas-Fläschchen und weiß-goldener Faltschachtel.',
          dimensions: 'Schachtel 42 × 42 × 78 mm · Fläschchen Ø 22 × 54 mm',
          material: 'Schwerer Karton + Braunglas-Fläschchen (Konzeptspezifikation)',
          finish: 'Gold-Heißfolie, Blindprägung und Soft-Touch-Lack',
          points: [
            {
              id: 'alignment',
              title: 'Dosierungsausrichtung',
              detail: 'Das goldene Feld 15 mg/0,7 ml liegt auf beiden Trägern auf derselben Sichtachse.',
              spec: 'Hohe Lesbarkeit',
            },
            {
              id: 'wave',
              title: 'Kontinuität der Goldwelle',
              detail: 'Die geschwungene Metallfläche schafft sofortige Wiedererkennbarkeit im Verbund.',
              spec: 'Satinierte Goldfolie',
            },
            {
              id: 'proportion',
              title: 'Ergonomische Proportion',
              detail: 'Passgenauer Inneneinsatz schützt das Fläschchen und unterstreicht das Öffnungserlebnis.',
              spec: 'Strukturstudie',
            },
          ],
        },
        vial: {
          id: 'vial',
          tabLabel: 'Braunglas-Fläschchen',
          title: 'Primärverpackung — Fläschchen 15 mg/0,7 ml',
          subtitle:
            'Lichtschützendes Braunglas mit goldener Flip-Off-Kappe, Aluminium-Bördelring und hochauflösendem Etikett.',
          imageSrc: '/assets/aistudio/frasco-ambar_9dba6f2c.webp',
          imageAlt: 'Detailansicht des TZ15® Tirzepatida 15 mg/0,7 ml Braunglas-Fläschchens.',
          dimensions: 'Konzeptproportion Fläschchen',
          material: 'Lichtschützendes Braunglas (Konzeptspezifikation)',
          finish: 'Matte goldene Metallkappe + silberner Aluminiumring',
          points: [
            {
              id: 'cap',
              title: 'Goldene Flip-Off-Kappe',
              detail: 'Satinierte Metalloberfläche abgestimmt auf den Goldton der Typografie.',
              spec: 'Metall-Finish',
            },
            {
              id: 'glass',
              title: 'Lichtschutz-Konzept',
              detail: 'Dunkler Braunglaskörper als visuelle Designstudie für lichtempfindliche Formulierungen.',
              spec: 'Braunglas',
            },
            {
              id: 'label',
              title: 'Hochauflösendes Etikett',
              detail: 'Umlaufendes Etikettenkonzept für klare Lesbarkeit von Name und Dosierung.',
              spec: 'Grafikstudie',
            },
          ],
        },
        carton: {
          id: 'carton',
          tabLabel: 'Faltschachtel',
          title: 'Sekundärverpackung — Struktur-Faltschachtel',
          subtitle:
            'Aufrechte Faltschachtel aus schwerem Elfenbeinkarton mit goldenem Lorbeersiegel und seitlicher Blindprägung.',
          imageSrc: '/assets/aistudio/caixa_cfcf1a27.webp',
          imageAlt: 'Detailansicht der weiß-goldenen TZ15® Faltschachtel mit Lorbeersiegel.',
          dimensions: 'Konzeptproportion Faltschachtel',
          material: 'Schwerer Elfenbeinkarton (Konzeptspezifikation)',
          finish: 'Soft-Touch-Laminierung + Gold-Heißfolie + Reliefprägung',
          points: [
            {
              id: 'seal',
              title: 'Originalitätssiegel',
              detail: 'Rundes Lorbeersiegel mit TZ15®-Prägung über der oberen Verschlusskante.',
              spec: 'Erstöffnungsschutz',
            },
            {
              id: 'emboss',
              title: 'Diskrete Seitenprägung',
              detail: 'Tonale Blindprägung der TZ15®-Wortmarke auf der Seitenfläche.',
              spec: 'Blindprägung 0,4 mm',
            },
            {
              id: 'dose',
              title: 'Dosierungsfeld',
              detail: 'Zentrales Goldband mit 15 mg/0,7 ml in reinem Weiß zur klaren Erfassung.',
              spec: 'Lesbarkeit 1,5 m',
            },
          ],
        },
      },
    },
    technicalSection: {
      indexLabel: 'Konzeptstudie TZ15® · Technische Darstellung',
      title: 'Strukturelle Spezifikationen & Kundenbewertung',
      lead: 'Kompakte Übersicht aller visuellen und strukturellen Parameter zur strategischen Freigabe oder Feinabstimmung.',
      tableHeading: 'Visuelles Spezifikationsblatt',
      tableHeaders: {
        parameter: 'Parameter',
        specification: 'Konzeptspezifikation',
        application: 'Anwendung',
      },
      specs: [
        {
          label: 'Bezeichnung',
          value: 'TZ15® · Tirzepatida',
          note: 'Hauptmarke und Wirkstoffbezeichnung',
        },
        {
          label: 'Visuelle Dosierung',
          value: '15 mg/0,7 ml',
          note: 'Zentrale Hervorhebung auf Goldband',
        },
        {
          label: 'Primärverpackung',
          value: 'Typ-I-Braunglas · 2 ml',
          note: 'Goldkappe + Aluminium-Bördelring',
        },
        {
          label: 'Sekundärverpackung',
          value: 'Faltschachtel 42 × 42 × 78 mm',
          note: '350 g/m² Soft-Touch-Karton Elfenbein',
        },
        {
          label: 'Veredelung',
          value: 'Gold-Heißfolie + Blindprägung',
          note: 'Lorbeersiegel, TZ15®-Logo & Goldwelle',
        },
        {
          label: 'Markenanker',
          value: 'GF®',
          note: 'Untere Frontverankerung',
        },
      ],
      evaluation: {
        heading: 'Private Bewertungsrückmeldung',
        description:
          'Dokumentieren Sie Ihre Entscheidung oder Anmerkungen zur TZ15®-Konzeptstudie für die nächste Abstimmungsrunde.',
        nameLabel: 'Vollständiger Name',
        namePlaceholder: 'z. B. Dr. Lukas Weber',
        emailLabel: 'Geschäftliche E-Mail',
        emailPlaceholder: 'name@unternehmen.de',
        decisionLabel: 'Entscheidung zur Studie',
        decisions: {
          approve: 'Visuelle Richtung freigeben',
          revisions: 'Gezielte Anpassungen anfordern',
          meeting: 'Executive-Review vereinbaren',
        },
        notesLabel: 'Strategische Anmerkungen',
        notesPlaceholder:
          'Teilen Sie Hinweise zu Typografie, Metallveredelung, Dosierungshierarchie oder nächsten Schritten...',
        submitButton: 'Private Bewertung senden',
        resetButton: 'Weitere Anmerkung senden',
        successTitle: 'Bewertung erfolgreich erfasst',
        successBody:
          'Ihre Rückmeldung zur TZ15®-Konzeptstudie wurde für den nächsten Prüfschritt dokumentiert.',
        summaryLabels: {
          reviewer: 'Bewerter',
          decision: 'Gewählte Richtung',
          notes: 'Anmerkungen',
        },
        errors: {
          nameRequired: 'Bitte geben Sie Ihren Namen ein.',
          emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
          notesRequired: 'Bitte fügen Sie eine kurze Anmerkung hinzu (mindestens 10 Zeichen).',
        },
      },
    },
    footer: {
      disclaimer:
        'Medizinisch-wissenschaftliche Fachinformation zu Tirzepatid auf Grundlage veröffentlichter Studien und behördlicher Dokumente. Ersetzt weder ärztliche Beratung, Diagnose oder Verordnung noch die vollständige Gebrauchsinformation.',
      copyright: '© TZ15® · Wissenschaftliches Editorial',
    },
  },
};
