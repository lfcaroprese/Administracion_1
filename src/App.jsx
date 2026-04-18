import { useState } from "react";

/* ─── COLORES CON FUNDAMENTO PSICOLÓGICO ─────────────────────────────────────
  Clásica:              Naranja #D97706  → energía, acción, fuerza industrial
  Neoclásica:           Ámbar   #92400E  → refinamiento, continuidad madura
  Burocrática:          Violeta #6D28D9  → autoridad, jerarquía, poder formal
  Relaciones Humanas:   Verde   #059669  → vida, calidez social, crecimiento humano
  Sociología/Psicología:Cian    #0891B2  → mente, introspección, claridad psicológica
  Teoría Organización:  Azul    #1D4ED8  → ciencia, confianza, rigor, integración
  Sistémica:            Teal    #0F766E  → puente formal/informal, holismo, sistemas
────────────────────────────────────────────────────────────────────────────── */

const SCHOOLS = [
  /* ══════════════════════════════════════════════════════ CLÁSICA */
  {
    id: "clasica",
    nombre: "Escuela Clásica",
    autoresCortos: "Taylor / Fayol",
    periodo: "1900 – 1925",
    inicio: 1900, fin: 1925,
    fila: "formal",
    color: "#D97706",
    colorBg: "#D9770618",
    colorBorder: "#D9770640",
    hombre: "Máquina de producción",
    ejecentral: "Hombre → Máquina → Producción",
    fraseInsignia: "Nada fue igual desde que Taylor, cronómetro en mano, irrumpió en las fábricas.",
    contexto: [
      "La Revolución Industrial consolidó la fábrica como centro de producción. La fuerza humana es reemplazada por máquinas: se necesita gestionar la eficiencia.",
      "En 1878 los obreros planeaban libremente su propio trabajo. Taylor irrumpe con el cronómetro en la industria del acero e inicia estudios científicos de tiempos y movimientos.",
      "En Francia, Fayol dirige una empresa minera en quiebra a los 49 años y la salva. De esa experiencia extrae una teoría de administración aplicable a cualquier organización.",
      "El contexto es autoritario y formalista. El obrero es visto exclusivamente como un engranaje de la máquina productiva. La eficiencia es el único valor central.",
    ],
    autores: [
      {
        nombre: "Frederick Winslow Taylor",
        vida: "1856 – 1915",
        obra: "Principios de la Administración Científica (1911)",
        rol: "Fundador de la Administración Científica. Estudió la relación hombre–máquina–producción en el área industrial-fabril. Primer intento científico de estudiar la administración.",
      },
      {
        nombre: "Henri Fayol",
        vida: "1841 – 1925",
        obra: "Administración Industrial y General (1916)",
        rol: "Fundador de la Administración General. Definió las funciones del gerente y enunció 14 principios aplicables a cualquier tipo de organización, no solo a la fábrica.",
      },
      {
        nombre: "Frank y Lillian Gilbreth",
        vida: "1868 – 1924 / 1878 – 1972",
        obra: "Estudio de movimientos y therbligs",
        rol: "Desarrollaron el análisis pormenorizado de los movimientos manuales básicos (therbligs) para eliminar los innecesarios y aumentar la eficiencia.",
      },
    ],
    teorias: [
      {
        titulo: "Administración Científica (Taylor)",
        desc: "Cada tarea se descompone y analiza científicamente para encontrar la mejor manera de realizarla. Reemplaza los métodos empíricos por ciencia aplicada al trabajo.",
      },
      {
        titulo: "Administración Industrial y General (Fayol)",
        desc: "Administrar es gobernar: prever, organizar, dirigir, coordinar y controlar. Primera teoría de administración general aplicable a cualquier tipo de organización.",
      },
      {
        titulo: "Estudio de tiempos y movimientos",
        desc: "Cronometrar las operaciones, descomponerlas en movimientos básicos, eliminar tiempos ociosos y definir el tiempo estándar de cada tarea.",
      },
      {
        titulo: "Los 14 principios de Fayol",
        desc: "Conjunto de reglas enunciativas aplicables a cualquier situación organizacional. El más importante para el examen: Unidad de mando (cada empleado recibe órdenes de UN ÚNICO superior).",
      },
    ],
    principios: [
      "Taylor: Desarrollar una ciencia para cada elemento del trabajo del obrero",
      "Taylor: Seleccionar científicamente e instruir al obrero",
      "Taylor: Distribuir equitativamente trabajo y responsabilidad",
      "Taylor: Supervisión funcional — reemplaza al capataz general",
      "Taylor: Pago por pieza como incentivo económico directo",
      "Fayol: Administrar = prever + organizar + dirigir + coordinar + controlar",
      "Fayol: Unidad de mando — cada empleado recibe órdenes de UN ÚNICO superior",
      "Fayol: 14 principios de administración (enunciativos, no taxativos)",
    ],
    frasesClave: [
      { frase: "Eficiencia", def: "Llegar al objetivo al menor costo posible. (Taylor)" },
      { frase: "Productividad", def: "Mayor cantidad de piezas al menor tiempo posible. (Taylor)" },
      { frase: "Administrar es gobernar", def: "Asegurar equilibrada y permanente relación entre las funciones esenciales de la empresa. (Fayol)" },
      { frase: "Unidad de mando", def: "Cada empleado debe recibir órdenes de un único superior. (Fayol)" },
    ],
    fortalezas: [
      "Primer intento científico de estudiar la administración.",
      "Base de la racionalización industrial: sus métodos siguen aplicándose en producción.",
      "Taylor logró aumentos de productividad del 200% o más en casos documentados.",
      "Fayol definió por primera vez las funciones del gerente: vigentes hasta hoy.",
    ],
    criticas: [
      "Taylor: solo aplicado al área industrial-fabril. No abarca la organización completa.",
      "El hombre es considerado un mero recurso: se ignora su dimensión social y psicológica.",
      "Los principios de Fayol son ambiguos y contradictorios (demostrado por Simon).",
      "Concepción formalista y autoritaria: el obrero no tiene voz ni participación.",
    ],
    examTips: [
      "La Escuela Científica busca EFICIENCIA y PRODUCTIVIDAD",
      "Taylor estudia la relación HOMBRE–MÁQUINA–PRODUCCIÓN",
      "EFICIENCIA = llegar al objetivo al menor costo posible",
      "PRODUCTIVIDAD = mayor cantidad de piezas al menor tiempo posible",
      "Fayol: Administración INTEGRAL, aplicable a diferentes tipos de organizaciones",
      "UNIDAD DE MANDO: cada empleado recibe órdenes de UN ÚNICO superior",
      "Diferencia Taylor / Fayol: Taylor = área FABRIL; Fayol = administración GENERAL",
      "El hombre = MERO RECURSO / máquina de producción (Escuela FORMAL)",
    ],
  },

  /* ══════════════════════════════════════════════════════ NEOCLÁSICA */
  {
    id: "neoclasica",
    nombre: "Escuela Neoclásica",
    autoresCortos: "Gulick / Urwick / Koontz",
    periodo: "1925 – 1945",
    inicio: 1925, fin: 1945,
    fila: "formal",
    color: "#92400E",
    colorBg: "#92400E18",
    colorBorder: "#92400E40",
    hombre: "Recurso dirigible (igual que los clásicos)",
    ejecentral: "Eficiencia → Principios → Adaptación",
    fraseInsignia: "La Escuela Neoclásica busca responder a la tendencia de las organizaciones a ser plurifinalistas.",
    contexto: [
      "Con más de 30 años de vigencia de las técnicas clásicas, la Segunda Guerra Mundial y la expansión de los Estados Unidos transformaron las organizaciones.",
      "Las características emergentes son: mayor automatización, menor mano de obra en producción, mayor cantidad de miembros y mayor cantidad de fines. Las organizaciones se vuelven plurifinalistas.",
      "Los neoclásicos adaptan los esquemas de Taylor y Fayol sin modificarlos sustancialmente. Reivindican explícitamente su filiación clásica.",
      "No proponen un modelo nuevo: ajustan el viejo a las nuevas exigencias. Sus principios siguen siendo considerados equivalentes a leyes universales.",
    ],
    autores: [
      {
        nombre: "Luther Gulick",
        vida: "1892 – 1993",
        obra: "Notes on the Theory of Organization (1937)",
        rol: "Propuso el modelo POSDCORB: Planificación, Organización, Staffing, Dirección, Coordinación, Reporting y Budgeting.",
      },
      {
        nombre: "Lindall Urwick",
        vida: "1891 – 1983",
        obra: "Elementos de la administración (1943)",
        rol: "Sistematizó y difundió mundialmente los principios clásicos. Distingue entre proceso y efecto dentro de las funciones administrativas.",
      },
      {
        nombre: "Harold Koontz y Cyril O'Donnell",
        vida: "",
        obra: "Principios de dirección (1961)",
        rol: "Divulgadores de la teoría neoclásica. Reemplazaron la coordinación de Fayol por el concepto de formación de cuadros.",
      },
      {
        nombre: "William Newman",
        vida: "",
        obra: "Programación, organización y control (1951)",
        rol: "Agregó una sexta función a las de Fayol: la ejecución de tareas no delegadas (función de excepción).",
      },
    ],
    teorias: [
      {
        titulo: "POSDCORB (Gulick)",
        desc: "Modelo de administración: Planificación, Organización, Staffing (formación del plantel), Dirección, Coordinación, Reporting (rendición de cuentas), Budgeting (presupuesto). Dos funciones más que Fayol.",
      },
      {
        titulo: "Departamentalización y autoridad funcional",
        desc: "Ante la plurifinalidad de las organizaciones, desarrollan principios para agrupar actividades en departamentos y establecer líneas claras de autoridad funcional.",
      },
      {
        titulo: "Principios como leyes universales",
        desc: "Los neoclásicos sostienen que sus principios son equivalentes a leyes aplicables a cualquier organización. Simon demostrará más tarde que son contradictorios y ambiguos.",
      },
    ],
    principios: [
      "Responder a la tendencia de las organizaciones a ser PLURIFINALISTAS",
      "Adaptar las técnicas de eficiencia clásicas a los cambios tecnológicos",
      "Formular principios de departamentalización y autoridad funcional",
      "POSDCORB como modelo de administración (Gulick)",
      "Reivindican su filiación clásica: adaptan sin cambiar el modelo de base",
    ],
    frasesClave: [
      { frase: "Plurifinalista", def: "Organización que persigue múltiples fines simultáneamente." },
      { frase: "POSDCORB", def: "Planificación, Organización, Staffing, Dirección, Coordinación, Reporting, Budgeting. Modelo de Gulick." },
      { frase: "Filiación clásica", def: "Los neoclásicos reivindican su origen en Taylor y Fayol. Adaptan sin cambiar." },
    ],
    fortalezas: [
      "Sistematización y difusión global de las técnicas clásicas.",
      "POSDCORB como herramienta práctica de gestión pública y empresarial.",
      "Respuesta concreta a la mayor complejidad organizacional post-Segunda Guerra Mundial.",
    ],
    criticas: [
      "Simon demostró que sus principios son contradictorios, ambiguos y no pueden ser base científica.",
      "No reelabora los modelos clásicos: solo los adapta superficialmente.",
      "Ignora por completo la dimensión informal del comportamiento humano.",
      "No aporta rigor científico metodológico real.",
    ],
    examTips: [
      "La Escuela Neoclásica busca responder a la tendencia de las organizaciones a ser PLURIFINALISTAS",
      "Contexto: MAYOR automatización producto de la Segunda Guerra Mundial",
      "Los neoclásicos reivindican su FILIACIÓN CLÁSICA: adaptan sin cambiar el modelo",
      "POSDCORB: modelo de Gulick",
      "Escuela FORMAL: mismo concepto del hombre que los clásicos (recurso dirigible)",
    ],
  },

  /* ══════════════════════════════════════════════════════ BUROCRÁTICA */
  {
    id: "burocratica",
    nombre: "Escuela Burocrática",
    autoresCortos: "Max Weber",
    periodo: "1910 – 1950",
    inicio: 1910, fin: 1950,
    fila: "formal",
    color: "#6D28D9",
    colorBg: "#6D28D918",
    colorBorder: "#6D28D940",
    hombre: "Recurso obediente a reglamentos",
    ejecentral: "Norma → Cargo → Obediencia",
    fraseInsignia: "Weber imaginó un modelo de control social: estructura jerárquica, inflexible, impersonal y altamente centralizada.",
    contexto: [
      "Weber, sociólogo alemán, desarrolla su teoría a principios del siglo XX buscando un modelo racional de control social.",
      "Las organizaciones crecen en tamaño y complejidad. Se necesita un sistema que garantice eficiencia y predecibilidad independientemente de las personas que lo integren.",
      "Es el primer intento de lograr un modelo integrador de control administrativo con base sociológica.",
      "Junto a los neoclásicos, cierra la etapa de la Administración Tradicional de modelos formales (1900–1950).",
    ],
    autores: [
      {
        nombre: "Max Weber",
        vida: "1864 – 1920",
        obra: "Economía y Sociedad (póstuma, 1922)",
        rol: "Fundador. Desarrolló la teoría de la dominación y el modelo burocrático ideal. Incorporó la riqueza metodológica de la sociología a la administración.",
      },
      {
        nombre: "Robert Merton, Philip Selznick y Alvin Gouldner",
        vida: "Continuadores",
        obra: "Estudios estructuralistas",
        rol: "Complementaron el modelo formal de Weber incorporándole una dimensión de análisis informal. March y Simon los consideran más próximos al estructuralismo.",
      },
    ],
    teorias: [
      {
        titulo: "Sistema Mayor y Sistema Menor",
        desc: "Sistema Mayor: la autoridad legal (normas, leyes, reglamentos, ordenanzas). Es lo más valioso del modelo. Sistema Menor: la estructura de la empresa (puestos, jerarquías, cargos), regida estrictamente por el Sistema Mayor.",
      },
      {
        titulo: "FARP por cargo",
        desc: "Cada cargo tiene definidas sus Funciones, Atribuciones, Responsabilidades y Procedimientos. El cargo manda, no la persona. La impersonalidad es un principio central.",
      },
      {
        titulo: "Tres tipos de dominación",
        desc: "Dominación Legal/Racional: basada en normas establecidas (fundamento de la burocracia). Dominación Carismática: basada en cualidades personales excepcionales. Dominación Tradicional: basada en la costumbre y la herencia.",
      },
      {
        titulo: "Meritocracia",
        desc: "Selección y ascenso basados en mérito y competencia técnica. Los cargos no se monopolizan ni son de por vida. Sistema permanente de capacitación para garantizar reemplazos idóneos.",
      },
    ],
    principios: [
      "PODER = capacidad de inducir a otro a aceptar órdenes",
      "OBEDIENCIA = nivel de aceptación de las órdenes por parte del subordinado",
      "El cargo manda, no la persona (impersonalidad)",
      "Sistema Mayor (autoridad legal) nutre al Sistema Menor (estructura)",
      "FARP: Funciones, Atribuciones, Responsabilidad, Procedimientos de cada cargo",
      "Tres tipos de dominación: Legal/Racional, Carismática y Tradicional",
    ],
    frasesClave: [
      { frase: "Poder", def: "Capacidad de inducir a otro a aceptar órdenes. (Weber)" },
      { frase: "Obediencia", def: "Nivel de aceptación de las órdenes por parte de un subordinado. (Weber)" },
      { frase: "FARP", def: "Funciones, Atribuciones, Responsabilidad y Procedimientos: contenido de cada cargo." },
      { frase: "Sistema Mayor", def: "La autoridad legal: normas, reglamentos, leyes. Lo más valioso para Weber." },
    ],
    fortalezas: [
      "Primer modelo integrador de control administrativo.",
      "Incorporó la riqueza metodológica de la sociología a la administración.",
      "La meritocracia como principio de selección es objetiva y predecible.",
      "Base de las organizaciones públicas y grandes corporaciones modernas.",
    ],
    criticas: [
      "Exclusivamente formal: no considera las variables de la conducta humana.",
      "Sumamente rígido e inflexible: genera lentitud, papeleo e ineficiencia.",
      "La comunicación entre niveles distantes es extremadamente lenta.",
      "Las disfunciones burocráticas son su mayor limitación en la práctica.",
    ],
    examTips: [
      "PODER = capacidad de inducir a otro a aceptar órdenes",
      "OBEDIENCIA = nivel de aceptación de las órdenes del subordinado",
      "El ser humano = RECURSO obediente a los REGLAMENTOS",
      "Sistema MAYOR (autoridad legal: normas, reglamentos) → nutre al Sistema MENOR (estructura)",
      "FARP: Funciones, Atribuciones, Responsabilidad, Procedimientos",
      "Tres tipos de dominación: LEGAL/RACIONAL, CARISMÁTICA y TRADICIONAL",
    ],
  },

  /* ══════════════════════════════════════════════════════ RELACIONES HUMANAS */
  {
    id: "rrhumanas",
    nombre: "Escuela de Relaciones Humanas",
    autoresCortos: "Elton Mayo",
    periodo: "1925 – 1935",
    inicio: 1925, fin: 1935,
    fila: "informal",
    color: "#059669",
    colorBg: "#05966918",
    colorBorder: "#05966940",
    hombre: "Ser social y racional",
    ejecentral: "Hombre → Grupo → Organización",
    fraseInsignia: "Los obreros producían más no por estímulos económicos, sino por razones humanas, sociales y grupales.",
    contexto: [
      "Post-Primera Guerra Mundial: auge de regímenes democráticos, mayor participación ciudadana y crecimiento sindical. Los trabajadores exigen ser parte activa.",
      "En los años '20 se agota la panacea de la productividad. Empresas con excelentes beneficios y altos salarios enfrentan hostilidad, ausentismo e impuntualidad.",
      "Los obreros rechazan los sistemas de incentivos económicos y el autoritarismo. La excesiva división del trabajo genera indiferencia y hastío.",
      "Western Electric de Chicago (considerada modelo en beneficios sociales) no podía alcanzar la productividad esperada y convocó a investigadores de la Universidad de Harvard.",
    ],
    autores: [
      {
        nombre: "Elton Mayo",
        vida: "1880 – 1949",
        obra: "Experimentos Hawthorne (1927 – 1932)",
        rol: "Dirigió las investigaciones en Western Electric de Chicago. Fundador de la escuela. Demostró el peso del factor humano sobre la productividad.",
      },
      {
        nombre: "Fritz Roethlisberger",
        vida: "1898 – 1974",
        obra: "Management and the Worker (1939)",
        rol: "Colaborador directo en Hawthorne. Documentó y sistematizó los resultados de las investigaciones.",
      },
    ],
    teorias: [
      {
        titulo: "Experimentos Hawthorne",
        desc: "Investigación en Western Electric (Chicago). Descubrieron que las condiciones sociales y humanas impactan más en la productividad que los incentivos económicos o las condiciones físicas de trabajo.",
      },
      {
        titulo: "Grupo informal",
        desc: "Los obreros forman espontáneamente grupos con sus propias normas, líderes y objetivos. Estos grupos pueden oponerse a los objetivos formales de la organización y condicionan el comportamiento individual.",
      },
      {
        titulo: "Motivación social",
        desc: "El ser humano no es solo económico: es social y racional. El reconocimiento, la pertenencia y las relaciones influyen decisivamente en su conducta. Los incentivos económicos solos resultan insuficientes.",
      },
      {
        titulo: "Liderazgo informal",
        desc: "Existen líderes surgidos espontáneamente del grupo (no designados por la empresa) que tienen mayor influencia sobre los obreros que los supervisores formales.",
      },
    ],
    principios: [
      "El trabajador es un ser SOCIAL y RACIONAL, no solo económico",
      "Los grupos informales influyen decisivamente en la productividad",
      "La producción es controlada por normas sociales del grupo, no solo por incentivos",
      "Los incentivos económicos solos son insuficientes para motivar",
      "Los modelos de Taylor y Fayol demuestran ser impotentes para esta nueva realidad",
    ],
    frasesClave: [
      { frase: "Ser social y racional", def: "Cómo la Escuela de Relaciones Humanas define al trabajador." },
      { frase: "Grupo informal", def: "Estructura espontánea con normas y objetivos propios, potencialmente opuestos a los formales." },
      { frase: "Experimentos Hawthorne", def: "Western Electric, Chicago (1927–1932). Demostraron el peso del factor humano sobre la productividad." },
    ],
    fortalezas: [
      "Descubrimiento del grupo informal como variable organizacional clave.",
      "Primer estudio empírico-experimental en organizaciones reales.",
      "Base del comportamiento organizacional y la psicología industrial.",
      "Demostró que el factor humano supera al económico como determinante de la productividad.",
    ],
    criticas: [
      "Idealiza la armonía grupal e ignora el conflicto estructural capital-trabajo.",
      "Desatiende completamente la estructura formal de la organización.",
      "Sus resultados son difíciles de generalizar a otros contextos culturales.",
      "No propone un modelo integral de administración.",
    ],
    examTips: [
      "Escuela INFORMAL: el hombre es el elemento MÁS IMPORTANTE de la empresa",
      "Los trabajadores son seres SOCIALES y RACIONALES (no solo económicos)",
      "Experimentos HAWTHORNE en WESTERN ELECTRIC de CHICAGO (1927–1932)",
      "Los obreros producían más por razones HUMANAS, SOCIALES y GRUPALES",
      "Descubrimiento del GRUPO INFORMAL y su influencia decisiva en la productividad",
      "Los modelos de Taylor y Fayol se muestran IMPOTENTES para esta nueva realidad",
    ],
  },

  /* ══════════════════════════════════════════════════════ SOCIOLOGÍA Y PSICOLOGÍA */
  {
    id: "sociopsico",
    nombre: "Escuela de Sociología y Psicología",
    autoresCortos: "Maslow / McGregor / Herzberg",
    periodo: "1935 – 1960",
    inicio: 1935, fin: 1960,
    fila: "informal",
    color: "#0891B2",
    colorBg: "#0891B218",
    colorBorder: "#0891B240",
    hombre: "Ser con necesidades jerarquizadas y motivaciones",
    ejecentral: "Necesidades → Motivación → Comportamiento",
    fraseInsignia: "Las necesidades de autorrealización son las más elevadas. Ante necesidades de seguridad, el organismo actúa como mecanismo de búsqueda de protección.",
    contexto: [
      "La Escuela de Relaciones Humanas dejó su trabajo inconcluso: sus resultados no excedían el mero relevamiento. No elaboró teorías universales ni sometió sus hallazgos a prueba.",
      "Dos grandes líneas de investigación surgieron de Mayo: la escuela de sociología (grupos, participación, liderazgo) y la escuela de psicología (individuo, motivación, percepción).",
      "El contexto científico es más evolucionado que en la etapa de Mayo: mayor rigor metodológico y acceso a investigación psicológica desarrollada.",
      "El crecimiento económico post-Segunda Guerra Mundial genera nuevas expectativas en los trabajadores más allá del salario: pertenencia, reconocimiento, autorrealización.",
    ],
    autores: [
      {
        nombre: "Abraham Maslow",
        vida: "1908 – 1970",
        obra: "A Theory of Human Motivation (1943)",
        rol: "Propuso la pirámide jerárquica de necesidades humanas con cinco niveles. Las necesidades de orden inferior deben satisfacerse antes que las superiores.",
      },
      {
        nombre: "Douglas McGregor",
        vida: "1906 – 1964",
        obra: "El lado humano de la empresa (1960)",
        rol: "Desarrolló las Teorías X e Y: dos visiones opuestas del hombre en la organización que determinan dos estilos radicalmente diferentes de liderazgo.",
      },
      {
        nombre: "Frederick Herzberg",
        vida: "1923 – 2000",
        obra: "The Motivation to Work (1959)",
        rol: "Distinguió entre factores motivadores (que generan satisfacción real) y factores de higiene (que solo evitan la insatisfacción sin motivar).",
      },
    ],
    teorias: [
      {
        titulo: "Pirámide de necesidades (Maslow)",
        desc: "Jerarquía de cinco niveles (base a cima): Fisiológicas → Seguridad → Sociales → Estima/Ego → Autorrealización. Una necesidad satisfecha deja de motivar. La autorrealización nunca se sacia completamente.",
      },
      {
        titulo: "Teoría X y Teoría Y (McGregor)",
        desc: "Teoría X: el hombre es perezoso por naturaleza, evita el trabajo y necesita control, dirección y amenaza de castigo. Teoría Y: el trabajo es natural, el hombre busca responsabilidad, se autodirige y aplica creatividad.",
      },
      {
        titulo: "Motivadores e higiene (Herzberg)",
        desc: "Motivadores: logro, reconocimiento, responsabilidad, crecimiento. Producen satisfacción real y motivan. Factores de higiene: salario, condiciones de trabajo, políticas de empresa. Solo evitan la insatisfacción pero no motivan solos.",
      },
    ],
    principios: [
      "AUTORREALIZACIÓN = las necesidades humanas MÁS ELEVADAS (cima de la pirámide)",
      "SEGURIDAD: el organismo actúa como mecanismo de búsqueda de PROTECCIÓN",
      "Una necesidad satisfecha deja de motivar: el hombre busca el siguiente nivel",
      "Teoría X = hombre perezoso, necesita control y dirección",
      "Teoría Y = hombre autónomo, busca responsabilidad, se autodirige",
      "Higiene evita insatisfacción — Motivadores generan satisfacción real",
    ],
    frasesClave: [
      { frase: "Autorrealización", def: "Las necesidades humanas más elevadas: realizar el propio potencial, autodesarrollarse continuamente. (Maslow)" },
      { frase: "Seguridad", def: "Cuando domina al individuo, su organismo actúa como mecanismo de búsqueda de protección. (Maslow)" },
      { frase: "Teoría X", def: "El hombre es perezoso por naturaleza y necesita control. (McGregor)" },
      { frase: "Teoría Y", def: "El trabajo es natural. El hombre busca responsabilidad y se autodirige. (McGregor)" },
    ],
    fortalezas: [
      "Base teórica de la motivación organizacional: herramienta conceptual aplicada hasta hoy.",
      "Pirámide de Maslow: marco referencial universal en recursos humanos y marketing.",
      "Teorías X e Y: fundamento de dos estilos radicalmente diferentes de liderazgo.",
      "Mayor rigor científico que la Escuela de Relaciones Humanas.",
    ],
    criticas: [
      "La pirámide de Maslow no tiene validación empírica universal.",
      "Dificultad para medir y aplicar los conceptos en la práctica organizacional.",
      "No considera diferencias culturales en la jerarquía de necesidades.",
      "Se mantiene dentro del plano informal: no integra la dimensión formal.",
    ],
    examTips: [
      "Pirámide (base a cima): FISIOLÓGICAS → SEGURIDAD → SOCIALES → ESTIMA → AUTORREALIZACIÓN",
      "AUTORREALIZACIÓN = las necesidades MÁS ELEVADAS (en la CIMA, no en la base)",
      "SEGURIDAD: el organismo actúa como mecanismo de búsqueda de PROTECCIÓN",
      "Teoría X = control · Teoría Y = autonomía y autogestión",
      "Motivadores: logro, reconocimiento, responsabilidad (generan satisfacción real)",
      "Higiene: salario, condiciones (solo evitan insatisfacción, no motivan)",
    ],
  },

  /* ══════════════════════════════════════════════════════ TEORÍA DE LA ORGANIZACIÓN */
  {
    id: "organizacion",
    nombre: "Teoría de la Organización",
    autoresCortos: "Simon / Barnard / March",
    periodo: "1946 – 1965",
    inicio: 1946, fin: 1965,
    fila: "integradora",
    color: "#1D4ED8",
    colorBg: "#1D4ED818",
    colorBorder: "#1D4ED840",
    hombre: "Hombre administrativo con racionalidad limitada",
    ejecentral: "Decisión → Influencia → Equilibrio",
    fraseInsignia: "Simon consideraba que toda organización es un sistema de toma de decisiones.",
    contexto: [
      "Los modelos burocráticos y neoclásicos dominan la práctica pero muestran sus límites. Sus principios resultan ambiguos, contradictorios y sin rigor científico.",
      "Simon demuestra que los principios neoclásicos no son leyes: son proverbios que se contradicen entre sí. Inaugura una nueva metodología de estudio científico.",
      "Es la primera escuela con rigor metodológico real: intenta construir una ciencia de la administración a partir de hipótesis, teorías y modelos.",
      "El Premio Nobel de Economía 1978 otorgado a Herbert Simon reconoce el impacto de sus ideas en economía, psicología y administración.",
    ],
    autores: [
      {
        nombre: "Chester Barnard",
        vida: "1887 – 1961",
        obra: "Las funciones del dirigente (1938)",
        rol: "Precursor. Desarrolló el concepto de autoridad como influencia aceptada, el área de aceptación y la teoría del equilibrio basada en contribuciones y compensaciones.",
      },
      {
        nombre: "Herbert Simon",
        vida: "1916 – 2001",
        obra: "El comportamiento administrativo (1946) / Teoría de la organización (1958)",
        rol: "Inspirador y principal exponente. Premio Nobel de Economía 1978. Desarrolló la racionalidad limitada, el hombre administrativo y el análisis del proceso decisorio.",
      },
      {
        nombre: "James March y Harold Guetzkow",
        vida: "",
        obra: "Teoría de la organización (1958)",
        rol: "Junto a Simon, profundizaron los modelos de equilibrio, participación y conflicto. La obra de 1958 es la más importante de la escuela.",
      },
      {
        nombre: "Cyert y March",
        vida: "",
        obra: "Teoría de las decisiones económicas en la empresa (1963)",
        rol: "Estudiaron la formación de objetivos organizacionales y los fines individuales versus grupales.",
      },
      {
        nombre: "Miller y Starr",
        vida: "",
        obra: "Acuerdos ejecutivos e investigación de operaciones (1958)",
        rol: "Desarrollaron modelos de decisión ante los cuatro estados posibles: certeza, riesgo, incertidumbre e información parcial.",
      },
    ],
    teorias: [
      {
        titulo: "Organización como sistema de toma de decisiones",
        desc: "Toda organización es, en esencia, un sistema de toma de decisiones. El proceso decisorio es el núcleo del comportamiento organizacional. Cada miembro toma decisiones permanentemente.",
      },
      {
        titulo: "Racionalidad limitada",
        desc: "El ser humano no opera con conocimiento total sino parcial. No maximiza: elige alternativas satisfactorias dentro de sus límites cognitivos. Reemplaza al homo economicus (que maximizaba sin restricciones) por el hombre administrativo.",
      },
      {
        titulo: "Influencia organizativa (Barnard)",
        desc: "La autoridad no se impone: el subordinado la acepta cuando reconoce aptitud en el superior. El grado de convencimiento del subordinado es central. El área de aceptación varía según la organización y la personalidad.",
      },
      {
        titulo: "Teoría del equilibrio (Barnard / Simon)",
        desc: "Balance entre contribuciones (esfuerzos y recursos aportados por los miembros) y compensaciones (alicientes recibidos). Si el balance es positivo, la organización crece y se desarrolla.",
      },
      {
        titulo: "Modelos de decisión (Miller y Starr)",
        desc: "Cuatro estados posibles: Certeza (resultados conocidos con exactitud), Riesgo (se pueden asignar probabilidades), Incertidumbre (no se pueden asignar probabilidades), Información parcial (alternativas desconocidas).",
      },
    ],
    principios: [
      "Toda organización es un SISTEMA DE TOMA DE DECISIONES (Simon)",
      "RACIONALIDAD LIMITADA: conocimiento parcial → objetivos satisfactorios, no óptimos",
      "HOMBRE ADMINISTRATIVO: reemplaza al homo economicus que maximizaba sin restricciones",
      "INFLUENCIA ORGANIZATIVA: la autoridad se ACEPTA, no se impone (Barnard)",
      "ÁREA DE ACEPTACIÓN: zona donde el subordinado acepta sin cuestionar (Barnard)",
      "EQUILIBRIO: balance contribuciones-compensaciones determina la participación",
      "Primer modelo integrador con rigor científico sobre el comportamiento organizacional",
    ],
    frasesClave: [
      { frase: "Racionalidad limitada", def: "El ser humano opera con conocimiento parcial y elige alternativas satisfactorias, no óptimas." },
      { frase: "Hombre administrativo", def: "Actúa con racionalidad limitada y busca objetivos satisfactorios (no óptimos). Opuesto al homo economicus." },
      { frase: "Influencia organizativa", def: "La autoridad no se impone: el subordinado la acepta cuando reconoce aptitud en el superior." },
      { frase: "Área de aceptación", def: "Zona dentro de la cual el subordinado acepta la influencia del superior sin cuestionarla." },
    ],
    fortalezas: [
      "Primer modelo integrador con rigor científico sobre el comportamiento organizacional.",
      "Primera preocupación por la semántica y el rigor metodológico en administración.",
      "Racionalidad limitada: concepto que revolucionó la economía y la psicología organizacional.",
      "Teoría de la decisión como disciplina fundamental y autónoma.",
    ],
    criticas: [
      "No logra el modelo integral completo: subdesarrolló la psicología del individuo.",
      "Influencia conductista de los años '40-'50 ya superada por la psicología moderna.",
      "Privilegió la sociología sobre la psicología en sus modelos explicativos.",
    ],
    examTips: [
      "SIMON: toda organización es un SISTEMA DE TOMA DE DECISIONES",
      "RACIONALIDAD LIMITADA: conocimiento parcial → objetivos SATISFACTORIOS (no óptimos)",
      "HOMBRE ADMINISTRATIVO vs. HOMO ECONOMICUS (que maximizaba sin restricciones)",
      "INFLUENCIA ORGANIZATIVA: la autoridad se ACEPTA, no se impone (Barnard)",
      "ÁREA DE ACEPTACIÓN: zona donde el subordinado acepta sin cuestionar",
      "Primer modelo integrador con rigor científico · Premio NOBEL DE ECONOMÍA 1978",
      "Modelos de decisión: CERTEZA → RIESGO → INCERTIDUMBRE → INFORMACIÓN PARCIAL",
    ],
  },

  /* ══════════════════════════════════════════════════════ SISTÉMICA */
  {
    id: "sistemica",
    nombre: "Teoría de los Sistemas",
    autoresCortos: "Bertalanffy / Boulding",
    periodo: "1950 – 1975",
    inicio: 1950, fin: 1975,
    fila: "integradora",
    color: "#0F766E",
    colorBg: "#0F766E18",
    colorBorder: "#0F766E40",
    hombre: "Componente activo de un sistema abierto",
    ejecentral: "Entrada → Proceso → Salida → Retroalimentación",
    fraseInsignia: "Las organizaciones son sistemas abiertos: interactúan con el ambiente, se adaptan al medio y compiten con otros sistemas.",
    contexto: [
      "Bertalanffy propone su Teoría General de los Sistemas para superar el reduccionismo: los fenómenos complejos no pueden explicarse por la suma de sus partes.",
      "El auge de las computadoras e informática exige un marco conceptual sistémico para las organizaciones. La Teoría de los Sistemas es la base conceptual de toda la informática empresarial.",
      "Las organizaciones resultan demasiado complejas para ser explicadas por modelos lineales. Se necesita una visión holística que considere la interdependencia de todas las partes.",
      "Se integran los aportes de las escuelas formales e informales bajo un marco conceptual único: la organización como sistema que conecta estructura, personas y entorno.",
    ],
    autores: [
      {
        nombre: "Ludwig von Bertalanffy",
        vida: "1901 – 1972",
        obra: "Teoría General de Sistemas (1968)",
        rol: "Fundador. Propuso un marco teórico integrador aplicable a todas las ciencias: biología, física, sociología y administración.",
      },
      {
        nombre: "Kenneth Boulding",
        vida: "1910 – 1993",
        obra: "General Systems Theory: The Skeleton of Science (1956)",
        rol: "Clasificó los sistemas en nueve niveles de complejidad creciente. Ubicó las organizaciones en el nivel 8 (sistemas sociales).",
      },
      {
        nombre: "Johnson, Kast, Hall, Buckley y Timms",
        vida: "",
        obra: "Aplicaciones de la TGS a la administración",
        rol: "Aplicaron los conceptos de la Teoría General de los Sistemas al análisis de las organizaciones empresariales.",
      },
    ],
    teorias: [
      {
        titulo: "Sistema abierto",
        desc: "Las organizaciones son sistemas abiertos: intercambian energía, materia e información con su entorno. Se adaptan al medio ambiente y compiten con otros sistemas. Un sistema cerrado no intercambia nada con el entorno.",
      },
      {
        titulo: "Parámetros del sistema",
        desc: "Los cinco parámetros que definen cualquier sistema: Entrada (inputs), Procesamiento, Salida (outputs), Retroalimentación y Ambiente. La retroalimentación permite la auto-corrección permanente.",
      },
      {
        titulo: "Homeostasis",
        desc: "Equilibrio dinámico entre las partes del sistema. Tendencia a adaptarse para mantener equilibrio interno frente a cambios externos del entorno. No es rigidez: es adaptación constante.",
      },
      {
        titulo: "Sinergia y entropía",
        desc: "Sinergia: el todo organizacional es mayor que la suma de sus partes. Entropía: tendencia natural al desorden y la desintegración. Los sistemas abiertos combaten la entropía con inputs constantes del entorno.",
      },
    ],
    principios: [
      "Las organizaciones son SISTEMAS ABIERTOS que interactúan con el ambiente",
      "HOMEOSTASIS = equilibrio dinámico entre las partes del sistema",
      "SINERGIA: el todo es mayor que la suma de las partes",
      "ENTROPÍA: tendencia al desorden que los sistemas abiertos combaten con inputs",
      "Parámetros: ENTRADA → PROCESAMIENTO → SALIDA → RETROALIMENTACIÓN + AMBIENTE",
      "Las organizaciones interactúan con el ambiente, se ADAPTAN y COMPITEN",
    ],
    frasesClave: [
      { frase: "Sistema abierto", def: "Intercambia energía, materia e información con su entorno. Las empresas son sistemas abiertos." },
      { frase: "Homeostasis", def: "Equilibrio dinámico entre las partes del sistema. Tendencia a adaptarse para mantener equilibrio interno." },
      { frase: "Sinergia", def: "El todo es mayor que la suma de las partes." },
      { frase: "Entropía", def: "Tendencia natural al desorden que los sistemas abiertos combaten con inputs del entorno." },
    ],
    fortalezas: [
      "Marco conceptual integrador que unifica las escuelas formales e informales.",
      "Base teórica de la informática y computación empresarial.",
      "Visión holística e interdependiente de la organización y su entorno.",
      "Permite pensar a la organización como un todo dinámico en constante interacción.",
    ],
    criticas: [
      "Alto nivel de abstracción: difícil de operacionalizar en la práctica organizacional.",
      "Riesgo de reducir la complejidad humana a un esquema mecánico de entradas y salidas.",
      "No siempre explica el comportamiento individual dentro del sistema.",
    ],
    examTips: [
      "Organizaciones = SISTEMAS ABIERTOS que interactúan con el ambiente",
      "HOMEOSTASIS = equilibrio dinámico entre partes del sistema (no rigidez: adaptación)",
      "Parámetros: ENTRADA → PROCESAMIENTO → SALIDA → RETROALIMENTACIÓN + AMBIENTE",
      "SINERGIA: el todo es mayor que la suma de las partes",
      "ENTROPÍA: tendencia al desorden que los sistemas abiertos combaten",
      "La TGS = base conceptual de la INFORMÁTICA y COMPUTACIÓN en las empresas",
    ],
  },
];

/* ─── PREGUNTAS ────────────────────────────────────────────────────────────── */
const PREGUNTAS = {
  facil: [
    { q: "La Escuela Clásica busca eficiencia y productividad.", r: true },
    { q: "Taylor estudia la relación hombre–máquina–producción.", r: true },
    { q: "Fayol fue el primero en identificar las funciones del gerente.", r: true },
    { q: "Las Escuelas Informales estudian máquinas, herramientas y métodos de trabajo.", r: false, a: "Las Formales estudian eso. Las Informales se centran en la parte humana." },
    { q: "En la Escuela Burocrática, el ser humano es un recurso obediente a los reglamentos.", r: true },
    { q: "Las necesidades de autorrealización están en la cima de la pirámide de Maslow.", r: true },
    { q: "El concepto de racionalidad limitada pertenece a la Teoría de la Organización.", r: true },
    { q: "Los experimentos Hawthorne se realizaron en la Western Electric de Chicago.", r: true },
    { q: "Fayol enunció 10 principios de administración.", r: false, a: "Fayol enunció 14 principios de administración." },
    { q: "Las organizaciones son sistemas abiertos que interactúan con el ambiente.", r: true },
  ],
  medio: [
    { q: "La Escuela Clásica se basa en el concepto de hombre administrativo.", r: false, a: "La Clásica ve al hombre como máquina de producción. El hombre administrativo es el concepto de Simon (Teoría de la Organización)." },
    { q: "Para Weber, el poder es la capacidad de inducir a otro a aceptar órdenes.", r: true },
    { q: "La Escuela Neoclásica respondió a la menor automatización producto de la Segunda Guerra Mundial.", r: false, a: "Fue la mayor automatización, no la menor." },
    { q: "La Teoría de la Organización es el primer desarrollo científico que se propone normalizar los procesos productivos.", r: false, a: "Eso corresponde a Taylor. La Teoría de la Organización es el primer modelo integrador con rigor científico sobre el comportamiento organizacional." },
    { q: "El grado de convencimiento de un subordinado está contemplado dentro del término influencia organizativa.", r: true },
    { q: "La Escuela Neoclásica busca responder a la tendencia de las organizaciones a ser plurifinalistas.", r: true },
    { q: "Mayo considera a los trabajadores como seres económicos que responden principalmente a incentivos salariales.", r: false, a: "Mayo descubrió que los trabajadores son seres sociales y racionales. Los incentivos económicos solos no alcanzan." },
    { q: "Simon consideraba que toda organización es un sistema de toma de decisiones.", r: true },
    { q: "El modelo burocrático de Weber es el primer intento de modelo integrador de control administrativo.", r: true },
    { q: "Fayol centró su estudio en el área industrial-fabril, igual que Taylor.", r: false, a: "Fayol estudió la administración general, aplicable a cualquier organización. Taylor se limitó al área fabril." },
    { q: "La Teoría Y de McGregor sostiene que el hombre es perezoso por naturaleza.", r: false, a: "Eso es la Teoría X. La Teoría Y tiene una visión positiva: el trabajo es natural para el hombre." },
    { q: "Las Escuelas Formales consideran al hombre como el elemento más importante de la empresa.", r: false, a: "Las Informales lo consideran el elemento más importante. Las Formales lo ven como un recurso." },
  ],
  dificil: [
    { q: "La diferencia entre Taylor y Fayol es que Taylor estudia el nivel operativo-fabril mientras que Fayol estudia la administración en todos los niveles y tipos de organizaciones.", r: true, a: "Correcto. Taylor: primera línea y método científico en la fábrica. Fayol: todos los gerentes, cualquier tipo de organización." },
    { q: "Según Barnard, la autoridad es impuesta por el superior y el subordinado no tiene opción de rechazarla.", r: false, a: "Para Barnard, la autoridad es influencia que el subordinado acepta cuando reconoce aptitud en el superior. El área de aceptación es variable." },
    { q: "El modelo burocrático de Weber y la Escuela Neoclásica comparten el carácter formal y la concepción autoritaria de la autoridad.", r: true, a: "Correcto. March y Simon señalan que Weber tiene más rasgos en común con los neoclásicos que con sus continuadores estructuralistas." },
    { q: "La homeostasis es el proceso por el cual un sistema absorbe energía del entorno para crecer.", r: false, a: "La homeostasis es el equilibrio dinámico entre las partes del sistema. Es adaptación para mantener estabilidad, no crecimiento." },
    { q: "Simon rechaza al homo economicus porque propone que los hombres maximizan dentro de sus limitaciones racionales.", r: false, a: "Simon rechaza la maximización en sí misma. El hombre administrativo busca objetivos satisfactorios, no maximiza aunque tenga restricciones." },
    { q: "Los neoclásicos proponen una metodología radicalmente diferente a la de los clásicos.", r: false, a: "Reivindican su filiación clásica. Solo adaptan los esquemas de Taylor y Fayol sin modificarlos sustancialmente." },
    { q: "La crítica de Simon a los principios neoclásicos es que son contradictorios, ambiguos y no pueden ser la base de una estructura científica.", r: true },
    { q: "Mayor área de aceptación (Barnard) implica menor autoridad efectiva del superior.", r: false, a: "Mayor área de aceptación significa que el subordinado acepta más órdenes sin cuestionar, lo que implica mayor influencia efectiva del superior." },
    { q: "La teoría del equilibrio (Barnard) establece que si las aportaciones de los miembros superan a los alicientes ofrecidos, la organización colapsa.", r: false, a: "Al contrario: si las aportaciones son suficientes para generar alicientes, la organización crece. El colapso ocurre cuando los alicientes no alcanzan para obtener nuevas aportaciones." },
    { q: "El Sistema Mayor del modelo burocrático está compuesto por la estructura de la empresa: puestos, niveles y jerarquías.", r: false, a: "Eso es el Sistema Menor. El Sistema Mayor es la autoridad legal: normas, reglamentos, leyes y ordenanzas." },
    { q: "Tanto la Escuela Clásica como la Burocrática ignoraron las variables de la conducta humana en sus modelos.", r: true, a: "Correcto. Ambas son formales y autoritarias. Weber no consideró al ser humano en su dimensión pensante-actuante." },
    { q: "Las organizaciones son sistemas cerrados que se autoabastecen y no necesitan interactuar con su entorno.", r: false, a: "Son sistemas abiertos: interactúan con el ambiente, se adaptan al medio y compiten con otros sistemas." },
  ],
};

/* ─── COMPONENTES BASE ─────────────────────────────────────────────────────── */
function TituloSeccion({ children }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <p style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#D4A843", margin: 0, fontFamily: "sans-serif", fontWeight: 600 }}>{children}</p>
      <div style={{ height: 1, background: "linear-gradient(to right, #D4A84355, transparent)", marginTop: 4 }} />
    </div>
  );
}

function Etiqueta({ children, color }) {
  return (
    <span style={{ background: color + "22", color, border: `1px solid ${color}44`, padding: "2px 8px", borderRadius: 4, fontSize: 11, fontFamily: "sans-serif", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase" }}>
      {children}
    </span>
  );
}

/* ─── LÍNEA DE TIEMPO ──────────────────────────────────────────────────────── */
function LineaDeTiempo({ alSeleccionarEscuela }) {
  const anioMin = 1895, anioMax = 1982;
  const pct = y => ((y - anioMin) / (anioMax - anioMin)) * 100;
  const anios = [1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980];

  const grupos = [
    {
      etiqueta: "FORMALES",
      color: "#4A9EFF",
      descripcion: "El hombre = recurso",
      escuelas: SCHOOLS.filter(s => s.fila === "formal"),
    },
    {
      etiqueta: "INTEGRADORAS",
      color: "#A374FF",
      descripcion: "Unen formal e informal",
      escuelas: SCHOOLS.filter(s => s.fila === "integradora"),
    },
    {
      etiqueta: "INFORMALES",
      color: "#3DBF72",
      descripcion: "El hombre = lo más importante",
      escuelas: SCHOOLS.filter(s => s.fila === "informal"),
    },
  ];

  const FilaEscuela = ({ escuela, esBorde }) => {
    const izq = pct(escuela.inicio);
    const ancho = pct(escuela.fin) - pct(escuela.inicio);
    return (
      <div style={{
        display: "flex", alignItems: "center", gap: 0,
        borderTop: esBorde ? "1px dashed #A374FF22" : "none",
        paddingTop: esBorde ? 4 : 0,
        marginBottom: 5,
      }}>
        {/* Nombre a la izquierda */}
        <div style={{ width: 170, flexShrink: 0, paddingRight: 10 }}>
          <button
            onClick={() => alSeleccionarEscuela(escuela.id)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              textAlign: "right", width: "100%", padding: 0,
              fontFamily: "sans-serif",
            }}
          >
            <p style={{ margin: 0, fontSize: 11, color: escuela.color, fontWeight: 600, lineHeight: 1.3 }}>
              {escuela.nombre}
            </p>
            <p style={{ margin: 0, fontSize: 10, color: "#404860" }}>{escuela.autoresCortos}</p>
          </button>
        </div>

        {/* Barra en el eje de tiempo */}
        <div style={{ flex: 1, position: "relative", height: 26 }}>
          {/* Línea guía de fondo */}
          <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: "#1E2330" }} />
          {/* Barra coloreada */}
          <div style={{ position: "absolute", left: `${izq}%`, width: `${ancho}%`, top: 0, height: "100%" }}>
            <button
              onClick={() => alSeleccionarEscuela(escuela.id)}
              title={`${escuela.nombre} · ${escuela.periodo}`}
              style={{
                width: "100%", height: "100%",
                background: escuela.color,
                border: `1px solid ${escuela.color}CC`,
                borderRadius: 4, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 10, fontFamily: "sans-serif", fontWeight: 600,
                color: "#fff", overflow: "hidden", padding: "0 6px",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={e => { e.currentTarget.style.filter = "brightness(1.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.filter = ""; }}
            >
              {escuela.periodo}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ background: "#111318", border: "1px solid #1E2330", borderRadius: 8, padding: "1rem 1.25rem", marginBottom: "1rem" }}>
      {/* Leyenda */}
      <div style={{ display: "flex", gap: 16, marginBottom: 14, flexWrap: "wrap" }}>
        {grupos.map(g => (
          <div key={g.etiqueta} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: g.color }} />
            <span style={{ fontSize: 11, color: "#8892A4", fontFamily: "sans-serif" }}>
              <strong style={{ color: g.color }}>{g.etiqueta}</strong> — {g.descripcion}
            </span>
          </div>
        ))}
      </div>

      {/* Diagrama: nombre a la izquierda + barra a la derecha */}
      <div>
        {grupos.map((grupo, gi) => (
          <div key={grupo.etiqueta} style={{
            marginBottom: gi < grupos.length - 1 ? 10 : 0,
            paddingBottom: gi < grupos.length - 1 ? 10 : 0,
            borderBottom: gi < grupos.length - 1 ? `1px solid ${grupo.color}22` : "none",
          }}>
            {/* Etiqueta del grupo */}
            <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 6 }}>
              <div style={{ width: 170, flexShrink: 0, paddingRight: 10, textAlign: "right" }}>
                <span style={{
                  fontSize: 9, color: grupo.color, fontFamily: "sans-serif",
                  fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase",
                }}>{grupo.etiqueta}</span>
              </div>
              <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, ${grupo.color}33, transparent)` }} />
            </div>

            {/* Una fila por escuela */}
            {grupo.escuelas.map((escuela, ei) => (
              <FilaEscuela
                key={escuela.id}
                escuela={escuela}
                esBorde={gi === 1 && ei === 0}
              />
            ))}
          </div>
        ))}

        {/* Eje de años */}
        <div style={{ display: "flex", gap: 0, marginTop: 6, paddingLeft: 170 }}>
          <div style={{ flex: 1, position: "relative", height: 18, borderTop: "1px solid #1E2330" }}>
            {anios.map(y => (
              <span key={y} style={{
                position: "absolute", left: `${pct(y)}%`,
                transform: "translateX(-50%)", fontSize: 10,
                color: "#404860", fontFamily: "sans-serif", top: 4,
              }}>{y}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── TABLA COMPARATIVA ────────────────────────────────────────────────────── */
function TablaComparativa() {
  const [popup, setPopup] = useState(null);

  const filas = [
    { clave: "tipo", etiqueta: "Tipo de escuela", fn: s => s.fila === "formal" ? "Formal" : s.fila === "informal" ? "Informal" : "Integradora" },
    { clave: "periodo", etiqueta: "Período", fn: s => s.periodo },
    { clave: "hombre", etiqueta: "Visión del hombre", fn: s => s.hombre },
    { clave: "eje", etiqueta: "Eje central", fn: s => s.ejecentral },
    { clave: "autores", etiqueta: "Autores principales", fn: s => s.autoresCortos },
    { clave: "frase", etiqueta: "Concepto definitorio", fn: s => s.frasesClave[0]?.frase || "" },
  ];

  const datosPopup = {
    tipo: s => ({ titulo: s.fila === "formal" ? "Escuela Formal" : s.fila === "informal" ? "Escuela Informal" : "Escuela Integradora", cuerpo: s.fila === "formal" ? "Se enfoca en la estructura, normas y métodos de trabajo. El hombre es considerado un mero recurso. No considera la dimensión humana informal." : s.fila === "informal" ? "Se centra en la parte humana de la organización. El hombre es el elemento más importante de la empresa. Estudia el comportamiento, la motivación y los grupos." : "Integra los aportes de las escuelas formales e informales bajo un marco científico o sistémico. Reconoce tanto la dimensión estructural como la humana." }),
    hombre: s => ({ titulo: "Visión del hombre: " + s.hombre, cuerpo: s.id === "clasica" ? "Taylor: el obrero es un engranaje de la máquina productiva. Fayol: el hombre es un recurso que debe ser dirigido mediante principios y funciones administrativas." : s.id === "neoclasica" ? "Igual que los clásicos: el hombre es un recurso dirigible. Los neoclásicos no incorporan la dimensión humana informal." : s.id === "burocratica" ? "El ser humano es simplemente un recurso. Debe ser obediente a los reglamentos. El cargo manda, no la persona: impersonalidad total." : s.id === "rrhumanas" ? "Mayo descubrió que los trabajadores son seres sociales y racionales. Los incentivos económicos solos resultan insuficientes." : s.id === "sociopsico" ? "Maslow: las necesidades humanas están ordenadas jerárquicamente. La autorrealización en la cima. Maslow y McGregor profundizan en la motivación individual." : s.id === "organizacion" ? "Simon reemplaza al homo economicus por el hombre administrativo: actúa con racionalidad limitada y busca objetivos satisfactorios, no óptimos." : "El hombre es un componente activo del sistema organizacional. La homeostasis mantiene el equilibrio. La sinergia hace que el todo supere a la suma de sus partes." }),
    frase: s => ({ titulo: s.frasesClave[0]?.frase, cuerpo: s.frasesClave[0]?.def + " — " + s.fraseInsignia }),
  };

  return (
    <div style={{ background: "#111318", border: "1px solid #1E2330", borderRadius: 8, padding: "1rem 1.25rem", marginBottom: "1rem" }}>
      <p style={{ fontSize: 12, color: "#8892A4", fontFamily: "sans-serif", marginBottom: 12 }}>
        Las celdas con punto coloreado tienen información adicional. Hacé clic para ver el detalle.
      </p>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11, fontFamily: "sans-serif" }}>
          <thead>
            <tr>
              <th style={{ padding: "8px 8px", textAlign: "left", color: "#D4A843", borderBottom: "1px solid #1E2330", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", whiteSpace: "nowrap", minWidth: 100 }}>Aspecto</th>
              {SCHOOLS.map(s => (
                <th key={s.id} style={{ padding: "8px 6px", textAlign: "center", color: s.color, borderBottom: `1px solid ${s.colorBorder}`, fontSize: 10, whiteSpace: "nowrap", minWidth: 90 }}>
                  {s.nombre.replace("Escuela ", "").replace("Teoría de la ", "T. ").replace(" de la Organización", " Org.").replace("Sociología y Psicología", "Soc. y Psic.")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map((fila) => (
              <tr key={fila.clave} style={{ borderBottom: "1px solid #1E2330" }}>
                <td style={{ padding: "8px 8px", color: "#D4A843", fontWeight: 600, whiteSpace: "nowrap", fontSize: 11 }}>{fila.etiqueta}</td>
                {SCHOOLS.map(s => {
                  const tienePopup = !!datosPopup[fila.clave];
                  const valor = fila.fn(s);
                  return (
                    <td key={s.id}
                      onClick={() => tienePopup && setPopup({ ...datosPopup[fila.clave](s), colorEscuela: s.color, nombreEscuela: s.nombre })}
                      style={{ padding: "8px 6px", textAlign: "center", color: "#8892A4", fontSize: 10, cursor: tienePopup ? "pointer" : "default", borderRadius: 4, transition: "background 0.15s" }}
                      onMouseEnter={e => tienePopup && (e.currentTarget.style.background = s.colorBg)}
                      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                    >
                      {valor}
                      {tienePopup && <span style={{ color: s.color, marginLeft: 3, fontSize: 8 }}>●</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {popup && (
        <div onClick={() => setPopup(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#181C24", border: `1px solid ${popup.colorEscuela}55`, borderRadius: 10, padding: "1.25rem 1.5rem", maxWidth: 460, width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div>
                <p style={{ fontSize: 10, color: popup.colorEscuela, fontFamily: "sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", margin: "0 0 4px" }}>{popup.nombreEscuela}</p>
                <h3 style={{ fontSize: 16, color: "#E8EAF0", margin: 0, fontWeight: 500 }}>{popup.titulo}</h3>
              </div>
              <button onClick={() => setPopup(null)} style={{ background: "none", border: "none", color: "#404860", cursor: "pointer", fontSize: 18, padding: 4 }}>✕</button>
            </div>
            <p style={{ fontSize: 13, color: "#8892A4", lineHeight: 1.75, fontFamily: "sans-serif", margin: 0 }}>{popup.cuerpo}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── PRÁCTICA ─────────────────────────────────────────────────────────────── */
function Practica() {
  const [nivel, setNivel] = useState("facil");
  const [respuestas, setRespuestas] = useState({});
  const [puntaje, setPuntaje] = useState(null);
  const preguntas = PREGUNTAS[nivel];
  const todasRespondidas = Object.keys(respuestas).length === preguntas.length;

  const cambiarNivel = n => { setNivel(n); setRespuestas({}); setPuntaje(null); };
  const responder = (i, v) => { if (puntaje === null) setRespuestas(p => ({ ...p, [i]: v })); };
  const calcularPuntaje = () => { let c = 0; preguntas.forEach((q, i) => { if (respuestas[i] === q.r) c++; }); setPuntaje(c); };
  const reiniciar = () => { setRespuestas({}); setPuntaje(null); };

  const niveles = [
    { id: "facil", etiqueta: "Nivel fácil", descripcion: "Conceptos directos e identificación básica", color: "#059669", cantidad: PREGUNTAS.facil.length },
    { id: "medio", etiqueta: "Nivel medio", descripcion: "Confusiones entre escuelas — estilo parcial UNSAM", color: "#D97706", cantidad: PREGUNTAS.medio.length },
    { id: "dificil", etiqueta: "Nivel difícil", descripcion: "Distinciones finas y conceptos profundos", color: "#DC2626", cantidad: PREGUNTAS.dificil.length },
  ];

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 16 }}>
        {niveles.map(n => (
          <button key={n.id} onClick={() => cambiarNivel(n.id)} style={{
            background: nivel === n.id ? n.color + "22" : "#111318",
            border: `1px solid ${nivel === n.id ? n.color : "#1E2330"}`,
            borderRadius: 6, padding: "10px 8px", cursor: "pointer", textAlign: "center", fontFamily: "sans-serif",
          }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: nivel === n.id ? n.color : "#8892A4", margin: "0 0 3px" }}>{n.etiqueta}</p>
            <p style={{ fontSize: 10, color: "#404860", margin: "0 0 4px", lineHeight: 1.4 }}>{n.descripcion}</p>
            <p style={{ fontSize: 10, color: n.color, margin: 0 }}>{n.cantidad} preguntas</p>
          </button>
        ))}
      </div>

      {puntaje !== null && (
        <div style={{
          background: puntaje / preguntas.length >= 0.8 ? "#05966918" : puntaje / preguntas.length >= 0.6 ? "#D9770618" : "#DC262618",
          border: `1px solid ${puntaje / preguntas.length >= 0.8 ? "#05966940" : puntaje / preguntas.length >= 0.6 ? "#D9770640" : "#DC262640"}`,
          borderRadius: 8, padding: "1rem", marginBottom: 16, textAlign: "center"
        }}>
          <p style={{ fontSize: 30, fontWeight: 600, color: puntaje / preguntas.length >= 0.8 ? "#059669" : puntaje / preguntas.length >= 0.6 ? "#D97706" : "#DC2626", margin: "0 0 4px" }}>{puntaje}/{preguntas.length}</p>
          <p style={{ fontSize: 13, color: "#8892A4", fontFamily: "sans-serif", margin: "0 0 10px" }}>
            {puntaje / preguntas.length >= 0.8 ? "Excelente resultado" : puntaje / preguntas.length >= 0.6 ? "Buen resultado — seguí repasando" : "Repasá los conceptos marcados en rojo"}
          </p>
          <button onClick={reiniciar} style={{ background: "#111318", border: "1px solid #1E2330", color: "#8892A4", padding: "6px 16px", borderRadius: 4, cursor: "pointer", fontSize: 12, fontFamily: "sans-serif" }}>Intentar de nuevo</button>
        </div>
      )}

      <div style={{ display: "grid", gap: 8 }}>
        {preguntas.map((p, i) => {
          const resp = respuestas[i]; const respondida = resp !== undefined; const correcta = resp === p.r; const revelada = puntaje !== null;
          return (
            <div key={i} style={{
              background: "#111318",
              border: `1px solid ${revelada ? (correcta ? "#05966940" : "#DC262640") : "#1E2330"}`,
              borderLeft: revelada ? `3px solid ${correcta ? "#059669" : "#DC2626"}` : "3px solid #1E2330",
              borderRadius: 6, padding: "12px 14px"
            }}>
              <p style={{ fontSize: 13, color: "#E8EAF0", lineHeight: 1.6, fontFamily: "sans-serif", margin: "0 0 10px" }}>
                <span style={{ color: "#404860", marginRight: 8, fontSize: 11 }}>{i + 1}.</span>{p.q}
              </p>
              <div style={{ display: "flex", gap: 8, marginBottom: revelada && !correcta && p.a ? 10 : 0 }}>
                {[true, false].map(v => (
                  <button key={String(v)} onClick={() => responder(i, v)} style={{
                    background: resp === v ? (v ? "#05966922" : "#DC262622") : "#181C24",
                    border: `1px solid ${revelada && v === p.r ? "#059669" : resp === v ? (v ? "#059669" : "#DC2626") : "#1E2330"}`,
                    color: resp === v ? (v ? "#059669" : "#DC2626") : "#8892A4",
                    padding: "5px 14px", borderRadius: 4,
                    cursor: puntaje === null ? "pointer" : "default",
                    fontSize: 12, fontFamily: "sans-serif"
                  }}>{v ? "Verdadero" : "Falso"}</button>
                ))}
              </div>
              {revelada && !correcta && p.a && (
                <div style={{ background: "#DC262612", border: "1px solid #DC262640", borderRadius: 4, padding: "7px 10px" }}>
                  <p style={{ fontSize: 12, color: "#F07070", fontFamily: "sans-serif", margin: 0, lineHeight: 1.6 }}>Corrección: {p.a}</p>
                </div>
              )}
              {revelada && correcta && (
                <div style={{ background: "#05966912", border: "1px solid #05966940", borderRadius: 4, padding: "5px 10px" }}>
                  <p style={{ fontSize: 12, color: "#059669", margin: 0 }}>Correcto</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {puntaje === null && (
        <button onClick={calcularPuntaje} disabled={!todasRespondidas} style={{
          width: "100%", marginTop: 12, padding: "12px",
          background: todasRespondidas ? "#D4A843" : "#181C24",
          border: `1px solid ${todasRespondidas ? "#D4A843" : "#1E2330"}`,
          color: todasRespondidas ? "#0A0C10" : "#404860",
          borderRadius: 6, cursor: todasRespondidas ? "pointer" : "not-allowed",
          fontSize: 13, fontFamily: "sans-serif", fontWeight: 600
        }}>
          {todasRespondidas ? "Ver resultados" : `Respondé todas las preguntas (${Object.keys(respuestas).length}/${preguntas.length})`}
        </button>
      )}
    </div>
  );
}

/* ─── DETALLE DE ESCUELA ────────────────────────────────────────────────────── */
function DetalleEscuela({ escuela, alVolver }) {
  const [pestana, setPestana] = useState("contexto");
  const pestanas = [
    { id: "contexto", etiqueta: "Contexto histórico" },
    { id: "autores", etiqueta: "Autores" },
    { id: "teorias", etiqueta: "Teorías" },
    { id: "principios", etiqueta: "Principios" },
    { id: "balance", etiqueta: "Fortalezas y críticas" },
    { id: "examen", etiqueta: "Para el examen" },
  ];

  const resaltarPalabrasClave = texto => {
    const partes = texto.split(/([A-ZÁÉÍÓÚÑ][A-ZÁÉÍÓÚÑ\s/–→]+[A-ZÁÉÍÓÚÑ])/);
    return partes.map((parte, i) =>
      /^[A-ZÁÉÍÓÚÑ][A-ZÁÉÍÓÚÑ\s/–→]+[A-ZÁÉÍÓÚÑ]$/.test(parte.trim()) && parte.trim().length > 2
        ? <span key={i} style={{ background: "#D4A84322", color: "#D4A843", borderBottom: "1px solid #D4A84388", padding: "0 2px", borderRadius: 2, fontWeight: 600 }}>{parte}</span>
        : <span key={i}>{parte}</span>
    );
  };

  return (
    <div>
      <button onClick={alVolver} style={{ background: "none", border: "1px solid #1E2330", color: "#8892A4", padding: "5px 12px", borderRadius: 4, cursor: "pointer", fontSize: 12, fontFamily: "sans-serif", marginBottom: 16 }}>
        ← Volver al inicio
      </button>

      {/* Encabezado */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14, flexWrap: "wrap", marginBottom: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
              <Etiqueta color={escuela.fila === "formal" ? "#4A9EFF" : escuela.fila === "informal" ? "#3DBF72" : "#A374FF"}>
                {escuela.fila === "formal" ? "Escuela Formal" : escuela.fila === "informal" ? "Escuela Informal" : "Escuela Integradora"}
              </Etiqueta>
              <Etiqueta color="#D4A843">{escuela.periodo}</Etiqueta>
            </div>
            <h1 style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)", color: "#E8EAF0", margin: "0 0 6px", fontWeight: 400 }}>{escuela.nombre}</h1>
            <p style={{ fontSize: 13, color: escuela.color, margin: 0, fontFamily: "sans-serif" }}>{escuela.autoresCortos}</p>
          </div>
        </div>

        <div style={{ background: escuela.colorBg, border: `1px solid ${escuela.colorBorder}`, borderLeft: `3px solid ${escuela.color}`, borderRadius: "0 6px 6px 0", padding: "10px 14px", marginBottom: 12 }}>
          <p style={{ fontSize: 10, color: escuela.color, fontFamily: "sans-serif", textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 4px" }}>Frase del profesor</p>
          <p style={{ fontSize: 13, color: "#E8EAF0", margin: 0, fontFamily: "sans-serif", fontStyle: "italic", lineHeight: 1.6 }}>{escuela.fraseInsignia}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 8 }}>
          <div style={{ background: "#111318", border: "1px solid #1E2330", borderLeft: `3px solid ${escuela.color}`, borderRadius: "0 6px 6px 0", padding: "10px 12px" }}>
            <p style={{ fontSize: 10, color: escuela.color, fontFamily: "sans-serif", textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 4px" }}>Visión del hombre</p>
            <p style={{ fontSize: 13, color: "#E8EAF0", margin: 0 }}>{escuela.hombre}</p>
          </div>
          <div style={{ background: "#111318", border: "1px solid #1E2330", borderLeft: `3px solid ${escuela.color}`, borderRadius: "0 6px 6px 0", padding: "10px 12px" }}>
            <p style={{ fontSize: 10, color: escuela.color, fontFamily: "sans-serif", textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 4px" }}>Eje central</p>
            <p style={{ fontSize: 13, color: "#E8EAF0", margin: 0, fontFamily: "monospace" }}>{escuela.ejecentral}</p>
          </div>
        </div>
      </div>

      {/* Pestañas */}
      <div style={{ display: "flex", borderBottom: "1px solid #1E2330", marginBottom: 16, overflowX: "auto" }}>
        {pestanas.map(p => (
          <button key={p.id} onClick={() => setPestana(p.id)} style={{
            background: "none", border: "none",
            borderBottom: pestana === p.id ? `2px solid ${escuela.color}` : "2px solid transparent",
            color: pestana === p.id ? escuela.color : "#404860",
            padding: "8px 12px", cursor: "pointer", fontSize: 12,
            fontFamily: "sans-serif", whiteSpace: "nowrap",
            fontWeight: pestana === p.id ? 600 : 400,
          }}>{p.etiqueta}</button>
        ))}
      </div>

      {/* Contenido: CONTEXTO */}
      {pestana === "contexto" && (
        <div>
          <TituloSeccion>Contexto histórico</TituloSeccion>
          {escuela.contexto.map((c, i) => (
            <div key={i} style={{ display: "flex", gap: 12, background: "#111318", border: "1px solid #1E2330", borderRadius: 6, padding: "12px 14px", marginBottom: 8 }}>
              <span style={{ color: escuela.color, flexShrink: 0, fontFamily: "sans-serif", fontSize: 12, marginTop: 2, fontWeight: 600 }}>{i + 1}.</span>
              <p style={{ margin: 0, fontSize: 13, color: "#8892A4", lineHeight: 1.7, fontFamily: "sans-serif" }}>{c}</p>
            </div>
          ))}
        </div>
      )}

      {/* Contenido: AUTORES */}
      {pestana === "autores" && (
        <div>
          <TituloSeccion>Autores y obras principales</TituloSeccion>
          {escuela.autores.map((a, i) => (
            <div key={i} style={{ background: "#111318", border: "1px solid #1E2330", borderLeft: `3px solid ${escuela.color}`, borderRadius: "0 6px 6px 0", padding: "12px 14px", marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4, marginBottom: 4 }}>
                <p style={{ fontSize: 14, fontWeight: 500, color: "#E8EAF0", margin: 0 }}>{a.nombre}</p>
                {a.vida && <span style={{ fontSize: 11, color: "#404860", fontFamily: "sans-serif" }}>{a.vida}</span>}
              </div>
              <p style={{ fontSize: 12, color: escuela.color, margin: "0 0 6px", fontFamily: "sans-serif", fontStyle: "italic" }}>{a.obra}</p>
              <p style={{ fontSize: 12, color: "#8892A4", margin: 0, fontFamily: "sans-serif", lineHeight: 1.6 }}>{a.rol}</p>
            </div>
          ))}
        </div>
      )}

      {/* Contenido: TEORÍAS */}
      {pestana === "teorias" && (
        <div>
          <TituloSeccion>Teorías centrales</TituloSeccion>
          {escuela.teorias.map((t, i) => (
            <div key={i} style={{ background: "#111318", border: "1px solid #1E2330", borderRadius: 6, padding: "12px 14px", marginBottom: 10 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: escuela.color, margin: "0 0 8px" }}>◆ {t.titulo}</p>
              <p style={{ fontSize: 13, color: "#8892A4", margin: 0, lineHeight: 1.7, fontFamily: "sans-serif" }}>{t.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* Contenido: PRINCIPIOS */}
      {pestana === "principios" && (
        <div>
          <TituloSeccion>Principios e ideas clave</TituloSeccion>
          <div style={{ marginBottom: 20 }}>
            {escuela.principios.map((p, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                <span style={{ color: escuela.color, flexShrink: 0, fontSize: 12, marginTop: 2 }}>→</span>
                <p style={{ margin: 0, fontSize: 13, color: "#E8EAF0", fontFamily: "sans-serif", lineHeight: 1.6 }}>{p}</p>
              </div>
            ))}
          </div>
          <TituloSeccion>Frases y conceptos definitivos</TituloSeccion>
          {escuela.frasesClave.map((f, i) => (
            <div key={i} style={{ background: escuela.colorBg, border: `1px solid ${escuela.colorBorder}`, borderRadius: 6, padding: "10px 14px", marginBottom: 8 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: escuela.color, margin: "0 0 5px" }}>"{f.frase}"</p>
              <p style={{ fontSize: 12, color: "#8892A4", margin: 0, fontFamily: "sans-serif", lineHeight: 1.6 }}>{f.def}</p>
            </div>
          ))}
        </div>
      )}

      {/* Contenido: BALANCE */}
      {pestana === "balance" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          <div>
            <TituloSeccion>Fortalezas y contribuciones</TituloSeccion>
            {escuela.fortalezas.map((f, i) => (
              <div key={i} style={{ display: "flex", gap: 8, background: "#05966912", border: "1px solid #05966940", borderRadius: 4, padding: "9px 11px", marginBottom: 6 }}>
                <span style={{ color: "#059669", flexShrink: 0 }}>✓</span>
                <p style={{ margin: 0, fontSize: 12, color: "#5EC890", fontFamily: "sans-serif", lineHeight: 1.6 }}>{f}</p>
              </div>
            ))}
          </div>
          <div>
            <TituloSeccion>Críticas y limitaciones</TituloSeccion>
            {escuela.criticas.map((c, i) => (
              <div key={i} style={{ display: "flex", gap: 8, background: "#DC262612", border: "1px solid #DC262640", borderRadius: 4, padding: "9px 11px", marginBottom: 6 }}>
                <span style={{ color: "#DC2626", flexShrink: 0 }}>✗</span>
                <p style={{ margin: 0, fontSize: 12, color: "#F07070", fontFamily: "sans-serif", lineHeight: 1.6 }}>{c}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contenido: EXAMEN */}
      {pestana === "examen" && (
        <div>
          <TituloSeccion>Frases clave para el examen</TituloSeccion>
          <p style={{ fontSize: 12, color: "#8892A4", fontFamily: "sans-serif", marginBottom: 14, lineHeight: 1.6 }}>
            Estas son las frases que usa el profesor en los "Complete la frase" y "Verdadero o Falso". Las palabras en dorado son las que van en los blancos.
          </p>
          {escuela.examTips.map((tip, i) => (
            <div key={i} style={{ display: "flex", gap: 10, background: "#D4A84310", border: "1px solid #D4A84330", borderLeft: "3px solid #D4A843", borderRadius: "0 6px 6px 0", padding: "10px 12px", marginBottom: 6 }}>
              <span style={{ color: "#D4A843", flexShrink: 0, fontSize: 11, fontFamily: "sans-serif" }}>{i + 1}.</span>
              <p style={{ margin: 0, fontSize: 13, color: "#E8EAF0", fontFamily: "sans-serif", lineHeight: 1.65 }}>
                {resaltarPalabrasClave(tip)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── INICIO ────────────────────────────────────────────────────────────────── */
function Inicio({ alSeleccionarEscuela }) {
  const [vistaActiva, setVistaActiva] = useState(null);

  return (
    <div>
      {/* Línea de tiempo */}
      <div style={{ marginBottom: 20 }}>
        <p style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#D4A843", marginBottom: 10, fontFamily: "sans-serif", fontWeight: 600 }}>
          Evolución cronológica · 1900 – 1975
        </p>
        <LineaDeTiempo alSeleccionarEscuela={alSeleccionarEscuela} />
      </div>

      {/* Botones de acceso */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        <button onClick={() => setVistaActiva(vistaActiva === "comparativa" ? null : "comparativa")} style={{
          background: vistaActiva === "comparativa" ? "#1D4ED818" : "#111318",
          border: `1px solid ${vistaActiva === "comparativa" ? "#1D4ED8" : "#1E2330"}`,
          borderRadius: 8, padding: "14px 16px", cursor: "pointer", textAlign: "left", fontFamily: "sans-serif"
        }}>
          <p style={{ fontSize: 20, margin: "0 0 6px" }}>⚖</p>
          <p style={{ fontSize: 14, fontWeight: 600, color: vistaActiva === "comparativa" ? "#1D4ED8" : "#E8EAF0", margin: "0 0 4px" }}>Tabla comparativa interactiva</p>
          <p style={{ fontSize: 11, color: "#8892A4", margin: 0, lineHeight: 1.5 }}>Comparación lado a lado de todas las escuelas. Hacé clic en las celdas para ver información adicional.</p>
        </button>
        <button onClick={() => setVistaActiva(vistaActiva === "practica" ? null : "practica")} style={{
          background: vistaActiva === "practica" ? "#05966918" : "#111318",
          border: `1px solid ${vistaActiva === "practica" ? "#059669" : "#1E2330"}`,
          borderRadius: 8, padding: "14px 16px", cursor: "pointer", textAlign: "left", fontFamily: "sans-serif"
        }}>
          <p style={{ fontSize: 20, margin: "0 0 6px" }}>✏</p>
          <p style={{ fontSize: 14, fontWeight: 600, color: vistaActiva === "practica" ? "#059669" : "#E8EAF0", margin: "0 0 4px" }}>Práctica de examen</p>
          <p style={{ fontSize: 11, color: "#8892A4", margin: 0, lineHeight: 1.5 }}>Nivel fácil, medio y difícil. Verdadero y Falso al estilo del parcial de UNSAM con corrección inmediata.</p>
        </button>
      </div>

      {vistaActiva === "comparativa" && (
        <div>
          <TituloSeccion>Tabla comparativa interactiva</TituloSeccion>
          <TablaComparativa />
        </div>
      )}

      {vistaActiva === "practica" && (
        <div>
          <TituloSeccion>Práctica de examen — tres niveles</TituloSeccion>
          <Practica />
        </div>
      )}

      {!vistaActiva && (
        <div>
          <TituloSeccion>Escuelas — acceso directo al detalle completo</TituloSeccion>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 8 }}>
            {SCHOOLS.map(s => (
              <button key={s.id} onClick={() => alSeleccionarEscuela(s.id)}
                style={{ background: "#111318", border: "1px solid #1E2330", borderLeft: `3px solid ${s.color}`, borderRadius: "0 6px 6px 0", padding: "12px 14px", cursor: "pointer", textAlign: "left", fontFamily: "sans-serif" }}
                onMouseEnter={e => e.currentTarget.style.background = s.colorBg}
                onMouseLeave={e => e.currentTarget.style.background = "#111318"}
              >
                <p style={{ fontSize: 13, fontWeight: 600, color: s.color, margin: "0 0 3px" }}>{s.nombre}</p>
                <p style={{ fontSize: 11, color: "#8892A4", margin: "0 0 4px" }}>{s.autoresCortos}</p>
                <p style={{ fontSize: 10, color: "#404860", margin: 0 }}>{s.periodo}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── APP ───────────────────────────────────────────────────────────────────── */
export default function App() {
  const [escuelaSeleccionada, setEscuelaSeleccionada] = useState(null);
  const escuela = SCHOOLS.find(s => s.id === escuelaSeleccionada);

  return (
    <div style={{ background: "#0A0C10", minHeight: "100vh", color: "#E8EAF0", fontFamily: "'Georgia', serif" }}>
      <nav style={{ background: "#111318", borderBottom: "1px solid #1E2330", padding: "0 16px", display: "flex", alignItems: "center", gap: 8, position: "sticky", top: 0, zIndex: 50 }}>
        <button onClick={() => setEscuelaSeleccionada(null)} style={{ background: "none", border: "none", color: "#D4A843", fontFamily: "sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer", padding: "10px 0", letterSpacing: "0.04em" }}>
          Administración 1
        </button>
        {escuelaSeleccionada && escuela && (
          <>
            <span style={{ color: "#1E2330", fontSize: 16 }}>/</span>
            <span style={{ fontSize: 12, color: escuela.color, fontFamily: "sans-serif" }}>{escuela.nombre}</span>
          </>
        )}
        <div style={{ marginLeft: "auto" }}>
          <span style={{ fontSize: 10, color: "#404860", fontFamily: "sans-serif" }}>UNSAM · Primer Parcial</span>
        </div>
      </nav>

      <div style={{ maxWidth: 920, margin: "0 auto", padding: "1.25rem 1rem 3rem" }}>
        {escuelaSeleccionada && escuela
          ? <DetalleEscuela escuela={escuela} alVolver={() => setEscuelaSeleccionada(null)} />
          : <Inicio alSeleccionarEscuela={setEscuelaSeleccionada} />
        }
      </div>
    </div>
  );
}