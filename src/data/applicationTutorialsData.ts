import type { LanguageCode } from './translations';

export type TutorialModuleId = 'injector-pen' | 'site-rotation' | 'sharps-disposal';

export type RotationZoneId = 'abdomen' | 'thigh' | 'upper-arm';

export interface TutorialStep {
  id: string;
  stepNumber: string;
  timestamp: string;
  title: string;
  caption: string;
  clinicalTip: string;
  durationSec: number;
}

export interface TutorialModule {
  id: TutorialModuleId;
  code: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  totalSeconds: number;
  imageKey: 'tutorialInjectorPen' | 'tutorialRotationZones' | 'tutorialSharpsDisposal';
  imageAlt: string;
  keyTakeaway: string;
  steps: TutorialStep[];
}

export interface RotationZoneSpec {
  id: RotationZoneId;
  code: string;
  title: string;
  distanceRule: string;
  guidance: string;
  assistanceNote: string;
  hotspot: { top: string; left: string };
}

export interface SharpsDisposalRule {
  id: string;
  code: string;
  title: string;
  detail: string;
}

export interface ApplicationTutorialsContent {
  indexLabel: string;
  title: string;
  lead: string;
  postPrescriptionBannerTitle: string;
  postPrescriptionBannerBody: string;
  qrArrivalNotice: string;
  playerLabels: {
    play: string;
    pause: string;
    prevStep: string;
    nextStep: string;
    restart: string;
    stepOfLabel: string;
    clinicalTipLabel: string;
    interactiveGuideTag: string;
    timelineAriaLabel: string;
    modulesTablistLabel: string;
  };
  modules: TutorialModule[];
  rotationPlanner: {
    kicker: string;
    title: string;
    lead: string;
    simulateWeekLabel: string;
    recommendedNextLabel: string;
    weekPrefix: string;
    zones: RotationZoneSpec[];
  };
  sharpsSummary: {
    kicker: string;
    title: string;
    rules: SharpsDisposalRule[];
  };
  qrCard: {
    kicker: string;
    title: string;
    description: string;
    scanCaption: string;
    copyLinkLabel: string;
    copiedLabel: string;
    expandQrLabel: string;
    closeQrLabel: string;
    modalTitle: string;
    modalSubtitle: string;
    packagingOriginNote: string;
  };
  footerShortcutLabel: string;
}

export const APPLICATION_TUTORIALS_TRANSLATIONS: Record<
  LanguageCode,
  ApplicationTutorialsContent
> = {
  pt: {
    indexLabel: '08. Apoio Pós-Prescrição · Vídeos Tutoriais de Aplicação',
    title: 'Guias visuais passo a passo para aplicação segura e descarte correto',
    lead: 'Roteiros educativos interativos desenvolvidos para pacientes já em acompanhamento médico, abordando o manuseio adequado da caneta injetora, o rodízio subcutâneo e o descarte responsável de perfurocortantes.',
    postPrescriptionBannerTitle:
      'Material exclusivo de apoio pós-prescrição médica',
    postPrescriptionBannerBody:
      'Este guia educativo tem finalidade informativa e não substitui o treinamento prático com o médico ou farmacêutico nem a leitura integral das instruções de uso da bula do medicamento prescrito. Os elementos visuais da marca TZ15® representam estudo conceitual privado.',
    qrArrivalNotice:
      'Acesso direto pós-prescrição via QR Code da embalagem ativado.',
    playerLabels: {
      play: 'Iniciar guia animado',
      pause: 'Pausar guia',
      prevStep: 'Etapa anterior',
      nextStep: 'Próxima etapa',
      restart: 'Reiniciar módulo',
      stepOfLabel: 'Etapa',
      clinicalTipLabel: 'Ponto de atenção clínica',
      interactiveGuideTag: 'Guia audiovisual interativo · Pós-prescrição',
      timelineAriaLabel: 'Linha do tempo das etapas do tutorial',
      modulesTablistLabel: 'Módulos de vídeos tutoriais de aplicação',
    },
    modules: [
      {
        id: 'injector-pen',
        code: 'Módulo 01',
        tabLabel: 'Caneta Injetora',
        title: 'Uso correto da caneta injetora subcutânea',
        subtitle:
          'Sequência essencial da preparação à retirada segura do dispositivo, conforme orientação profissional e bula oficial.',
        durationLabel: '03:40',
        totalSeconds: 220,
        imageKey: 'tutorialInjectorPen',
        imageAlt:
          'Caneta injetora subcutânea conceitual em acabamento marfim e dourado acetinado sobre pedra escura ao lado de gaze estéril.',
        keyTakeaway:
          'Nunca reutilize agulhas ou dispositivos de uso único e nunca compartilhe a caneta com outra pessoa.',
        steps: [
          {
            id: 'check-inspect',
            stepNumber: '01',
            timestamp: '00:00',
            title: 'Conferência da prescrição e inspeção visual',
            caption:
              'Verifique o nome do medicamento, a dose prescrita, o prazo de validade e observe pela janela de inspeção se a solução está límpida, incolor a levemente amarelada e sem partículas.',
            clinicalTip:
              'Não utilize o dispositivo caso tenha sido congelado, apresente turvação, partículas visíveis ou danos estruturais.',
            durationSec: 45,
          },
          {
            id: 'hand-skin-hygiene',
            stepNumber: '02',
            timestamp: '00:45',
            title: 'Higienização das mãos e preparo da pele',
            caption:
              'Lave bem as mãos com água e sabonete. Escolha um local íntegro e higienize a pele com algodão ou gaze com álcool 70%, aguardando a secagem completa antes da aplicação.',
            clinicalTip:
              'Evite áreas com hematomas, cicatrizes, vermelhidão, endurecimento ou sensibilidade local.',
            durationSec: 40,
          },
          {
            id: 'positioning',
            stepNumber: '03',
            timestamp: '01:25',
            title: 'Retirada da tampa e posicionamento firme',
            caption:
              'Remova a tampa protetora somente no momento do uso, conforme a bula do dispositivo prescrito. Posicione a base da caneta apoiada de forma plana e estável contra a pele em ângulo de 90°.',
            clinicalTip:
              'Mantenha o visor voltado para você para acompanhar a conclusão da aplicação sem inclinar a caneta.',
            durationSec: 45,
          },
          {
            id: 'activation-hold',
            stepNumber: '04',
            timestamp: '02:10',
            title: 'Acionamento e contagem de segurança',
            caption:
              'Destrave e pressione o botão conforme o modelo prescrito. Mantenha a caneta firme contra a pele durante todo o tempo indicado em bula (em geral até ouvir o segundo clique ou confirmar o êmbolo completo).',
            clinicalTip:
              'Retirar o dispositivo antes do término da contagem pode comprometer a entrega completa da dose.',
            durationSec: 50,
          },
          {
            id: 'gentle-withdrawal',
            stepNumber: '05',
            timestamp: '03:00',
            title: 'Retirada suave sem massagear o local',
            caption:
              'Afaste a caneta da pele em movimento reto. Caso surja uma pequena gota de sangue, pressione levemente com gaze limpa ou algodão seco sem esfregar nem massagear a região.',
            clinicalTip:
              'Encaminhe imediatamente o perfurocortante ou caneta descartável ao coletor rígido apropriado.',
            durationSec: 40,
          },
        ],
      },
      {
        id: 'site-rotation',
        code: 'Módulo 02',
        tabLabel: 'Locais e Rodízio',
        title: 'Locais recomendados e rodízio subcutâneo semanal',
        subtitle:
          'Alternar sistematicamente o ponto de aplicação ajuda a proteger o tecido subcutâneo e favorece a absorção regular.',
        durationLabel: '02:55',
        totalSeconds: 175,
        imageKey: 'tutorialRotationZones',
        imageAlt:
          'Escultura anatômica translúcida 3D destacando em contorno dourado as áreas subcutâneas de aplicação no abdômen, coxa anterior e parte posterior do braço.',
        keyTakeaway:
          'Alterne o ponto exato a cada semana — mesmo quando escolher a mesma região anatômica.',
        steps: [
          {
            id: 'abdomen-zone',
            stepNumber: '01',
            timestamp: '00:00',
            title: 'Região abdominal (autoaplicação)',
            caption:
              'A parede abdominal oferece tecido subcutâneo acessível e de fácil visualização. Mantenha sempre uma distância mínima de 5 cm (aproximadamente três dedos) ao redor do umbigo.',
            clinicalTip:
              'Divida mentalmente o abdômen em quatro quadrantes para alternar o lado esquerdo e direito a cada semana.',
            durationSec: 45,
          },
          {
            id: 'thigh-zone',
            stepNumber: '02',
            timestamp: '00:45',
            title: 'Parte anterior e lateral da coxa',
            caption:
              'A região frontal e ligeiramente externa do terço médio da coxa é uma alternativa confortável para autoaplicação, realizada de preferência sentado com a musculatura relaxada.',
            clinicalTip:
              'Evite a parte interna da coxa e áreas muito próximas ao joelho ou à virilha.',
            durationSec: 45,
          },
          {
            id: 'arm-zone',
            stepNumber: '03',
            timestamp: '01:30',
            title: 'Parte posterior do braço (com auxílio)',
            caption:
              'A porção posterior externa do terço médio do braço pode ser utilizada quando outra pessoa treinada realiza a aplicação, garantindo posicionamento estável e perpendicular.',
            clinicalTip:
              'Se aplicar sozinho, dê preferência ao abdômen ou à coxa para manter controle firme da caneta.',
            durationSec: 45,
          },
          {
            id: 'weekly-rotation-rule',
            stepNumber: '04',
            timestamp: '02:15',
            title: 'Disciplina do rodízio semanal',
            caption:
              'Nunca repita o mesmo ponto exato em aplicações consecutivas. Anotar a data e o quadrante utilizado ajuda a prevenir nódulos subcutâneos, irritação local e lipodistrofia.',
            clinicalTip:
              'Se houver dor persistente, vermelhidão extensa ou endurecimento no local, comunique seu médico.',
            durationSec: 40,
          },
        ],
      },
      {
        id: 'sharps-disposal',
        code: 'Módulo 03',
        tabLabel: 'Descarte Seguro',
        title: 'Descarte responsável de perfurocortantes e canetas usadas',
        subtitle:
          'Boas práticas de biossegurança doméstica para proteger familiares, animais e profissionais de coleta.',
        durationLabel: '02:15',
        totalSeconds: 135,
        imageKey: 'tutorialSharpsDisposal',
        imageAlt:
          'Coletor rígido perfurocortante em acabamento âmbar-dourado e grafite sobre bancada clínica iluminada por luz natural.',
        keyTakeaway:
          'Perfurocortantes nunca devem ser jogados no lixo doméstico comum nem na coleta reciclável.',
        steps: [
          {
            id: 'rigid-container',
            stepNumber: '01',
            timestamp: '00:00',
            title: 'Uso imediato de coletor rígido resistente à perfuração',
            caption:
              'Logo após a aplicação, deposite a agulha ou caneta descartável em um recipiente rígido específico para perfurocortantes, com paredes espessas, boca segura e tampa vedante.',
            clinicalTip:
              'Mantenha o coletor sempre fora do alcance de crianças e animais domésticos e nunca reencape agulhas usadas manualmente.',
            durationSec: 35,
          },
          {
            id: 'never-household-trash',
            stepNumber: '02',
            timestamp: '00:35',
            title: 'Proibição de descarte em lixo comum ou reciclável',
            caption:
              'Nunca descarte canetas com agulha integrada, agulhas soltas ou frascos perfurocortantes em sacos de lixo doméstico, vasos sanitários ou lixeiras de reciclagem.',
            clinicalTip:
              'O descarte inadequado representa risco biológico e de acidentes ocupacionais para coletores e familiares.',
            durationSec: 35,
          },
          {
            id: 'fill-limit',
            stepNumber: '03',
            timestamp: '01:10',
            title: 'Respeito ao limite de dois terços (2/3)',
            caption:
              'Nunca preencha o recipiente até a borda nem comprima o conteúdo. Ao atingir cerca de dois terços (2/3) da capacidade ou a linha tracejada indicada, lacre definitivamente a tampa.',
            clinicalTip:
              'Evite tentar reabrir um coletor já travado; mantenha um recipiente reserva antes de atingir o limite.',
            durationSec: 30,
          },
          {
            id: 'return-point',
            stepNumber: '04',
            timestamp: '01:40',
            title: 'Entrega em ponto autorizado de coleta',
            caption:
              'Encaminhe o coletor lacrado a uma farmácia credenciada, Unidade Básica de Saúde (UBS) ou programa local de logística reversa de resíduos de saúde conforme as normas da Anvisa e do município.',
            clinicalTip:
              'Embalagens secundárias de papel cartão sem contato com sangue ou medicamento podem seguir a reciclagem convencional.',
            durationSec: 35,
          },
        ],
      },
    ],
    rotationPlanner: {
      kicker: 'Mapa Subcutâneo Interativo · Rodízio',
      title: 'Planejador educativo de rodízio de locais',
      lead: 'Explore as três regiões anatômicas validadas e simule a alternância semanal para evitar repetições no mesmo ponto.',
      simulateWeekLabel: 'Simular próxima semana',
      recommendedNextLabel: 'Área ativa na simulação',
      weekPrefix: 'Semana',
      zones: [
        {
          id: 'abdomen',
          code: 'Zona A',
          title: 'Abdômen',
          distanceRule: 'Manter ≥ 5 cm de distância do umbigo',
          guidance:
            'Alternar entre quadrantes esquerdo e direito, abaixo ou ao lado da linha umbilical, em pele íntegra.',
          assistanceNote: 'Adequada para autoaplicação',
          hotspot: { top: '53%', left: '47%' },
        },
        {
          id: 'thigh',
          code: 'Zona B',
          title: 'Coxa anterior / lateral',
          distanceRule: 'Terço médio frontal externo da coxa',
          guidance:
            'Aplicar sentado com o músculo relaxado, alternando coxa direita e esquerda a cada ciclo.',
          assistanceNote: 'Adequada para autoaplicação',
          hotspot: { top: '76%', left: '55%' },
        },
        {
          id: 'upper-arm',
          code: 'Zona C',
          title: 'Parte posterior do braço',
          distanceRule: 'Terço médio posterior do braço',
          guidance:
            'Utilizar a face posterior externa entre o ombro e o cotovelo, garantindo estabilidade da caneta.',
          assistanceNote: 'Recomendada com auxílio de outra pessoa',
          hotspot: { top: '26%', left: '61%' },
        },
      ],
    },
    sharpsSummary: {
      kicker: 'Biossegurança Domiciliar',
      title: 'Checklist rápido de descarte seguro',
      rules: [
        {
          id: 'puncture-proof',
          code: '01',
          title: 'Recipiente rígido homologado',
          detail:
            'Utilize coletor resistente à perfuração e com trava definitiva; nunca use garrafas frágeis.',
        },
        {
          id: 'two-thirds',
          code: '02',
          title: 'Limite máximo de 2/3',
          detail:
            'Lacre o recipiente ao atingir a marca de segurança sem forçar nem reencapar agulhas.',
        },
        {
          id: 'official-dropoff',
          code: '03',
          title: 'Entrega em farmácia ou UBS',
          detail:
            'Entregue o coletor fechado em ponto oficial de coleta de resíduos de saúde; nunca no lixo comum.',
        },
      ],
    },
    qrCard: {
      kicker: 'Acesso via Embalagem · Conceito TZ15®',
      title: 'QR Code Pós-Prescrição',
      description:
        'Projetado para constar na face lateral do cartucho, conectando o paciente diretamente a estes tutoriais educativos no celular após a orientação médica.',
      scanCaption: 'Aponte a câmera para abrir diretamente os tutoriais',
      copyLinkLabel: 'Copiar link direto',
      copiedLabel: 'Link copiado',
      expandQrLabel: 'Ampliar QR Code',
      closeQrLabel: 'Fechar visualização do QR Code',
      modalTitle: 'Cartão de Acesso QR · Pós-Prescrição',
      modalSubtitle:
        'Escaneie com a câmera do smartphone para abrir diretamente os guias passo a passo de aplicação, rodízio subcutâneo e descarte seguro.',
      packagingOriginNote:
        'Conceito editorial de embalagem conectada · Uso educativo pós-prescrição',
    },
    footerShortcutLabel: 'Vídeos tutoriais pós-prescrição (QR)',
  },
  es: {
    indexLabel: '08. Apoyo Post-Prescripción · Videos Tutoriales de Aplicación',
    title: 'Guías visuales paso a paso para una aplicación segura y eliminación correcta',
    lead: 'Recorridos educativos interactivos diseñados para pacientes bajo seguimiento médico, centrados en el uso adecuado de la pluma inyectora, la rotación subcutánea y el desecho seguro de punzocortantes.',
    postPrescriptionBannerTitle:
      'Material exclusivo de apoyo tras prescripción médica',
    postPrescriptionBannerBody:
      'Esta guía educativa tiene fines informativos y no sustituye la demostración práctica de su médico o farmacéutico ni la lectura completa de las instrucciones oficiales del medicamento prescrito. Los elementos gráficos TZ15® corresponden a un estudio conceptual privado.',
    qrArrivalNotice:
      'Acceso directo post-prescripción mediante QR del envase activado.',
    playerLabels: {
      play: 'Iniciar guía animada',
      pause: 'Pausar guía',
      prevStep: 'Paso anterior',
      nextStep: 'Siguiente paso',
      restart: 'Reiniciar módulo',
      stepOfLabel: 'Paso',
      clinicalTipLabel: 'Punto de atención clínica',
      interactiveGuideTag: 'Guía audiovisual interactiva · Post-prescripción',
      timelineAriaLabel: 'Línea de tiempo de pasos del tutorial',
      modulesTablistLabel: 'Módulos de videos tutoriales de aplicación',
    },
    modules: [
      {
        id: 'injector-pen',
        code: 'Módulo 01',
        tabLabel: 'Pluma Inyectora',
        title: 'Uso correcto de la pluma inyectora subcutánea',
        subtitle:
          'Secuencia esencial desde la preparación hasta el retiro seguro del dispositivo, siguiendo la indicación médica y la ficha técnica.',
        durationLabel: '03:40',
        totalSeconds: 220,
        imageKey: 'tutorialInjectorPen',
        imageAlt:
          'Pluma inyectora subcutánea conceptual en acabado marfil y oro cepillado sobre piedra oscura junto a gasa estéril.',
        keyTakeaway:
          'Nunca reutilice agujas ni dispositivos de un solo uso y jamás comparta la pluma con otra persona.',
        steps: [
          {
            id: 'check-inspect',
            stepNumber: '01',
            timestamp: '00:00',
            title: 'Verificación de la prescripción e inspección visual',
            caption:
              'Compruebe el nombre del medicamento, la dosis indicada y la fecha de caducidad; observe a través de la ventana que la solución sea transparente, de incolora a ligeramente amarillenta y sin partículas.',
            clinicalTip:
              'No utilice el dispositivo si se congeló, presenta turbidez, partículas visibles o daños externos.',
            durationSec: 45,
          },
          {
            id: 'hand-skin-hygiene',
            stepNumber: '02',
            timestamp: '00:45',
            title: 'Higiene de manos y preparación de la piel',
            caption:
              'Lave bien sus manos con agua y jabón. Seleccione piel sana, limpie la zona con alcohol al 70% y espere a que se seque por completo antes de aplicar.',
            clinicalTip:
              'Evite zonas con hematomas, cicatrices, enrojecimiento, endurecimiento o dolor local.',
            durationSec: 40,
          },
          {
            id: 'positioning',
            stepNumber: '03',
            timestamp: '01:25',
            title: 'Retiro del capuchón y posicionamiento estable',
            caption:
              'Retire la tapa protectora únicamente en el momento del uso según las instrucciones del dispositivo prescrito. Apoye la base firmemente y de forma plana sobre la piel en ángulo de 90°.',
            clinicalTip:
              'Mantenga visible la ventana del dispositivo para comprobar el final de la administración sin inclinarlo.',
            durationSec: 45,
          },
          {
            id: 'activation-hold',
            stepNumber: '04',
            timestamp: '02:10',
            title: 'Activación y conteo de seguridad',
            caption:
              'Desbloquee y accione el botón conforme al modelo prescrito. Mantenga la pluma inmóvil contra la piel durante todo el tiempo indicado en el prospecto hasta confirmar la entrega completa.',
            clinicalTip:
              'Retirar la pluma antes de completar el conteo puede impedir la administración íntegra de la dosis.',
            durationSec: 50,
          },
          {
            id: 'gentle-withdrawal',
            stepNumber: '05',
            timestamp: '03:00',
            title: 'Retiro suave sin frotar la zona',
            caption:
              'Retire el dispositivo en línea recta. Si aparece una pequeña gota de sangre, presione suavemente con gasa limpia o algodón seco sin masajear el área.',
            clinicalTip:
              'Deposite de inmediato la aguja o pluma desechable en un contenedor rígido para punzocortantes.',
            durationSec: 40,
          },
        ],
      },
      {
        id: 'site-rotation',
        code: 'Módulo 02',
        tabLabel: 'Zonas y Rotación',
        title: 'Zonas recomendadas y rotación subcutánea semanal',
        subtitle:
          'Alternar el punto exacto en cada administración ayuda a cuidar el tejido subcutáneo y favorecer una absorción uniforme.',
        durationLabel: '02:55',
        totalSeconds: 175,
        imageKey: 'tutorialRotationZones',
        imageAlt:
          'Escultura anatómica translúcida 3D con contornos dorados señalando zonas subcutáneas en abdomen, muslo anterior y parte posterior del brazo.',
        keyTakeaway:
          'Cambie el punto exacto cada semana, incluso cuando elija la misma región anatómica.',
        steps: [
          {
            id: 'abdomen-zone',
            stepNumber: '01',
            timestamp: '00:00',
            title: 'Zona abdominal (autoadministración)',
            caption:
              'El abdomen ofrece un acceso cómodo y visible al tejido subcutáneo. Respete siempre una distancia mínima de 5 cm alrededor del ombligo.',
            clinicalTip:
              'Divida mentalmente el abdomen en cuatro cuadrantes para alternar ambos lados cada semana.',
            durationSec: 45,
          },
          {
            id: 'thigh-zone',
            stepNumber: '02',
            timestamp: '00:45',
            title: 'Parte anterior y lateral del muslo',
            caption:
              'El tercio medio frontal externo del muslo constituye una opción práctica para la autoadministración, preferiblemente sentado y con el músculo relajado.',
            clinicalTip:
              'Evite la cara interna del muslo y las zonas cercanas a la rodilla o la ingle.',
            durationSec: 45,
          },
          {
            id: 'arm-zone',
            stepNumber: '03',
            timestamp: '01:30',
            title: 'Parte posterior del brazo (con asistencia)',
            caption:
              'La región posterior externa del brazo puede utilizarse cuando otra persona capacitada realiza la administración manteniendo una sujeción estable.',
            clinicalTip:
              'Para autoadministrarse sin ayuda, priorice el abdomen o el muslo para mayor control.',
            durationSec: 45,
          },
          {
            id: 'weekly-rotation-rule',
            stepNumber: '04',
            timestamp: '02:15',
            title: 'Constancia en la rotación semanal',
            caption:
              'Nunca repita exactamente el mismo punto en aplicaciones seguidas. Registrar la fecha y el cuadrante ayuda a reducir irritación local o endurecimiento subcutáneo.',
            clinicalTip:
              'Consulte con su médico ante enrojecimiento persistente, dolor intenso o nódulos en el sitio de inyección.',
            durationSec: 40,
          },
        ],
      },
      {
        id: 'sharps-disposal',
        code: 'Módulo 03',
        tabLabel: 'Desecho Seguro',
        title: 'Eliminación segura de punzocortantes y plumas usadas',
        subtitle:
          'Buenas prácticas de bioseguridad en el hogar para proteger a su entorno y al personal de recolección.',
        durationLabel: '02:15',
        totalSeconds: 135,
        imageKey: 'tutorialSharpsDisposal',
        imageAlt:
          'Contenedor rígido resistente a perforaciones para objetos punzocortantes en acabado ámbar dorado y grafito sobre encimera clínica.',
        keyTakeaway:
          'Los punzocortantes jamás deben desecharse en la basura doméstica ni en contenedores de reciclaje.',
        steps: [
          {
            id: 'rigid-container',
            stepNumber: '01',
            timestamp: '00:00',
            title: 'Uso inmediato de contenedor rígido resistente a punciones',
            caption:
              'Tras finalizar la aplicación, deposite de inmediato la aguja o pluma desechable en un contenedor rígido homologado con tapa de cierre seguro.',
            clinicalTip:
              'Mantenga el contenedor fuera del alcance de niños y mascotas y nunca reencapuche agujas usadas.',
            durationSec: 35,
          },
          {
            id: 'never-household-trash',
            stepNumber: '02',
            timestamp: '00:35',
            title: 'Prohibición de desecho en basura doméstica o reciclable',
            caption:
              'Nunca arroje plumas con aguja integrada, agujas sueltas ni dispositivos usados a la basura común, al inodoro ni a contenedores de reciclaje.',
            clinicalTip:
              'El desecho inadecuado genera riesgos de pinchazos accidentales para convivientes y personal sanitario o de limpieza.',
            durationSec: 35,
          },
          {
            id: 'fill-limit',
            stepNumber: '03',
            timestamp: '01:10',
            title: 'Límite seguro de dos tercios (2/3)',
            caption:
              'No llene el contenedor hasta el borde ni presione su interior. Al alcanzar dos tercios (2/3) de su capacidad o la línea de llenado, ciérrelo de manera definitiva.',
            clinicalTip:
              'No intente reabrir un contenedor ya bloqueado; disponga de un reemplazo con anticipación.',
            durationSec: 30,
          },
          {
            id: 'return-point',
            stepNumber: '04',
            timestamp: '01:40',
            title: 'Entrega en farmacia o punto sanitario autorizado',
            caption:
              'Entregue el contenedor cerrado en una farmacia autorizada, centro de salud o punto oficial de gestión de residuos sanitarios conforme a la normativa local.',
            clinicalTip:
              'El cartón exterior limpio y sin contacto con residuos biológicos puede reciclarse por separado.',
            durationSec: 35,
          },
        ],
      },
    ],
    rotationPlanner: {
      kicker: 'Mapa Subcutáneo Interactivo · Rotación',
      title: 'Planificador educativo de rotación de zonas',
      lead: 'Explore las tres regiones subcutáneas habituales y simule la alternancia semanal para evitar repetir el mismo punto.',
      simulateWeekLabel: 'Simular siguiente semana',
      recommendedNextLabel: 'Zona activa en la simulación',
      weekPrefix: 'Semana',
      zones: [
        {
          id: 'abdomen',
          code: 'Zona A',
          title: 'Abdomen',
          distanceRule: 'Mantener ≥ 5 cm de distancia del ombligo',
          guidance:
            'Alternar entre cuadrantes izquierdo y derecho sobre piel íntegra, evitando la zona umbilical.',
          assistanceNote: 'Apta para autoadministración',
          hotspot: { top: '53%', left: '47%' },
        },
        {
          id: 'thigh',
          code: 'Zona B',
          title: 'Muslo anterior / lateral',
          distanceRule: 'Tercio medio frontal externo del muslo',
          guidance:
            'Administrar sentado con el músculo relajado, alternando muslo derecho e izquierdo en cada ciclo.',
          assistanceNote: 'Apta para autoadministración',
          hotspot: { top: '76%', left: '55%' },
        },
        {
          id: 'upper-arm',
          code: 'Zona C',
          title: 'Parte posterior del brazo',
          distanceRule: 'Tercio medio posterior del brazo',
          guidance:
            'Usar la cara posterior externa entre hombro y codo manteniendo la pluma firme y estable.',
          assistanceNote: 'Recomendada con asistencia de otra persona',
          hotspot: { top: '26%', left: '61%' },
        },
      ],
    },
    sharpsSummary: {
      kicker: 'Bioseguridad Domiciliaria',
      title: 'Lista rápida de eliminación segura',
      rules: [
        {
          id: 'puncture-proof',
          code: '01',
          title: 'Contenedor rígido homologado',
          detail:
            'Use un recipiente resistente a perforaciones con cierre definitivo; nunca envases frágiles.',
        },
        {
          id: 'two-thirds',
          code: '02',
          title: 'Límite máximo de 2/3',
          detail:
            'Cierre el recipiente al llegar a la marca de seguridad sin presionar ni reencapuchar agujas.',
        },
        {
          id: 'official-dropoff',
          code: '03',
          title: 'Entrega en farmacia o centro de salud',
          detail:
            'Lleve el contenedor sellado a un punto autorizado de residuos sanitarios; nunca a la basura común.',
        },
      ],
    },
    qrCard: {
      kicker: 'Acceso desde el Envase · Concepto TZ15®',
      title: 'Código QR Post-Prescripción',
      description:
        'Concebido para integrarse en el lateral del estuche, llevando al paciente directamente a estos tutoriales educativos en su móvil tras la consulta médica.',
      scanCaption: 'Apunte la cámara para abrir directamente los tutoriales',
      copyLinkLabel: 'Copiar enlace directo',
      copiedLabel: 'Enlace copiado',
      expandQrLabel: 'Ampliar código QR',
      closeQrLabel: 'Cerrar vista del código QR',
      modalTitle: 'Tarjeta de Acceso QR · Post-Prescripción',
      modalSubtitle:
        'Escanee con la cámara de su teléfono para abrir directamente las guías paso a paso de aplicación, rotación subcutánea y eliminación segura.',
      packagingOriginNote:
        'Concepto editorial de envase conectado · Uso educativo post-prescripción',
    },
    footerShortcutLabel: 'Videos tutoriales post-prescripción (QR)',
  },
  de: {
    indexLabel: '08. Begleitung nach Verordnung · Anwendungs-Videotutorials',
    title: 'Schritt-für-Schritt-Leitfäden für sichere Anwendung und Entsorgung',
    lead: 'Interaktive visuelle Schulungsmodule für Patientinnen und Patienten in ärztlicher Betreuung — zur sachgerechten Handhabung des Injektionspens, zur Rotation der Injektionsstellen und zur sicheren Entsorgung von spitzen Gegenständen.',
    postPrescriptionBannerTitle:
      'Informationsangebot ausschließlich begleitend nach ärztlicher Verordnung',
    postPrescriptionBannerBody:
      'Dieser Leitfaden dient der ergänzenden Orientierung und ersetzt weder die persönliche Einweisung durch Ärztin, Arzt oder Apotheke noch die offizielle Gebrauchsinformation des verordneten Arzneimittels. Visuelle Elemente der Marke TZ15® sind konzeptioneller Natur.',
    qrArrivalNotice:
      'Direktzugang nach Verordnung über Verpackungs-QR-Code aktiviert.',
    playerLabels: {
      play: 'Animierten Leitfaden starten',
      pause: 'Leitfaden pausieren',
      prevStep: 'Vorheriger Schritt',
      nextStep: 'Nächster Schritt',
      restart: 'Modul neu starten',
      stepOfLabel: 'Schritt',
      clinicalTipLabel: 'Klinischer Hinweis',
      interactiveGuideTag: 'Interaktiver Videoleitfaden · Nach Verordnung',
      timelineAriaLabel: 'Zeitleiste der Tutorial-Schritte',
      modulesTablistLabel: 'Module der Anwendungs-Videotutorials',
    },
    modules: [
      {
        id: 'injector-pen',
        code: 'Modul 01',
        tabLabel: 'Injektionspen',
        title: 'Sachgerechte Anwendung des subkutanen Injektionspens',
        subtitle:
          'Strukturierter Ablauf von der Vorbereitung bis zum sicheren Absetzen — stets gemäß ärztlicher Einweisung und Packungsbeilage.',
        durationLabel: '03:40',
        totalSeconds: 220,
        imageKey: 'tutorialInjectorPen',
        imageAlt:
          'Konzeptioneller subkutaner Injektionspen in Elfenbein und gebürstetem Gold auf dunklem Stein neben steriler Kompresse.',
        keyTakeaway:
          'Nadeln oder Einwegpens niemals wiederverwenden und den Pen niemals mit anderen Personen teilen.',
        steps: [
          {
            id: 'check-inspect',
            stepNumber: '01',
            timestamp: '00:00',
            title: 'Prüfung der Verordnung und Sichtkontrolle',
            caption:
              'Kontrollieren Sie Arzneimittelname, verordnete Dosis und Verfalldatum. Prüfen Sie im Sichtfenster, ob die Lösung klar, farblos bis leicht gelblich und frei von Partikeln ist.',
            clinicalTip:
              'Verwenden Sie das Gerät nicht, falls es eingefroren war, trüb wirkt, Partikel enthält oder beschädigt ist.',
            durationSec: 45,
          },
          {
            id: 'hand-skin-hygiene',
            stepNumber: '02',
            timestamp: '00:45',
            title: 'Händehygiene und Vorbereitung der Haut',
            caption:
              'Waschen Sie Ihre Hände gründlich mit Wasser und Seife. Wählen Sie eine intakte Hautstelle, reinigen Sie sie mit 70%igem Alkohol und lassen Sie die Haut vollständig trocknen.',
            clinicalTip:
              'Vermeiden Sie Hautstellen mit Blutergüssen, Narben, Rötungen, Verhärtungen oder Druckempfindlichkeit.',
            durationSec: 40,
          },
          {
            id: 'positioning',
            stepNumber: '03',
            timestamp: '01:25',
            title: 'Schutzkappe entfernen und ruhig ansetzen',
            caption:
              'Entfernen Sie die Schutzkappe erst unmittelbar vor der Anwendung gemäß Gebrauchsinformation. Setzen Sie die Basis des Pens flach und stabil im 90°-Winkel auf die Haut auf.',
            clinicalTip:
              'Halten Sie das Sichtfenster gut sichtbar, um den Abschluss der Injektion ohne Verkanten zu verfolgen.',
            durationSec: 45,
          },
          {
            id: 'activation-hold',
            stepNumber: '04',
            timestamp: '02:10',
            title: 'Auslösen und Sicherheitszählung einhalten',
            caption:
              'Entriegeln und drücken Sie den Auslöseknopf entsprechend dem verordneten Modell. Halten Sie den Pen ruhig auf der Haut, bis die in der Packungsbeilage genannte Haltezeit vollständig abgeschlossen ist.',
            clinicalTip:
              'Ein zu frühes Absetzen kann dazu führen, dass nicht die vollständige Dosis abgegeben wird.',
            durationSec: 50,
          },
          {
            id: 'gentle-withdrawal',
            stepNumber: '05',
            timestamp: '03:00',
            title: 'Gerades Absetzen ohne Reiben',
            caption:
              'Ziehen Sie den Pen gerade von der Haut weg. Sollte ein kleiner Blutstropfen auftreten, drücken Sie leicht mit einer sauberen Kompresse auf die Stelle, ohne zu massieren.',
            clinicalTip:
              'Entsorgen Sie gebrauchte Nadeln oder Einwegpens umgehend in einem durchstichsicheren Abwurfbehälter.',
            durationSec: 40,
          },
        ],
      },
      {
        id: 'site-rotation',
        code: 'Modul 02',
        tabLabel: 'Stellen & Rotation',
        title: 'Empfohlene Injektionsstellen und wöchentliche Rotation',
        subtitle:
          'Der regelmäßige Wechsel der exakten Einstichstelle schont das Unterhautfettgewebe und unterstützt eine gleichmäßige Aufnahme.',
        durationLabel: '02:55',
        totalSeconds: 175,
        imageKey: 'tutorialRotationZones',
        imageAlt:
          'Transluzente 3D-Anatomieskulptur mit feinen goldenen Konturen für subkutane Injektionszonen an Bauch, Oberschenkel und Oberarmrückseite.',
        keyTakeaway:
          'Wechseln Sie jede Woche die genaue Einstichstelle — auch innerhalb derselben Körperregion.',
        steps: [
          {
            id: 'abdomen-zone',
            stepNumber: '01',
            timestamp: '00:00',
            title: 'Bauchregion (Selbstanwendung)',
            caption:
              'Die Bauchdecke bietet gut erreichbares Unterhautfettgewebe. Halten Sie stets einen Mindestabstand von 5 cm rund um den Bauchnabel ein.',
            clinicalTip:
              'Teilen Sie den Bauch gedanklich in vier Quadranten, um wöchentlich zwischen linker und rechter Seite zu wechseln.',
            durationSec: 45,
          },
          {
            id: 'thigh-zone',
            stepNumber: '02',
            timestamp: '00:45',
            title: 'Vorder- und Außenseite des Oberschenkels',
            caption:
              'Das mittlere äußere Drittel der Oberschenkelvorderseite eignet sich gut für die Selbstanwendung — idealerweise im Sitzen bei entspannter Muskulatur.',
            clinicalTip:
              'Meiden Sie die Innenseite des Oberschenkels sowie Bereiche nahe Knie oder Leiste.',
            durationSec: 45,
          },
          {
            id: 'arm-zone',
            stepNumber: '03',
            timestamp: '01:30',
            title: 'Rückseite des Oberarms (mit Unterstützung)',
            caption:
              'Die äußere Rückseite des mittleren Oberarms kann genutzt werden, wenn eine geschulte zweite Person die Injektion ruhig und stabil durchführt.',
            clinicalTip:
              'Bei eigenständiger Anwendung ohne Hilfe sind Bauch oder Oberschenkel leichter kontrollierbar.',
            durationSec: 45,
          },
          {
            id: 'weekly-rotation-rule',
            stepNumber: '04',
            timestamp: '02:15',
            title: 'Konsequente wöchentliche Rotation',
            caption:
              'Vermeiden Sie aufeinanderfolgende Injektionen an exakt derselben Stelle. Das Notieren von Datum und Quadrant beugt lokalen Reizungen oder Gewebeverhärtungen vor.',
            clinicalTip:
              'Informieren Sie Ihre Ärztin oder Ihren Arzt bei anhaltender Rötung, Schmerzen oder tastbaren Knötchen.',
            durationSec: 40,
          },
        ],
      },
      {
        id: 'sharps-disposal',
        code: 'Modul 03',
        tabLabel: 'Sichere Entsorgung',
        title: 'Sichere Entsorgung von Nadeln und gebrauchten Pens',
        subtitle:
          'Verantwortungsbewusste Sicherheitsregeln im Haushalt zum Schutz von Angehörigen und Entsorgungsfachkräften.',
        durationLabel: '02:15',
        totalSeconds: 135,
        imageKey: 'tutorialSharpsDisposal',
        imageAlt:
          'Durchstichsicherer klinischer Abwurfbehälter in gedämpftem Goldbraun und Anthrazit auf einer hellen Natursteinablage.',
        keyTakeaway:
          'Spitze und scharfe medizinische Gegenstände gehören niemals lose in den Hausmüll oder das Recycling.',
        steps: [
          {
            id: 'rigid-container',
            stepNumber: '01',
            timestamp: '00:00',
            title: 'Sofortige Nutzung eines durchstichsicheren Behälters',
            caption:
              'Geben Sie benutzte Nadeln oder Einwegpens unmittelbar nach der Anwendung in einen zugelassenen, festen und fest verschließbaren Abwurfbehälter.',
            clinicalTip:
              'Bewahren Sie den Behälter außerhalb der Reichweite von Kindern und Haustieren auf und setzen Sie Nadelschutzkappen nicht erneut auf.',
            durationSec: 35,
          },
          {
            id: 'never-household-trash',
            stepNumber: '02',
            timestamp: '00:35',
            title: 'Kein loses Entsorgen im Hausmüll oder Recycling',
            caption:
              'Werfen Sie gebrauchte Nadeln oder Pens mit integrierter Nadel niemals ungeschützt in Müllbeutel, die Toilette oder Wertstofftonnen.',
            clinicalTip:
              'Unsachgemäße Entsorgung birgt erhebliche Verletzungs- und Infektionsrisiken für Mitbewohner und Entsorgungspersonal.',
            durationSec: 35,
          },
          {
            id: 'fill-limit',
            stepNumber: '03',
            timestamp: '01:10',
            title: 'Maximale Füllgrenze von zwei Dritteln (2/3)',
            caption:
              'Überfüllen Sie den Behälter niemals und drücken Sie den Inhalt nicht nach. Verschließen Sie den Deckel endgültig, sobald etwa zwei Drittel (2/3) erreicht sind.',
            clinicalTip:
              'Öffnen Sie einen endgültig verriegelten Behälter nicht erneut und halten Sie rechtzeitig Ersatz bereit.',
            durationSec: 30,
          },
          {
            id: 'return-point',
            stepNumber: '04',
            timestamp: '01:40',
            title: 'Abgabe gemäß lokalen Entsorgungsrichtlinien',
            caption:
              'Erkundigen Sie sich in Ihrer Apotheke oder bei der kommunalen Abfallberatung nach der korrekten Abgabe verschlossener Kanülenabwurfbehälter.',
            clinicalTip:
              'Saubere äußere Faltschachteln ohne Kontakt zu Blut oder Arzneimittel können im Altpapier recycelt werden.',
            durationSec: 35,
          },
        ],
      },
    ],
    rotationPlanner: {
      kicker: 'Interaktive Subkutan-Karte · Rotation',
      title: 'Informativer Rotationsplaner für Injektionsstellen',
      lead: 'Erkunden Sie die drei gängigen Körperregionen und simulieren Sie den wöchentlichen Wechsel der Injektionsstelle.',
      simulateWeekLabel: 'Nächste Woche simulieren',
      recommendedNextLabel: 'Aktive Zone in der Simulation',
      weekPrefix: 'Woche',
      zones: [
        {
          id: 'abdomen',
          code: 'Zone A',
          title: 'Bauchregion',
          distanceRule: 'Mindestens 5 cm Abstand zum Bauchnabel',
          guidance:
            'Wöchentlich zwischen linkem und rechtem Quadranten auf intakter Haut wechseln.',
          assistanceNote: 'Für die Selbstanwendung geeignet',
          hotspot: { top: '53%', left: '47%' },
        },
        {
          id: 'thigh',
          code: 'Zone B',
          title: 'Oberschenkel (vorn / außen)',
          distanceRule: 'Mittleres äußeres Drittel der Vorderseite',
          guidance:
            'Sitzend bei entspannter Muskulatur anwenden und zwischen rechtem und linkem Oberschenkel wechseln.',
          assistanceNote: 'Für die Selbstanwendung geeignet',
          hotspot: { top: '76%', left: '55%' },
        },
        {
          id: 'upper-arm',
          code: 'Zone C',
          title: 'Oberarmrückseite',
          distanceRule: 'Mittleres hinteres Drittel des Oberarms',
          guidance:
            'Äußere Rückseite zwischen Schulter und Ellenbogen für eine ruhige, senkrechte Führung nutzen.',
          assistanceNote: 'Empfohlen mit Unterstützung einer zweiten Person',
          hotspot: { top: '26%', left: '61%' },
        },
      ],
    },
    sharpsSummary: {
      kicker: 'Sicherheit im Haushalt',
      title: 'Kurz-Checkliste für sichere Entsorgung',
      rules: [
        {
          id: 'puncture-proof',
          code: '01',
          title: 'Durchstichsicherer Behälter',
          detail:
            'Festen, fest verschließbaren Kanülenabwurfbehälter verwenden — niemals dünnwandige Gefäße.',
        },
        {
          id: 'two-thirds',
          code: '02',
          title: 'Füllgrenze 2/3 beachten',
          detail:
            'Behälter bei Erreichen der Sicherheitsmarke endgültig verriegeln, ohne Nadeln zurückzustecken.',
        },
        {
          id: 'official-dropoff',
          code: '03',
          title: 'Abgabe über Apotheke / Sammelstelle',
          detail:
            'Verschlossenen Behälter gemäß Apotheken- oder Kommunalvorgaben entsorgen — niemals lose im Hausmüll.',
        },
      ],
    },
    qrCard: {
      kicker: 'Verpackungszugang · Konzept TZ15®',
      title: 'QR-Code nach Verordnung',
      description:
        'Konzipiert für die Seitenfläche der Faltschachtel, um Patientinnen und Patienten nach der ärztlichen Einweisung direkt zu diesen Anleitungen zu führen.',
      scanCaption: 'Mit der Kamera scannen, um die Tutorials direkt zu öffnen',
      copyLinkLabel: 'Direktlink kopieren',
      copiedLabel: 'Link kopiert',
      expandQrLabel: 'QR-Code vergrößern',
      closeQrLabel: 'QR-Code-Ansicht schließen',
      modalTitle: 'QR-Zugangskarte · Nach Verordnung',
      modalSubtitle:
        'Scannen Sie den Code mit Ihrem Smartphone, um direkt die Schritt-für-Schritt-Leitfäden für Anwendung, Rotation und sichere Entsorgung zu öffnen.',
      packagingOriginNote:
        'Redaktionelles Verpackungskonzept · Begleitende Information nach Verordnung',
    },
    footerShortcutLabel: 'Anwendungs-Videotutorials (QR)',
  },
};
