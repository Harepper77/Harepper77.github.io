// Case study pages — datos para case.html (plantilla del mockup de Figma "Use Cases").
//
// Estructura de cada caso:
//   year, cardKey        — año visible y clave de la tarjeta en index.html
//   hero                 — id de imagen para el bloque grande bajo el snapshot
//   images[id]           — { src, alt:{es,en} } o { placeholder:{es,en} }
//                          src con extensión ('images/cases/sief/hero.png') = un solo archivo;
//                          src sin extensión = par <src>-1x.jpg + <src>.jpg (retina).
//                          Tamaño ideal: 1402×686 (o 2804×1372 para retina).
//   layout               — orden de bloques:
//                            { row: [idA, idB], tone: 0|1|2 }  dos columnas (1 sola = ancho completo)
//                            { img: id }                       imagen 1402×686
//   es / en              — { kicker, title, subtitle, snapshot:[[label, text]×3], sections:{ id: {label, p:[...] | list:[[bold, rest]...] } } }
//   En los textos, **negritas** y [texto](url) se convierten a HTML.

const casePages = {

  // ─────────────────────────────────────────────────────────────── IMPI
  impi: {
    year: '2025 – 2026',
    hero: 'hero',
    images: {
      hero:      { src: 'images/cases/impi/hero', alt: { es: 'Búsqueda de información tecnológica del IMPI en una laptop', en: 'IMPI technology search screen on a laptop' } },
      storybook: { src: 'images/cases/impi/storybook', alt: { es: 'Storybook del design system con un componente documentado', en: 'Design system Storybook with a documented component' } },
      flujos:    { src: 'images/cases/impi/flujos-marca', alt: { es: 'El portal del IMPI y el flujo de Marca en Línea en dos laptops', en: 'The IMPI portal and the Marca en Línea flow on two laptops' } },
      marca:     { src: 'images/cases/impi/marca-en-linea', alt: { es: 'Página de inicio de Marca en Línea', en: 'Marca en Línea home page' } },
      signum:    { src: 'images/cases/impi/signum', alt: { es: 'Pantallas de búsqueda y de escritos construidas con el design system', en: 'Search and filing screens built with the design system' } },
    },
    layout: [
      { row: ['contexto', 'rol'], tone: 0 },
      { row: ['reto', 'discovery'], tone: 1 },
      { img: 'storybook' },
      { row: ['hallazgos', 'priorizacion'], tone: 0 },
      { img: 'flujos' },
      { row: ['alineacion', 'decisiones'], tone: 2 },
      { row: ['iteraciones', 'resultados'], tone: 0 },
      { img: 'signum' },
      { row: ['diferente'], tone: 2 },
    ],
    es: {
      kicker: 'Gobierno · Design System',
      title: 'IMPI — Design System para el Gobierno.',
      subtitle: 'Unificar sistemas dispersos con estándares de diseño',
      snapshot: [
        ['Duración', 'Septiembre de 2025 a agosto de 2026'],
        ['Métodos', 'Análisis de lineamientos, auditoría de componentes, Atomic Design, Figma, Storybook, agentes de IA para pasar de diseño a código.'],
        ['Impacto', 'Un design system en Web Components con Lit que funciona en los cuatro stacks. Al cerrar mi consultoría, dos de los cuatro equipos ya lo estaban integrando.'],
      ],
      sections: {
        contexto: { label: 'Contexto', p: [
          'El IMPI es la institución del gobierno mexicano que se encarga de patentes, marcas y propiedad intelectual. Daniel Valdez, con quien trabajé en el SIEF, hoy es el subdirector de sistemas, y me buscó para crear un design system.',
          'Como entidad federal, el IMPI está obligado a usar los lineamientos de diseño de Gob.mx. Además, como en toda institución de gobierno, la dirección cambia cada seis años, y cada administración empieza casi desde cero.',
        ] },
        rol: { label: 'Mi rol y el equipo', p: [
          'Propuse la estrategia, hice la investigación y la auditoría, diseñé el sistema en Figma y lo construí. Daniel me ayudaba a ajustar cada propuesta antes de presentarla. Los equipos de desarrollo eran tercerizados, y cada área tenía su propio responsable de sistemas.',
        ] },
        reto: { label: 'El reto', p: [
          'Había cuatro áreas, entre ellas marcas, patentes, avisos comerciales y denominaciones de origen, y cada una desarrollaba con un stack distinto: React, Angular, ASP.NET MVC Core y Blazor. Eran silos: cada área le pedía cambios a su propio responsable de sistemas y los equipos casi no compartían nada. El resultado era una desconexión entre estilos, secciones y subdominios que no compartían ningún componente, como el header, que existía en cuatro versiones.',
        ] },
        discovery: { label: 'Discovery e investigación', p: [
          'Empecé por revisar los lineamientos de Gob.mx y encontré que estaban basados en una versión descontinuada de Bootstrap de 2016, sin criterios de accesibilidad. El problema es que, como institución de gobierno, el IMPI está obligado a cumplir accesibilidad nivel AA. Lo que tenían no cubría lo que necesitaban, pero tampoco podían salirse de Gob.mx.',
          'Después audité todos los sistemas para ver qué componentes se usaban y en cuántas versiones existía cada uno, e hice una lista de componentes.',
        ] },
        hallazgos: { label: 'Hallazgos clave', list: [
          ['Los lineamientos obligatorios estaban desactualizados.', 'Gob.mx no cumplía con la accesibilidad que la ley le exige al IMPI.'],
          ['El problema era de arquitectura, no de estilo.', 'Cuatro stacks significaban que cualquier solución hecha para uno no servía para los otros tres.'],
          ['Los equipos no tenían tiempo para rehacer lo que ya tenían.', 'Cualquier propuesta que les exigiera reescribir sus componentes iba a encontrar resistencia.'],
        ] },
        priorizacion: { label: 'Priorización y alcance', p: [
          'El primer paso más realista era una capa de adecuación sobre Gob.mx: actualizar ese Bootstrap de 2016 y agregar accesibilidad, diseño responsivo e internacionalización, sin romper los lineamientos. Los equipos podían usarla solo importando una hoja de estilos nueva.',
          'Sobre esa base apliqué Atomic Design para separar cada componente en sus partes más básicas y centralicé todo en Figma, para que las decisiones de diseño vivieran en un solo lugar.',
        ] },
        alineacion: { label: 'Alineación con stakeholders', p: [
          'No había desarrolladores disponibles, así que además de diseñar el sistema me pidieron construirlo. Lo hice en HTML, CSS y JavaScript sin frameworks, como lo habíamos hecho en otros proyectos, y usé un agente de IA para pasar los componentes de Figma a código.',
          'Los desarrolladores lo rechazaron. Argumentaron que integrarlo les exigía una capa extra que les costaría un tiempo que no tenían.',
          'Daniel organizó una reunión con los directores de cada área. Un desarrollador propuso hacer cuatro versiones del design system, una por stack. Lo descartamos porque multiplicaba por cuatro el desarrollo y cada ajuste futuro. Yo había investigado qué opciones permitían que cuatro stacks distintos adoptaran los mismos componentes con la menor adecuación posible, y presenté las alternativas. La que propuse, Web Components con Lit, fue la que se aprobó.',
        ] },
        decisiones: { label: 'Decisiones de diseño', list: [
          ['Una capa sobre Gob.mx en lugar de reemplazarlo.', 'Reemplazarlo no estaba permitido. Una capa encima resolvía la accesibilidad sin romper la norma.'],
          ['Web Components con Lit en lugar de cuatro versiones.', 'Un solo código que funciona en React, Angular, ASP.NET MVC Core y Blazor. Además, el nuevo design system era escalable y fácil de mantener.'],
          ['Algo lo bastante simple para sobrevivir al siguiente cambio de administración.', 'En gobierno, lo que depende de una persona o de un contrato desaparece con ellos.'],
        ] },
        iteraciones: { label: 'Iteraciones', p: [
          'Cuando se aprobó Web Components con Lit, usé otra vez un agente de IA para convertir todo lo que ya tenía. Documentamos cada componente en Storybook con instrucciones de uso, y subí el design system al repositorio del IMPI. También diseñé los flujos principales y los revisé con las áreas responsables de cada servicio, porque los responsables de sistemas no eran los dueños de los contenidos.',
        ] },
        resultados: { label: 'Resultados', list: [
          ['', 'Un design system en Web Components con Lit, con accesibilidad integrada, que funciona en los cuatro stacks. Tiene 58 componentes organizados con Atomic Design: 12 átomos, 25 moléculas, 19 organismos y 2 plantillas.'],
          ['', 'La capa sobre Gob.mx corrige 14 problemas de contraste para cumplir el nivel AA, y agrega estados de foco visibles y respeto a la preferencia de movimiento reducido. Evalué la accesibilidad con herramientas del W3C.'],
          ['', 'La primera versión, en HTML, CSS y JavaScript, tomó unas dos semanas. Con un agente de IA, convertirla a Web Components con Lit tomó un día.'],
          ['', 'Al cerrar mi consultoría, dos de los cuatro equipos ya lo estaban integrando.'],
          ['', 'Después, el director del IMPI dejó el cargo y los contratos de desarrollo se detuvieron, así que no pude dar seguimiento a la adopción completa.'],
        ] },
        diferente: { label: 'Qué haría diferente', p: [
          'Hoy sumaría a un desarrollador de cada stack desde el primer día. Construí primero y validé después, y eso me costó que rechazaran la primera versión.',
        ] },
      },
    },
    en: {
      kicker: 'Government · Design System',
      title: 'IMPI — A Design System for Government.',
      subtitle: 'Unifying disparate systems with design standards',
      snapshot: [
        ['Duration', 'September 2025 to August 2026'],
        ['Methods', 'Guideline analysis, component audit, Atomic Design, Figma, Storybook, AI agents to move from design to code.'],
        ['Impact', 'A design system built with Web Components and Lit that works across all four stacks. When my consultancy ended, two of the four teams were already integrating it.'],
      ],
      sections: {
        contexto: { label: 'Context', p: [
          'IMPI is the Mexican government institution in charge of patents, trademarks and intellectual property. Daniel Valdez, whom I worked with on SIEF, is now its deputy director of systems, and he reached out to me to create a design system.',
          'As a federal entity, IMPI is required to follow the Gob.mx design guidelines. And, as in every government institution, leadership changes every six years, and each administration starts almost from scratch.',
        ] },
        rol: { label: 'My role and the team', p: [
          'I proposed the strategy, did the research and the audit, designed the system in Figma and built it. Daniel helped me refine each proposal before I presented it. The development teams were outsourced, and each area had its own systems lead.',
        ] },
        reto: { label: 'The challenge', p: [
          'There were four areas, including trademarks, patents, trade slogans and appellations of origin, and each one built with a different stack: React, Angular, ASP.NET MVC Core and Blazor. They were silos: each area asked its own systems lead for changes, and the teams shared almost nothing. The result was a disconnect across styles, sections and subdomains that did not share a single component. The header alone existed in four versions.',
        ] },
        discovery: { label: 'Discovery and research', p: [
          'I started by reviewing the Gob.mx guidelines and found they were based on a discontinued 2016 version of Bootstrap, with no accessibility criteria. The problem is that, as a government institution, IMPI is required to meet AA accessibility. What they had did not cover what they needed, but they could not step outside Gob.mx either.',
          'Then I audited every system to see which components were in use and how many versions of each one existed, and I built a component inventory.',
        ] },
        hallazgos: { label: 'Key findings', list: [
          ['The mandatory guidelines were outdated.', 'Gob.mx did not meet the accessibility the law requires of IMPI.'],
          ['The problem was architecture, not style.', 'Four stacks meant that any solution built for one would not work for the other three.'],
          ['The teams had no time to redo what they already had.', 'Any proposal that required rewriting their components was going to meet resistance.'],
        ] },
        priorizacion: { label: 'Prioritization and scope', p: [
          'The most realistic first step was an adaptation layer on top of Gob.mx: update that 2016 Bootstrap and add accessibility, responsive design and internationalization without breaking the guidelines. Teams could adopt it just by importing a new stylesheet.',
          'On that foundation I applied Atomic Design to break each component into its most basic parts, and centralized everything in Figma so design decisions lived in a single place.',
        ] },
        alineacion: { label: 'Stakeholder alignment', p: [
          'There were no developers available, so besides designing the system I was asked to build it. I built it in HTML, CSS and JavaScript with no frameworks, as we had done on other projects, and used an AI agent to move the components from Figma to code.',
          'The developers rejected it. They argued that integrating it required an extra layer that would cost them time they did not have.',
          'Daniel set up a meeting with the directors of each area. One developer proposed building four versions of the design system, one per stack. We ruled it out because it multiplied development, and every future change, by four. I had researched which options would let four different stacks adopt the same components with the least adaptation, and I presented the alternatives. The one I proposed, Web Components with Lit, was approved.',
        ] },
        decisiones: { label: 'Design decisions', list: [
          ['A layer on top of Gob.mx instead of replacing it.', 'Replacing it was not allowed. A layer on top solved accessibility without breaking the standard.'],
          ['Web Components with Lit instead of four versions.', 'One codebase that works in React, Angular, ASP.NET MVC Core and Blazor. The new design system was also scalable and easy to maintain.'],
          ['Something simple enough to survive the next change of administration.', 'In government, whatever depends on one person or one contract disappears with them.'],
        ] },
        iteraciones: { label: 'Iterations', p: [
          'Once Web Components with Lit was approved, I used an AI agent again to convert everything I already had. We documented every component in Storybook with usage guidelines, and I pushed the design system to IMPI\'s repository. I also designed the main flows and reviewed them with the areas responsible for each service, because the systems leads did not own the content.',
        ] },
        resultados: { label: 'Results', list: [
          ['', 'A design system built with Web Components and Lit, with accessibility built in, that works across all four stacks. It has 58 components organized with Atomic Design: 12 atoms, 25 molecules, 19 organisms and 2 templates.'],
          ['', 'The layer on top of Gob.mx fixes 14 contrast issues to meet AA, and adds visible focus states and support for the reduced-motion preference. I evaluated accessibility with W3C tools.'],
          ['', 'The first version, in HTML, CSS and JavaScript, took about two weeks. With an AI agent, converting it to Web Components with Lit took one day.'],
          ['', 'When my consultancy ended, two of the four teams were already integrating it.'],
          ['', 'Later, IMPI\'s director left office and the development contracts were put on hold, so I could not follow up on full adoption.'],
        ] },
        diferente: { label: 'What I would do differently', p: [
          'Today I would bring in one developer from each stack from day one. I built first and validated later, and that is why the first version was rejected.',
        ] },
      },
    },
  },

  // ─────────────────────────────────────────────────────────────── SIEF
  sief: {
    year: '2017 – 2018',
    hero: 'hero',
    images: {
      hero:       { src: 'images/cases/sief/hero', alt: { es: 'Listado de expedientes del nuevo SIEF con las pestañas del proceso', en: 'Case list in the new SIEF with the process tabs' } },
      anterior:   { src: 'images/cases/sief/anterior', alt: { es: 'Una pantalla del SIEF anterior junto a la captura de causales del nuevo', en: 'A screen from the old SIEF next to grounds capture in the new one' } },
      causales:   { src: 'images/cases/sief/causales', alt: { es: 'Captura de causales por casilla y el listado de expedientes en dos laptops', en: 'Grounds capture by polling station and the case list on two laptops' } },
      wireframe:  { src: 'images/cases/sief/wireframe', alt: { es: 'Wireframe de recepción de expedientes junto a la pantalla final', en: 'Case intake wireframe next to the final screen' } },
    },
    layout: [
      { row: ['contexto', 'rol'], tone: 0 },
      { row: ['reto', 'discovery'], tone: 1 },
      { img: 'anterior' },
      { row: ['hallazgos', 'alineacion'], tone: 0 },
      { row: ['priorizacion', 'decisiones'], tone: 2 },
      { img: 'causales' },
      { row: ['iteraciones', 'validacion'], tone: 0 },
      { img: 'wireframe' },
      { row: ['resultados', 'diferente'], tone: 2 },
    ],
    es: {
      kicker: 'Gobierno · Justicia electoral',
      title: 'SIEF — Impugnaciones del Tribunal Electoral.',
      subtitle: 'Rediseñar un proceso que fija la ley, antes de una elección presidencial',
      snapshot: [
        ['Duración', 'Noviembre de 2017 a marzo de 2018'],
        ['Métodos', 'Análisis del sistema anterior, entrevistas con stakeholders, mapas de la experiencia, prototipo lo-fi con usuarios, pruebas con tarjetas de objetivos.'],
        ['Impacto', 'Se estrenó en la elección de 2018 con 521 casos turnados, y se sigue usando en cada elección federal.'],
      ],
      sections: {
        contexto: { label: 'Contexto', p: [
          'El SIEF es el sistema con el que el Tribunal Electoral recibe las impugnaciones de una elección, casilla por casilla. Un partido, una organización o un ciudadano puede impugnar un resultado, y el sistema registra cada caso con las causales que lo justifican.',
          'Todo funciona con una línea de tiempo que fija la ley: termina la jornada, el INE hace el cómputo y publica los resultados, y a partir de ahí hay un plazo corto para impugnar. Cuando se cierra ese plazo, ya no se puede impugnar nada. Si el sistema falla en esa ventana, falla el derecho de alguien a impugnar.',
          'El sistema tenía diez años, estaba hecho con componentes nativos de Visual Basic y nunca se diseñó pensando en quien lo usa. Además, solo se usa en años electorales, así que cada vez lo opera gente que no lo conoce o que ya olvidó cómo funciona. Venía la elección presidencial, la que más impugnaciones genera, y el rediseño tenía que estar listo antes.',
        ] },
        rol: { label: 'Mi rol y el equipo', p: [
          'El equipo lo dirigía Olegario, que había sido director de sistemas del tribunal, junto con Daniel Valdez, que llevaba la parte de bases de datos y servidores. Trabajé con Ediberto, desarrollador full stack, y con un grupo de 4 a 5 desarrolladores mid y junior. Yo era el único diseñador.',
          'Hice la investigación desde cero, los wireframes, los prototipos y las pruebas con usuarios, y al final ayudé a los desarrolladores con los estilos de los componentes. Yo proponía cada decisión, Olegario y Daniel la cuestionaban para encontrar sus puntos débiles, y el equipo legal del tribunal la aprobaba.',
        ] },
        reto: { label: 'El reto', p: [
          'El proceso de impugnación es como una receta de cocina: lo define la ley y no se puede cambiar. Lo que sí podía cambiar era la experiencia de seguirlo. La fecha tampoco se movía: el sistema tenía que funcionar en la elección de julio de 2018.',
        ] },
        discovery: { label: 'Discovery e investigación', p: [
          'Empecé analizando la interfaz del sistema anterior para entender cómo estaba estructurado el proceso. Como mucho del lenguaje legal no lo entendía, me entrevisté con el personal del tribunal para que me explicaran para qué sirve el sistema, por qué se impugna y qué significa cada apartado.',
          'Con eso mapeé la experiencia completa y la combiné con la navegación del sistema, conservando lo que sí funcionaba de la interfaz anterior. Hice mapas mentales para comprobar que lo que yo había entendido era correcto, y los validé con el tribunal y con Olegario y Daniel.',
        ] },
        hallazgos: { label: 'Hallazgos clave', list: [
          ['Quienes aprobaban el diseño no eran quienes lo usaban.', 'El personal del tribunal me aprobaba los wireframes, pero ellos no capturaban impugnaciones, y las personas que lo habían usado en la elección anterior ya no trabajaban ahí. Validar solo con ellos era validar con las personas equivocadas.'],
          ['La captura de causales era el cuello de botella.', 'Una sola impugnación podía tener entre 30 y 40 causales, y el sistema anterior obligaba a marcarlas una por una con radio buttons diminutos que solo funcionaban si le atinabas con el mouse.'],
          ['Cada elección es casi la primera vez.', 'El equipo de captura es temporal, así que el sistema tenía que entenderse sin capacitación larga.'],
        ] },
        alineacion: { label: 'Alineación con stakeholders', p: [
          'Cuando quedó claro que los aprobadores no eran los usuarios, expliqué por qué necesitábamos tanto a quienes lo habían usado en la elección anterior como a quienes lo iban a usar en la siguiente. La persona del tribunal que daba seguimiento al proyecto pidió que se buscara a los primeros, y se localizó a tres que podían ir a Sala Superior a ayudarnos. Después nos dio la lista de quienes iban a participar, y se citó a probar el prototipo a unas diez personas que iban a capturar en la siguiente elección. Con ellos ya tenía listo un prototipo lo-fi del nuevo proceso, y en un par de reuniones iteramos el flujo hasta confirmar que no me había saltado ningún paso legal.',
          'Al final le presenté al tribunal el prototipo funcionando junto con los resultados de las pruebas, tanto de quienes ya conocían el sistema como de quienes lo iban a usar por primera vez.',
        ] },
        priorizacion: { label: 'Priorización y alcance', p: [
          'Como el proceso no se podía tocar, el alcance fue la interfaz y la forma de capturar. La regla del equipo era que diseño no podía ser el cuello de botella: en cuanto una pantalla quedaba aprobada se la pasaba a desarrollo, y las que seguían en iteración esperaban. Así los desarrolladores podían armar la arquitectura mientras yo terminaba el resto.',
        ] },
        decisiones: { label: 'Decisiones de diseño', list: [
          ['Un asistente paso a paso en lugar de un formulario largo.', 'El proceso ya tenía un orden fijo por ley, así que lo convertí en pasos para que nadie se saltara uno.'],
          ['Una tabla inteligente para las causales en lugar de una lista de radio buttons.', 'Agregué filtros, hice los controles mucho más grandes y la fila completa se podía seleccionar. Con 30 o 40 causales por caso, eso cambiaba el ritmo de toda la captura.'],
          ['Todo usable desde el teclado.', 'La tarea principal era capturar datos, así que trabajé con los desarrolladores para que no hiciera falta el mouse.'],
          ['Estilo en los componentes, no en la marca.', 'Una institución federal deja poco margen con colores y tipografía, así que el trabajo visual estuvo en el tamaño, el estado y la jerarquía de los componentes.'],
        ] },
        iteraciones: { label: 'Iteraciones', p: [
          'Pasé de mapas mentales a wireframes lo-fi, los iteré con usuarios reales y, ya aprobados, hice el diseño en alta definición y un prototipo funcional. A desarrollo le entregaba la maquetación en HTML de mis diseños y una documentación de cada decisión. También tuvimos que soportar Internet Explorer 5 a 7.',
        ] },
        validacion: { label: 'Validación', p: [
          'Diseñé pruebas de usabilidad alrededor de tres personas, una por cada nivel de experiencia de los usuarios, cada una con cinco tarjetas de objetivos. Los participantes hacían las pruebas en una sala sin moderador mientras yo grababa sus pantallas, y con los resultados hice ajustes finales. Quienes conocían el sistema anterior dijeron que completaban el proceso mucho más rápido, y se vio en las grabaciones.',
        ] },
        resultados: { label: 'Resultados', list: [
          ['', 'El sistema se estrenó en la elección presidencial de 2018 y recibió 521 casos turnados, contra 400 en la elección presidencial de 2012 y 365 juicios de impugnación en la elección federal de 2015. Fuentes: [archivo de sentencias](https://www.te.gob.mx/transparencia/front/Archivo_historico/sentencias), [estadísticas](https://www.te.gob.mx/estadisticas/), [tabla base](https://www.te.gob.mx/pie/front/tablabase/).'],
          ['', 'Se sigue usando en cada elección federal.'],
          ['', 'Entregué el diseño y apoyé a desarrollo con el CSS hasta el cierre de mi contrato.'],
        ] },
        diferente: { label: 'Qué haría diferente', p: [
          'Hoy mediría una línea base antes de rediseñar, por ejemplo cuánto tardaban en capturar una impugnación con el sistema anterior. Las grabaciones mostraron que el nuevo era más rápido, pero sin esa línea base no puedo decir cuánto.',
        ] },
      },
    },
    en: {
      kicker: 'Government · Electoral justice',
      title: 'SIEF — Challenges at the Electoral Tribunal.',
      subtitle: 'Redesigning a process set by law, ahead of a presidential election',
      snapshot: [
        ['Duration', 'November 2017 to March 2018'],
        ['Methods', 'Analysis of the old system, stakeholder interviews, experience maps, lo-fi prototype with users, goal-card usability tests.'],
        ['Impact', 'Launched in the 2018 election with 521 cases filed, and it is still used in every federal election.'],
      ],
      sections: {
        contexto: { label: 'Context', p: [
          'SIEF is the system the Electoral Tribunal uses to receive challenges to an election, polling station by polling station. A party, an organization or a citizen can challenge a result, and the system records each case with the legal grounds behind it.',
          'Everything runs on a timeline set by law: election day ends, the INE counts and publishes the results, and from then on there is a short window to file a challenge. Once that window closes, nothing else can be challenged. If the system fails during that window, someone\'s right to challenge fails with it.',
          'The system was ten years old, built with native Visual Basic components, and had never been designed around the people using it. It is also only used in election years, so every time it is run by people who do not know it or have forgotten how it works. The presidential election, the one that generates the most challenges, was coming, and the redesign had to be ready before it.',
        ] },
        rol: { label: 'My role and the team', p: [
          'The team was led by Olegario, a former systems director at the tribunal, together with Daniel Valdez, who handled databases and servers. I worked with Ediberto, a full-stack developer, and a group of 4 to 5 mid and junior developers. I was the only designer.',
          'I did the research from scratch, the wireframes, the prototypes and the user testing, and at the end I helped the developers with component styles. I proposed every decision, Olegario and Daniel challenged it to find its weak points, and the tribunal\'s legal team approved it.',
        ] },
        reto: { label: 'The challenge', p: [
          'The challenge process is like a recipe: the law defines it and it cannot change. What could change was the experience of following it. The date could not move either: the system had to work in the July 2018 election.',
        ] },
        discovery: { label: 'Discovery and research', p: [
          'I started by analyzing the old system\'s interface to understand how the process was structured. Since I did not understand much of the legal language, I interviewed tribunal staff so they could explain what the system is for, why results are challenged and what each section means.',
          'With that I mapped the full experience and combined it with the system\'s navigation, keeping what did work in the old interface. I made mind maps to check that what I had understood was correct, and validated them with the tribunal and with Olegario and Daniel.',
        ] },
        hallazgos: { label: 'Key findings', list: [
          ['The people approving the design were not the people using it.', 'Tribunal staff approved my wireframes, but they did not enter challenges, and the people who had used it in the previous election no longer worked there. Validating only with them meant validating with the wrong people.'],
          ['Entering legal grounds was the bottleneck.', 'A single challenge could have 30 to 40 grounds, and the old system forced users to mark them one by one with tiny radio buttons that only worked if you hit them exactly with the mouse.'],
          ['Every election is almost the first time.', 'The data-entry team is temporary, so the system had to make sense without long training.'],
        ] },
        alineacion: { label: 'Stakeholder alignment', p: [
          'Once it was clear the approvers were not the users, I explained why we needed both the people who had used it in the previous election and the people who would use it in the next one. The tribunal\'s project lead asked to find the former, and three of them were located who could come to the Superior Chamber to help us. Then she gave us the list of who would take part, and about ten people who would enter data in the next election were invited to test the prototype. I already had a lo-fi prototype of the new process ready, and over a couple of meetings we iterated the flow until we confirmed I had not skipped any legal step.',
          'In the end I presented the working prototype to the tribunal along with the test results, both from people who already knew the system and from people who would use it for the first time.',
        ] },
        priorizacion: { label: 'Prioritization and scope', p: [
          'Since the process could not be touched, the scope was the interface and the way data was entered. The team rule was that design could not be the bottleneck: as soon as a screen was approved it went to development, and the ones still in iteration waited. That way developers could build the architecture while I finished the rest.',
        ] },
        decisiones: { label: 'Design decisions', list: [
          ['A step-by-step wizard instead of a long form.', 'The process already had a fixed order set by law, so I turned it into steps so nobody would skip one.'],
          ['A smart table for legal grounds instead of a list of radio buttons.', 'I added filters, made the controls much larger and made the whole row selectable. With 30 or 40 grounds per case, that changed the pace of the whole data entry.'],
          ['Everything usable from the keyboard.', 'The main task was entering data, so I worked with the developers so the mouse was not needed.'],
          ['Style in the components, not the brand.', 'A federal institution leaves little room for colors and typography, so the visual work was in component size, state and hierarchy.'],
        ] },
        iteraciones: { label: 'Iterations', p: [
          'I went from mind maps to lo-fi wireframes, iterated them with real users and, once approved, created the high-fidelity design and a working prototype. I handed development HTML builds of my designs and documentation of every decision. We also had to support Internet Explorer 5 to 7.',
        ] },
        validacion: { label: 'Validation', p: [
          'I designed usability tests around three personas, one for each user experience level, each with five goal cards. Participants took the tests unmoderated in a room while I recorded their screens, and I made final adjustments based on the results. People who knew the old system said they completed the process much faster, and the recordings showed it.',
        ] },
        resultados: { label: 'Results', list: [
          ['', 'The system launched in the 2018 presidential election and received 521 cases filed, compared with 400 in the 2012 presidential election and 365 challenges in the 2015 federal election. Sources: [ruling archive](https://www.te.gob.mx/transparencia/front/Archivo_historico/sentencias), [statistics](https://www.te.gob.mx/estadisticas/), [base table](https://www.te.gob.mx/pie/front/tablabase/).'],
          ['', 'It is still used in every federal election.'],
          ['', 'I delivered the design and supported development with CSS until my contract ended.'],
        ] },
        diferente: { label: 'What I would do differently', p: [
          'Today I would measure a baseline before redesigning, for example how long it took to enter a challenge in the old system. The recordings showed the new one was faster, but without that baseline I cannot say by how much.',
        ] },
      },
    },
  },

  // ─────────────────────────────────────────────────────────────── CAPSTONE
  capstone: {
    year: '2022 – 2024',
    hero: 'hero',
    images: {
      hero:        { src: 'images/cases/capstone/hero', alt: { es: 'Formulario de Hourly Booking de Capstone en dos laptops', en: 'Capstone Hourly Booking form on two laptops' } },
      campo:       { src: 'images/cases/capstone/campo', alt: { es: 'Pantalla de cita con la duración en minutos y el valor anterior de la fecha', en: 'Appointment screen showing duration in minutes and the previous date value' } },
      calculadora: { src: 'images/cases/capstone/calculadora', alt: { es: 'Tipos de carga con su explicación y mapa de disponibilidad del andén por día y hora', en: 'Cargo types with their explanation and a dock availability heatmap by day and hour' } },
    },
    layout: [
      { row: ['contexto', 'rol'], tone: 0 },
      { row: ['reto', 'discovery'], tone: 1 },
      { row: ['hallazgos', 'alineacion'], tone: 0 },
      { row: ['priorizacion', 'decisiones'], tone: 2 },
      { img: 'campo' },
      { row: ['validacion', 'resultados'], tone: 0 },
      { img: 'calculadora' },
      { row: ['diferente'], tone: 2 },
    ],
    es: {
      kicker: 'UX empresarial · Logística',
      title: 'Capstone Logistics — Managed Receiving y Yard Management.',
      subtitle: 'Llevar UX a un equipo que no confiaba en el diseño',
      snapshot: [
        ['Duración', 'Febrero de 2022 a diciembre de 2024'],
        ['Métodos', 'Revisiones heurísticas, mapas de flujo, definición de roles, sesiones semanales de UX, validación con usuarios finales.'],
        ['Impacto', 'Pasamos de ir atrasados con desarrollo a ir un mes adelantados con propuestas propias, y el product owner creó una llamada semanal de UX.'],
      ],
      sections: {
        contexto: { label: 'Contexto', p: [
          'Capstone es una empresa de logística en Atlanta con muchos productos. Yo trabajé en Managed Receiving, el sistema con el que los centros de distribución agendan las citas de descarga, y después en Yard Management, que se construyó sobre la misma interfaz para administrar el patio. Es una suite robusta, capaz de manejar cargas de todo tipo: perecederos, refrigerados, líquidos, medicamentos, municiones con restricciones del gobierno y hasta animales vivos, en cualquier centro de distribución o patio logístico donde se ocupe.',
          'El producto había crecido reaccionando a cada necesidad nueva que pedían los clientes en lugar de seguir un plan, y se notaba en cada pantalla.',
        ] },
        rol: { label: 'Mi rol y el equipo', p: [
          'Era el único diseñador de Managed Receiving y Yard Management. Trabajaba con Chitra Solanki, la project manager, que tenía formación de ingeniera y fue quien me ayudó a entender el sistema. Aaron Baille era mi design manager y me ayudaba a presentar mejor las soluciones. Rob McDonald era el product owner, y su equipo administraba el software, capacitaba a los usuarios en los patios, resolvía problemas y lo vendía.',
        ] },
        reto: { label: 'El reto', p: [
          'Cuando llegué había dos problemas. El primero era técnico: el diseñador anterior entregaba capturas de pantalla con los cambios dibujados encima, no había archivos editables y los desarrolladores estaban atrasados porque no tenían mockups. El segundo era de confianza: el equipo nunca había trabajado con UX y no confiaba en sus decisiones.',
        ] },
        discovery: { label: 'Discovery e investigación', p: [
          'En las primeras reuniones no me tocaba hablar, solo escuchar, y en ese momento fue lo correcto: el sistema tenía muchísimas secciones y yo no entendía cómo se afectaban entre sí. Chitra me ayudó a entenderlo. Con revisiones heurísticas y mapas de flujo encontré los problemas principales en cómo estaba organizada la información, definí los roles de usuario y reorganicé las pantallas alrededor de ellos.',
        ] },
        hallazgos: { label: 'Hallazgos clave', list: [
          ['Los números no decían qué medían.', 'Había campos donde no se definía el tipo de carga y capturabas un número sin saber si eran minutos, personas, pesos o kilos. En un sistema que maneja medicamentos y municiones, un error así cuesta dinero o problemas regulatorios.'],
          ['Los nombres de las secciones no explicaban qué hacían.', 'El usuario no sabía cómo una configuración afectaba la gestión del patio.'],
          ['Había funciones que nadie usaba.', 'Muchas existían, pero los usuarios no las entendían porque usaban mucho lenguaje técnico.'],
        ] },
        alineacion: { label: 'Alineación con stakeholders', p: [
          'La primera vez que organicé una llamada para mostrar los cambios, todos se salieron menos Chitra. Ella lo escaló con Rob, y a partir de ahí me pidieron participar más.',
          'Lo que hice después fue explicar cada decisión con los estándares que usábamos y por qué elegíamos un componente y no otro. Poco a poco nos ganamos la confianza del equipo, al punto de que Rob decidió tener una llamada semanal de UX donde yo explicaba qué había cambiado en el diseño y por qué.',
          'La conversación más difícil fue con el equipo de Rob. Ellos conocían el software tan bien que evaluaban el diseño como si fueran los usuarios finales. Me tomó tiempo explicarles que ese conocimiento les impedía ver el sistema como lo ve alguien en un patio. Rob estuvo de acuerdo, y su equipo empezó a contactar usuarios finales para mostrarles los diseños.',
        ] },
        priorizacion: { label: 'Priorización y alcance', p: [
          'El primer año fue ganarme la confianza del equipo. Convertí todas las capturas en archivos editables de Figma, lo que le dio al equipo una base común, y fui entregando mockups hasta poner al día los tickets atrasados de desarrollo. Solo entonces pudimos empezar un backlog de diseño propio.',
        ] },
        decisiones: { label: 'Decisiones de diseño', list: [
          ['Información junto a cada componente.', 'Agregué títulos, instrucciones, componentes contextuales como tooltips en los componentes clave y detalles que explicaban qué hacía cada campo, cómo afectaba al resultado y en qué unidad se medía. Antes, la única ayuda era una capa que aparecía la primera vez que el usuario iniciaba sesión; después había que pedírsela al equipo de Rob. Con la información junto a cada campo, la ayuda estaba ahí cada vez que hacía falta.'],
          ['Componentes nuevos con justificación.', 'Muchos componentes no existían y hubo que diseñarlos. Cada uno lo presenté con el problema que resolvía.'],
          ['Una sola base para dos productos.', 'Cuando Capstone integró Yard Management, propuse reutilizar el design system de Managed Receiving en lugar de diseñar una interfaz nueva. La única diferencia visual entre los dos es el ícono de la aplicación.'],
        ] },
        validacion: { label: 'Validación', p: [
          'Los usuarios finales confirmaron nuestras hipótesis: no entendían qué hacían ciertos componentes y los nombres de las secciones no ayudaban.',
          'El mejor ejemplo fue la calculadora del tiempo en el andén. Cuando un camión se tardaba más de lo permitido en descargar, empezaba a correr un cobro como de taxímetro, y los transportistas se quejaban porque la tardanza no era su culpa. Había un componente que calculaba el tiempo justo de descarga según el tipo de carga, pero casi nadie lo usaba. Cuando los usuarios lo empezaron a usar, el equipo de soporte empezó a recibir pedidos de cálculos que faltaban, como refrigerados o pescado, que no se descarga igual que un producto empacado. Esos pedidos fueron la prueba de que la función por fin se estaba usando. Después agregué a la calculadora la lista de tipos y subtipos de carga, y funcionó muy bien porque la disponibilidad de los andenes especiales ya estaba bien mapeada.',
        ] },
        resultados: { label: 'Resultados', list: [
          ['', 'Pasamos de ir atrasados con desarrollo a ir un mes adelantados, con propuestas que hacíamos nosotros y no solo las que nos pedían.'],
          ['', 'Rob creó una llamada semanal de UX y el equipo empezó a validar con usuarios finales.'],
          ['', 'Íbamos tan adelantados que nos pidieron pausar los tickets, y pasé a trabajar con el equipo de analítica para definir hacia dónde iba el producto. Pasé de entregar pantallas a ayudar a definir el rumbo.'],
        ] },
        diferente: { label: 'Qué haría diferente', p: [
          'Hoy llevaría usuarios finales desde la primera semana y no después de un año, y mediría con analítica desde el inicio. Al final justifiqué mis decisiones con datos, pero llegué a eso tarde.',
        ] },
      },
    },
    en: {
      kicker: 'Enterprise UX · Logistics',
      title: 'Capstone Logistics — Managed Receiving and Yard Management.',
      subtitle: 'Bringing UX to a team that did not trust design',
      snapshot: [
        ['Duration', 'February 2022 to December 2024'],
        ['Methods', 'Heuristic reviews, flow maps, role definition, weekly UX sessions, validation with end users.'],
        ['Impact', 'We went from lagging behind development to being a month ahead with our own proposals, and the product owner set up a weekly UX call.'],
      ],
      sections: {
        contexto: { label: 'Context', p: [
          'Capstone is a logistics company in Atlanta with many products. I worked on Managed Receiving, the system distribution centers use to schedule unloading appointments, and later on Yard Management, which was built on the same interface to manage the yard. It is a robust suite that handles every kind of load: perishables, refrigerated goods, liquids, medicines, government-restricted ammunition and even live animals, in any distribution center or logistics yard that needs it.',
          'The product had grown by reacting to each new customer request instead of following a plan, and it showed on every screen.',
        ] },
        rol: { label: 'My role and the team', p: [
          'I was the only designer on Managed Receiving and Yard Management. I worked with Chitra Solanki, the project manager, who had an engineering background and helped me understand the system. Aaron Baille was my design manager and helped me present solutions better. Rob McDonald was the product owner, and his team managed the software, trained users at the yards, solved problems and sold it.',
        ] },
        reto: { label: 'The challenge', p: [
          'When I arrived there were two problems. The first was technical: the previous designer delivered screenshots with changes drawn on top, there were no editable files, and developers were behind because they had no mockups. The second was trust: the team had never worked with UX and did not trust its decisions.',
        ] },
        discovery: { label: 'Discovery and research', p: [
          'In the first meetings my job was not to talk, just to listen, and at that point it was the right call: the system had a huge number of sections and I did not understand how they affected each other. Chitra helped me understand it. With heuristic reviews and flow maps I found the main problems in how information was organized, defined the user roles and reorganized the screens around them.',
        ] },
        hallazgos: { label: 'Key findings', list: [
          ['Numbers did not say what they measured.', 'Some fields did not define the type of load, and you entered a number without knowing whether it meant minutes, people, dollars or kilos. In a system that handles medicines and ammunition, a mistake like that costs money or causes regulatory problems.'],
          ['Section names did not explain what they did.', 'Users did not know how a setting affected yard management.'],
          ['Some features nobody used.', 'Many existed, but users did not understand them because they relied on a lot of technical language.'],
        ] },
        alineacion: { label: 'Stakeholder alignment', p: [
          'The first time I organized a call to show the changes, everyone dropped off except Chitra. She escalated it to Rob, and from then on I was asked to take part more.',
          'What I did next was explain every decision with the standards we used and why we chose one component over another. Little by little we earned the team\'s trust, to the point that Rob decided to hold a weekly UX call where I explained what had changed in the design and why.',
          'The hardest conversation was with Rob\'s team. They knew the software so well that they evaluated the design as if they were the end users. It took time to explain that this knowledge kept them from seeing the system the way someone in a yard sees it. Rob agreed, and his team started reaching out to end users to show them the designs.',
        ] },
        priorizacion: { label: 'Prioritization and scope', p: [
          'The first year was about earning the team\'s trust. I turned every screenshot into editable Figma files, which gave the team a common foundation, and kept delivering mockups until development\'s backlog of tickets was caught up. Only then could we start a design backlog of our own.',
        ] },
        decisiones: { label: 'Design decisions', list: [
          ['Information next to each component.', 'I added titles, instructions, contextual components such as tooltips on key components, and details explaining what each field did, how it affected the result and what unit it used. Before, the only help was an overlay shown the first time a user logged in; after that you had to ask Rob\'s team. With information next to each field, help was there whenever it was needed.'],
          ['New components, each with a reason.', 'Many components did not exist and had to be designed. I presented each one with the problem it solved.'],
          ['One foundation for two products.', 'When Capstone integrated Yard Management, I proposed reusing the Managed Receiving design system instead of designing a new interface. The only visual difference between the two is the app icon.'],
        ] },
        validacion: { label: 'Validation', p: [
          'End users confirmed our hypotheses: they did not understand what certain components did, and the section names did not help.',
          'The best example was the dock time calculator. When a truck took longer than allowed to unload, a taxi-meter-style charge started running, and carriers complained because the delay was not their fault. There was a component that calculated the fair unloading time for each type of load, but almost nobody used it. Once users started using it, the support team began receiving requests for missing calculations, such as refrigerated goods or fish, which are not unloaded like packaged products. Those requests were the proof that the feature was finally being used. I then added the list of cargo types and subtypes to the calculator, and it worked very well because the availability of the special docks was already well mapped.',
        ] },
        resultados: { label: 'Results', list: [
          ['', 'We went from lagging behind development to being a month ahead, with proposals we came up with ourselves, not only the ones we were asked for.'],
          ['', 'Rob set up a weekly UX call and the team started validating with end users.'],
          ['', 'We were so far ahead that we were asked to pause tickets, and I moved on to work with the analytics team to define where the product was going. I went from delivering screens to helping set the direction.'],
        ] },
        diferente: { label: 'What I would do differently', p: [
          'Today I would bring in end users from the first week, not after a year, and measure with analytics from the start. In the end I backed my decisions with data, but I got there late.',
        ] },
      },
    },
  },

  // ─────────────────────────────────────────────────────────────── IOT FACTORY
  iotfactory: {
    year: '2021 – 2026',
    hero: 'hero',
    images: {
      hero:     { src: 'images/cases/iotfactory/hero', alt: { es: 'Dashboard de inicio del control de accesos de Bonafont con agenda, accesos y alertas', en: 'Bonafont access control home dashboard with schedule, entries and alerts' } },
      guardia:  { src: 'images/cases/iotfactory/guardia', alt: { es: 'Alerta de alcoholemia con la evidencia de cámara, los datos del empleado y su jefe directo, y el botón para notificar al superior', en: 'Breathalyzer alert with camera evidence, the employee and their direct manager, and a button to notify the manager' } },
      vehiculo: { src: 'images/cases/iotfactory/vehiculo', alt: { es: 'Pantalla de acceso vehicular con cámaras, foto del chofer y de la placa', en: 'Vehicle access screen with cameras and photos of the driver and the plate' } },
    },
    layout: [
      { row: ['contexto', 'rol'], tone: 0 },
      { row: ['hallazgos', 'decisiones'], tone: 1 },
      { img: 'guardia' },
      { row: ['validacion', 'resultados'], tone: 0 },
      { img: 'vehiculo' },
      { row: ['diferente'], tone: 2 },
    ],
    es: {
      kicker: 'IoT · Control de accesos',
      title: 'IoT Factory — Control de accesos para Bonafont.',
      subtitle: 'Datos de sensores convertidos en decisiones de segundos',
      snapshot: [
        ['Duración', 'IoT Factory, de 2021 a agosto de 2026, por proyecto'],
        ['Métodos', 'Casos de uso del equipo de ventas, analíticas de uso, observación del sistema ya instalado.'],
        ['Impacto', 'Funcionando en tres CEDIs de la Ciudad de México y su zona metropolitana, con contrato para llegar a 12, cuando terminé mi participación.'],
      ],
      sections: {
        contexto: { label: 'Contexto', p: [
          'IoT Factory crea soluciones con sensores, RFID, beacons y cámaras para logística e industria. Cuando llegué no tenían diseñador UX. Durante varios años diseñé la parte de software de varios de sus productos, la parte donde los datos de los dispositivos se tienen que convertir en algo que una persona entienda y pueda usar.',
          'Para Bonafont diseñamos el control de accesos peatonales y vehiculares de sus centros de distribución: cámaras, lectores RFID en los camiones, alcoholímetros, sensores de tailgate (para que no pasen dos personas al mismo tiempo) y registro de citas.',
        ] },
        rol: { label: 'Mi rol y el equipo', p: [
          'Era el único diseñador, así que todas las decisiones de diseño fueron mías. No tenía acceso directo al cliente ni a los usuarios: los requerimientos me llegaban a través del equipo de desarrollo y del de ventas.',
        ] },
        hallazgos: { label: 'Hallazgos clave', list: [
          ['El usuario real era el guardia de la caseta.', 'Tenía en una sola pantalla la placa, el RFID, la foto del chofer y el alcoholímetro, con una fila de camiones esperando.'],
          ['Una alerta no basta si no dice qué hacer.', 'El guardia necesitaba saber el siguiente paso, no solo que algo estaba mal.'],
          ['Ningún dato por sí solo era confiable.', 'A veces los choferes cambiaban las placas, así que el sistema cruzaba varias fuentes para identificar cada camión.'],
        ] },
        decisiones: { label: 'Decisiones de diseño', list: [
          ['La alerta del alcoholímetro guía al guardia.', 'Cuando alguien salía por encima del límite, la pantalla no solo avisaba: le daba al guardia sugerencias de qué hacer y el teléfono del jefe directo de esa persona. Con eso el guardia podía levantar el acta, mandarla a su casa y notificar a su área sin buscar a nadie.'],
          ['Varias fuentes de identificación en una sola vista.', 'Placa, RFID y foto del chofer juntos, y una alerta cuando no coincidían para que el guardia saliera a preguntar.'],
        ] },
        validacion: { label: 'Validación', p: [
          'Con las primeras analíticas de uso vimos que había muchas lecturas fallidas en la entrada vehicular. Se agregó una cámara para las placas, y yo rediseñé la pantalla de información del vehículo para aprovecharla:',
        ], list: [
          ['Antes:', 'si no había lectura, el campo de la placa decía "sin lectura" en amarillo, y el guardia tenía que salir, tomar una foto y capturar la placa a mano.'],
          ['Después:', 'la foto de la placa aparecía en la pantalla. El guardia solo salía si los datos de verdad no coincidían.'],
        ] },
        resultados: { label: 'Resultados', list: [
          ['', 'Cuando terminé mi participación, el sistema ya funcionaba en tres CEDIs de la Ciudad de México y su zona metropolitana, con contrato para llegar a 12 CEDIs en total.'],
          ['', 'El rediseño de la pantalla del vehículo le quitó al guardia la captura manual de las placas que no se leían.'],
        ] },
        diferente: { label: 'Qué haría diferente', p: [
          'No tenía acceso directo a los usuarios, así que compensé con analíticas de uso. Hoy negociaría desde el contrato al menos un día de observación en la caseta para ver cómo trabaja el guardia con una fila de camiones esperando.',
        ] },
      },
    },
    en: {
      kicker: 'IoT · Access control',
      title: 'IoT Factory — Access control for Bonafont.',
      subtitle: 'Turning sensor data into split-second decisions',
      snapshot: [
        ['Duration', 'IoT Factory, 2021 to August 2026, project-based'],
        ['Methods', 'Use cases from the sales team, usage analytics, observation of the installed system.'],
        ['Impact', 'Running in three distribution centers in Mexico City and its metro area, with a contract to reach 12, when my involvement ended.'],
      ],
      sections: {
        contexto: { label: 'Context', p: [
          'IoT Factory builds solutions with sensors, RFID, beacons and cameras for logistics and industry. When I joined they had no UX designer. For several years I designed the software side of several of their products, the part where device data has to become something a person can understand and use.',
          'For Bonafont we designed pedestrian and vehicle access control for its distribution centers: cameras, RFID readers on the trucks, breathalyzers, tailgate sensors (so two people cannot walk through at once) and appointment check-in.',
        ] },
        rol: { label: 'My role and the team', p: [
          'I was the only designer, so every design decision was mine. I had no direct access to the client or the users: requirements reached me through the development and sales teams.',
        ] },
        hallazgos: { label: 'Key findings', list: [
          ['The real user was the guard at the gatehouse.', 'On a single screen they had the license plate, the RFID tag, the driver\'s photo and the breathalyzer reading, with a line of trucks waiting.'],
          ['An alert is not enough if it does not say what to do.', 'The guard needed to know the next step, not just that something was wrong.'],
          ['No single data point could be trusted on its own.', 'Drivers sometimes swapped plates, so the system cross-checked several sources to identify each truck.'],
        ] },
        decisiones: { label: 'Design decisions', list: [
          ['The breathalyzer alert guides the guard.', 'When someone tested over the limit, the screen did not just warn: it gave the guard suggested next steps and the phone number of that person\'s direct manager. With that, the guard could file the report, send them home and notify their area without looking for anyone.'],
          ['Several identification sources in one view.', 'Plate, RFID and driver photo together, with an alert when they did not match so the guard would step out and ask.'],
        ] },
        validacion: { label: 'Validation', p: [
          'Early usage analytics showed many failed reads at the vehicle entrance. A camera was added for the plates, and I redesigned the vehicle information screen to make use of it:',
        ], list: [
          ['Before:', 'when there was no read, the plate field said "no read" in yellow, and the guard had to step out, take a photo and type the plate by hand.'],
          ['After:', 'the plate photo appeared on screen. The guard only stepped out when the data really did not match.'],
        ] },
        resultados: { label: 'Results', list: [
          ['', 'When my involvement ended, the system was already running in three distribution centers in Mexico City and its metro area, with a contract to reach 12 in total.'],
          ['', 'The vehicle screen redesign removed manual entry of unread plates from the guard\'s work.'],
        ] },
        diferente: { label: 'What I would do differently', p: [
          'I had no direct access to users, so I compensated with usage analytics. Today I would negotiate at least one day of observation at the gatehouse into the contract, to see how the guard works with a line of trucks waiting.',
        ] },
      },
    },
  },

  // ─────────────────────────────────────────────────────────────── ELECTROLIT (bloque corto)
  electrolit: {
    year: '2022',
    hero: 'hero',
    images: {
      hero: { placeholder: { es: 'Imagen principal: dashboard de gerentes y app de promotores', en: 'Hero image: manager dashboard and promoter app' } },
    },
    layout: [
      { row: ['contexto', 'investigacion'], tone: 0 },
      { row: ['propuesta', 'pruebas'], tone: 1 },
      { row: ['resultado'], tone: 2 },
    ],
    es: {
      kicker: 'Design Sprint · Retail',
      title: 'Electrolit — Investigación dentro de un design sprint.',
      subtitle: 'Cinco días para organizar a los promotores en tienda',
      snapshot: [
        ['Duración', 'Marzo a abril de 2022, en paralelo con Capstone, a petición de mi jefe en Improving'],
        ['Mi rol', 'Lead product designer: diseñé el cuestionario a los gerentes, dirigí las entrevistas y las pruebas con usuarios.'],
        ['Equipo', 'Dos diseñadores, un lead dev, un arquitecto de soluciones y mi jefe, que facilitó el sprint. Del cliente: el gerente comercial, 9 gerentes (8 regionales y 1 de eventos especiales) y el equipo de marketing.'],
      ],
      sections: {
        contexto: { label: 'Contexto', p: [
          'El gerente comercial de Electrolit pidió el design sprint. Sus promotores visitan cada tienda para contar sobrantes, acomodar el producto al frente, rellenar refrigeradores, cambiar promociones y tomar fotos del anaquel. Esas fotos le dicen a marketing qué tanto espacio tiene Electrolit frente a la competencia.',
        ] },
        investigacion: { label: 'Investigación', p: [
          'En los primeros días definimos el objetivo, las necesidades y los problemas. Mi cuestionario a los gerentes reveló que los promotores usaban teléfonos de gama baja con muy pocos datos. Con eso, el arquitecto y el lead dev decidieron que la app enviara la información en segundo plano por red 2G y liberara la memoria del teléfono. En diseño armamos una librería básica con tantos componentes reutilizables como fue posible.',
        ] },
        propuesta: { label: 'Propuesta', p: [
          'La propuesta fue un dashboard operativo para que los gerentes mandaran órdenes, itinerarios y avisos de cursos, y una app móvil donde cada promotor recibía su itinerario del día. El tercer día pasamos de una lista de funciones a sketches, los afinamos con Crazy 8s y armamos prototipos en papel que aprobaron los gerentes. El cuarto día, la otra diseñadora y yo presentamos mockups y prototipos interactivos.',
        ] },
        pruebas: { label: 'Pruebas con usuarios', p: [
          'Los gerentes convocaron a 10 personas de sus equipos para probarlos en línea, y yo dirigí las entrevistas. Solo 2 de las 10 leyeron los mensajes de la primera pantalla, así que la rediseñamos con elementos de juego que guiaban cada tarea paso a paso.',
        ] },
        resultado: { label: 'Resultado', p: [
          'Entregamos los archivos de Figma y la documentación al cliente. Dos meses después firmaron el contrato de desarrollo, y el producto se construyó a partir de nuestros diseños; yo ya no participé en esa fase.',
        ] },
      },
    },
    en: {
      kicker: 'Design Sprint · Retail',
      title: 'Electrolit — Research inside a design sprint.',
      subtitle: 'Five days to organize in-store promoters',
      snapshot: [
        ['Duration', 'March to April 2022, alongside Capstone, at my manager\'s request at Improving'],
        ['My role', 'Lead product designer: I designed the manager questionnaire and led the interviews and user testing.'],
        ['Team', 'Two designers, a lead developer, a solutions architect and my manager, who facilitated the sprint. On the client side: the sales director, 9 managers (8 regional and 1 for special events) and the marketing team.'],
      ],
      sections: {
        contexto: { label: 'Context', p: [
          'Electrolit\'s sales director asked for the design sprint. Their promoters visit every store to count leftover stock, move product to the front, refill coolers, change promotions and photograph the shelf. Those photos tell marketing how much space Electrolit has against the competition.',
        ] },
        investigacion: { label: 'Research', p: [
          'In the first days we defined the goal, the needs and the problems. My questionnaire to the managers revealed that promoters used low-end phones with very little data. With that, the architect and the lead developer decided the app would send information in the background over 2G and free up the phone\'s memory. On the design side we built a basic library with as many reusable components as possible.',
        ] },
        propuesta: { label: 'Proposal', p: [
          'The proposal was an operations dashboard for managers to send orders, itineraries and training notices, and a mobile app where each promoter received their daily itinerary. On day three we went from a feature list to sketches, refined them with Crazy 8s and built paper prototypes the managers approved. On day four, the other designer and I presented mockups and interactive prototypes.',
        ] },
        pruebas: { label: 'User testing', p: [
          'The managers brought in 10 people from their teams to test them online, and I led the interviews. Only 2 of the 10 read the messages on the first screen, so we redesigned it with game elements that guided each task step by step.',
        ] },
        resultado: { label: 'Outcome', p: [
          'We handed the Figma files and documentation to the client. Two months later they signed the development contract, and the product was built from our designs; I was not involved in that phase.',
        ] },
      },
    },
  },
};

// 'electrolit' queda fuera hasta tener sus mockups móviles
const casePageOrder = ['impi', 'capstone', 'iotfactory', 'sief'];
