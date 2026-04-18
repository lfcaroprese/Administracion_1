import { useState } from "react";

const C = {
  bg:"#0D1117",surface:"#161B22",surface2:"#1C2128",border:"#21262D",
  gold:"#E3A84E",goldDim:"#E3A84E33",goldFaint:"#E3A84E11",
  blue:"#58A6FF",green:"#3FB950",red:"#F85149",
  orange:"#E3763F",purple:"#BC8CFF",teal:"#39D353",pink:"#FF7B72",
  text:"#E6EDF3",textMid:"#8B949E",textDim:"#484F58",
  kw:"#FFD700",kwBg:"#FFD70022",
};

function KW({children}){return(<span style={{background:C.kwBg,color:C.kw,borderBottom:`1px solid ${C.kw}88`,padding:"0 3px",borderRadius:"2px",fontWeight:"600"}}>{children}</span>);}
function Tag({children,color}){return(<span style={{background:`${color}22`,color,border:`1px solid ${color}55`,padding:"1px 7px",borderRadius:"3px",fontSize:"0.62rem",fontFamily:"sans-serif",letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:"600"}}>{children}</span>);}
function SH({children}){return(<div style={{marginBottom:"1rem"}}><h2 style={{margin:0,fontSize:"0.6rem",letterSpacing:"0.28em",textTransform:"uppercase",color:C.gold,fontFamily:"sans-serif",fontWeight:"600"}}>{children}</h2><div style={{height:"1px",background:`linear-gradient(to right,${C.gold}55,transparent)`,marginTop:"0.3rem"}}/></div>);}
function Card({children,style={}}){return(<div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:"6px",padding:"1.2rem",...style}}>{children}</div>);}
function Bullet({color,children}){return(<div style={{display:"flex",gap:"0.6rem",marginBottom:"0.35rem",alignItems:"flex-start"}}><span style={{color,flexShrink:0,marginTop:"0.1rem"}}>◆</span><p style={{margin:0,color:C.textMid,fontSize:"0.8rem",lineHeight:1.55,fontFamily:"sans-serif"}}>{children}</p></div>);}
function Check({ok,children}){return(<div style={{display:"flex",gap:"0.5rem",marginBottom:"0.35rem",background:ok?"#3FB95012":"#F8514912",border:`1px solid ${ok?"#3FB95033":"#F8514933"}`,borderRadius:"3px",padding:"0.5rem 0.8rem"}}><span style={{color:ok?C.green:C.red,flexShrink:0}}>{ok?"✓":"✗"}</span><p style={{margin:0,color:ok?"#3FB95099":"#F8514999",fontSize:"0.78rem",fontFamily:"sans-serif"}}>{children}</p></div>);}

const QUESTIONS = {
  facil:[
    {q:"La Escuela Científica busca eficiencia y productividad.",r:true},
    {q:"Taylor estudia la relación hombre–máquina–producción.",r:true},
    {q:"Fayol fue el primero en identificar las funciones del gerente.",r:true},
    {q:"Las Escuelas Informales estudian máquinas, herramientas y métodos de trabajo.",r:false,a:"Las FORMALES estudian eso. Las Informales se centran en la parte humana."},
    {q:"En la Escuela Burocrática el ser humano es considerado un recurso obediente a los reglamentos.",r:true},
    {q:"Las necesidades de autorrealización están en la cima de la pirámide de Maslow.",r:true},
    {q:"El concepto de racionalidad limitada pertenece a la Teoría de la Organización.",r:true},
    {q:"Elton Mayo realizó sus investigaciones en la empresa Western Electric de Chicago.",r:true},
    {q:"Fayol enunció 10 principios de administración.",r:false,a:"Fayol enunció 14 principios de administración."},
    {q:"Las organizaciones son sistemas abiertos que interactúan con el ambiente.",r:true},
  ],
  medio:[
    {q:"La Escuela Clásica se basa en el hombre administrativo.",r:false,a:"La Clásica basa al hombre como máquina de producción. El hombre administrativo es de Simon (T. Organización)."},
    {q:"Para Weber, el PODER es la capacidad de inducir a otro a aceptar órdenes.",r:true},
    {q:"La Escuela Neoclásica dió respuesta a la MENOR automatización producto de la Segunda Guerra Mundial.",r:false,a:"Fue la MAYOR automatización, no menor."},
    {q:"La Teoría de la Organización es el primer desarrollo científico que se propone normalizar los procesos productivos para aumentar la eficiencia.",r:false,a:"Eso es Taylor (Adm. Científica). La T. Organización es el primer MODELO INTEGRADOR con rigor científico sobre el comportamiento organizacional."},
    {q:"El grado de convencimiento de un subordinado está contemplado dentro del término Influencia Organizativa.",r:true},
    {q:"La Escuela Neoclásica busca responder a la tendencia de las organizaciones a ser plurifinalistas.",r:true},
    {q:"En la Escuela de RR.HH., Mayo considera a los trabajadores como seres económicos que responden principalmente a incentivos salariales.",r:false,a:"Mayo descubrió que los trabajadores son seres SOCIALES y RACIONALES. Los incentivos económicos solos no alcanzan."},
    {q:"Simon consideraba que toda organización es un sistema de toma de decisiones.",r:true},
    {q:"El modelo de Weber es el primer intento de lograr un modelo integrador de control administrativo.",r:true,a:"Sí, aunque solo desde la perspectiva formal. La T. Organización sería el primero con rigor científico completo."},
    {q:"Fayol centró su estudio en el área industrial-fabril, igual que Taylor.",r:false,a:"Fayol se enfocó en la administración GENERAL, aplicable a cualquier organización. Taylor sí se limitó al área fabril."},
    {q:"La Teoría X de McGregor sostiene que el hombre es perezoso por naturaleza y necesita control.",r:true},
    {q:"Las Escuelas Formales consideran al hombre como el elemento más importante de la empresa.",r:false,a:"Las INFORMALES consideran al hombre lo más importante. Las formales lo ven como un recurso."},
  ],
  dificil:[
    {q:"La diferencia fundamental entre Taylor y Fayol es que Taylor estudia el nivel operativo/fabril y Fayol estudia la administración en todos los niveles organizacionales.",r:true,a:"Correcto. Taylor: gerentes de primera línea y método científico. Fayol: actividades de todos los gerentes, cualquier organización."},
    {q:"Según Barnard, la autoridad es impuesta por el superior y el subordinado no tiene opción de rechazarla.",r:false,a:"Para Barnard, la autoridad es INFLUENCIA que el subordinado ACEPTA cuando reconoce aptitud en el superior. El área de aceptación es variable y clave."},
    {q:"El modelo burocrático de Weber y la Escuela Neoclásica comparten el carácter formal y la concepción autoritaria de la autoridad.",r:true,a:"Sí. March y Simon señalan que Weber tiene más rasgos en común con Urwick y Gulick (neoclásicos) que con sus continuadores estructuralistas."},
    {q:"La homeostasis es el proceso por el cual un sistema absorbe energía del entorno para crecer.",r:false,a:"La homeostasis es el EQUILIBRIO DINÁMICO entre partes del sistema. Es la tendencia a adaptarse para mantener equilibrio interno frente a cambios externos."},
    {q:"Simon rechaza el homo economicus porque propone que los hombres buscan maximizar sus beneficios dentro de sus limitaciones racionales.",r:false,a:"Simon rechaza la MAXIMIZACIÓN en sí misma. El hombre administrativo busca alternativas SATISFACTORIAS (no óptimas). La diferencia no es solo la restricción, sino el objetivo mismo."},
    {q:"Los neoclásicos proponen una metodología radicalmente diferente a la de los clásicos.",r:false,a:"Los neoclásicos REIVINDICAN su filiación clásica. Solo adaptan y ajustan sin modificar sustancialmente los esquemas de Taylor y Fayol."},
    {q:"La crítica de Simon a los principios neoclásicos se basa en que son contradictorios, ambiguos y por ello no pueden ser el basamento de una estructura científica.",r:true},
    {q:"El concepto de área de aceptación de Barnard implica que cuanto mayor es el área, menor es la autoridad efectiva del superior.",r:false,a:"Mayor área de aceptación = el subordinado acepta MÁS órdenes sin cuestionarlas = MAYOR influencia efectiva del superior."},
    {q:"La Teoría de los Sistemas considera a las organizaciones como sistemas cerrados que se autoabastecen.",r:false,a:"Son sistemas ABIERTOS: interactúan con el ambiente, se adaptan y compiten con otros sistemas."},
    {q:"Tanto la Escuela Clásica como la Burocrática ignoraron las variables de la conducta humana en sus modelos.",r:true,a:"Correcto. Ambas son formales y autoritarias. Weber no consideró al ser humano en su dimensión pensante-actuante."},
    {q:"La teoría del equilibrio de Barnard establece que si el total de aportaciones supera a los alicientes ofrecidos, la organización colapsa.",r:false,a:"Al revés: si las aportaciones son suficientes para generar alicientes, la organización CRECE. El colapso ocurre cuando los alicientes no alcanzan para obtener nuevas aportaciones."},
    {q:"El Sistema Mayor del modelo burocrático está compuesto por la estructura de la empresa: puestos, niveles y jerarquías.",r:false,a:"Eso es el Sistema MENOR. El Sistema Mayor es la autoridad legal: reglamentos, normas, leyes, ordenanzas. Es lo más valioso para Weber."},
  ],
};

const SCHOOLS = [
  {
    id:"cientifica",nombre:"Adm. Científica",autor:"Frederick Taylor",
    vida:"1856–1915",periodo:"1900–1925",tipo:"FORMAL",color:C.orange,icono:"⚙️",
    contexto:"En 1878 los obreros planeaban su propio trabajo con casi plena libertad. Taylor irrumpió con el cronómetro en la industria del acero e inició estudios analíticos sobre tiempos de ejecución y remuneración. Es el primer intento serio de estudiar la administración en forma científica, aunque solo aplicado al área industrial-fabril.",
    fraseProf:"La Escuela Científica busca EFICIENCIA y PRODUCTIVIDAD.",
    hombre:"Máquina de producción",relacion:"HOMBRE – MÁQUINA – PRODUCCIÓN",
    keywords:["eficiencia","productividad","cronómetro","tiempos y movimientos","hombre-máquina-producción","pago por pieza","selección científica","supervisión funcional"],
    definiciones:[
      {term:"Eficiencia",def:"Llegar al objetivo al menor costo posible."},
      {term:"Productividad",def:"Mayor cantidad de piezas al menor tiempo posible."},
    ],
    principios:[
      {num:"1",titulo:"Ciencia para cada elemento",desc:"Desarrollar para cada elemento del trabajo una ciencia que reemplace los antiguos métodos empíricos."},
      {num:"2",titulo:"Selección científica del obrero",desc:"Seleccionar científicamente, instruir, enseñar y formar al obrero."},
      {num:"3",titulo:"Distribución equitativa",desc:"Distribución equitativa del trabajo y la responsabilidad. El obrero solo responde por su tarea."},
      {num:"4",titulo:"Cooperación cordial",desc:"Cooperar con los obreros para que todo el trabajo se realice conforme a los principios científicos."},
    ],
    metodologia:[
      "Seleccionar obreros con potencial para especializarlos en sus tareas",
      "Estudiar científicamente las tareas, descomponiéndolas en operaciones",
      "Cronometrar operaciones y movimientos, eliminando tiempos ociosos e innecesarios",
      "Estudiar cada proceso y su relación con el anterior y el posterior",
      "Desarrollar supervisión de tipo funcional (reemplaza al capataz general anacrónico)",
      "Aplicar el pago por pieza como incentivo cuando sea posible",
    ],
    contribuciones:[
      "Primer intento científico de estudiar la administración",
      "Base de la racionalización industrial y los estudios de tiempos y movimientos",
      "Sus métodos siguen siendo herramienta de aplicación en el área de producción",
    ],
    criticas:[
      "Solo se aplicó al área industrial-fabril, no a la administración general",
      "Concepción formalista y autoritaria: el hombre es un engranaje de la eficiencia",
      "Supera barreras orgánicas en la búsqueda obsesiva del óptimo de rendimiento físico",
    ],
    resumenExamen:[
      "La Escuela Científica busca EFICIENCIA y PRODUCTIVIDAD",
      "Taylor estudia la relación HOMBRE–MÁQUINA–PRODUCCIÓN",
      "EFICIENCIA = llegar al objetivo al menor costo posible",
      "PRODUCTIVIDAD = mayor cantidad de piezas al menor tiempo posible",
      "Primer intento científico de estudiar la administración (área fabril)",
      "El hombre es considerado como un MERO RECURSO / máquina de producción",
      "Escuela FORMAL: estudia máquinas, herramientas y métodos de trabajo",
    ],
    confusionFrecuente:"No confundir con la Teoría de la Organización. Taylor = primer intento científico en el ÁREA FABRIL. Simon = primer modelo integrador con rigor científico sobre el COMPORTAMIENTO ORGANIZACIONAL.",
    vf:[
      {q:"La Escuela Científica busca eficiencia y productividad.",r:true},
      {q:"Taylor considera al hombre como el elemento más importante de la empresa.",r:false,a:"Taylor lo considera un recurso/máquina de producción."},
      {q:"El pago por pieza es una propuesta metodológica de Taylor.",r:true},
      {q:"Taylor centró sus estudios en la administración general de toda la organización.",r:false,a:"Taylor se centró en el área industrial-fabril. Fayol estudió la administración general."},
    ],
  },
  {
    id:"industrial",nombre:"Adm. Industrial y General",autor:"Henri Fayol",
    vida:"1841–1925",periodo:"1900–1925",tipo:"FORMAL",color:"#D4A843",icono:"🏛️",
    contexto:"A los 49 años, Fayol asumió como director de una empresa minera en quiebra en Francia y la salvó. En el camino fundó la ciencia de la administración general. Sus ideas surgen contemporáneamente a Taylor pero con enfoque radicalmente diferente: la administración total, aplicable a cualquier tipo de organización.",
    fraseProf:"Fayol: Administración INTEGRAL y aplicable a diferentes tipos de organizaciones. Administrar es gobernar. Elementos: Prever, Organizar, Dirigir, Coordinar, Controlar.",
    hombre:"Recurso dirigible",relacion:"ESTRUCTURA – JERARQUÍA – PRINCIPIOS",
    keywords:["planear","organizar","dirigir","coordinar","controlar","14 principios","unidad de mando","jerarquía","administrar es gobernar","POSDCORB (Gulick)"],
    definiciones:[
      {term:"Administrar",def:"Gobernar los negocios: asegurar una equilibrada y permanente relación entre las funciones esenciales de la empresa."},
      {term:"Prever",def:"Avizorar el futuro, planear todas las actividades de la empresa a corto y largo plazo."},
      {term:"Organizar",def:"Dotar a la empresa de la estructura de atención que las actividades exijan."},
      {term:"Dirigir",def:"Sinónimo de mando: conducir al personal y a la organización toda."},
      {term:"Coordinar",def:"Buscar relación y unión de todas las actividades; lograr armonía entre actitudes y metas."},
      {term:"Controlar",def:"Verificación y vigilancia de las operaciones en función de reglas y órdenes emitidas, seguido de sanciones."},
    ],
    funcionesEmpresa:[
      {f:"Técnicas",desc:"Producción, fabricación y/o transformación"},
      {f:"Comerciales",desc:"Compra, venta e intercambios"},
      {f:"Financieras",desc:"Búsqueda y administración del dinero"},
      {f:"Seguridad",desc:"Custodia de personas y patrimonio"},
      {f:"Contabilidad",desc:"Inventarios, balances, costos e información"},
      {f:"Administración",desc:"Previsión, organización, dirección, coordinación y control"},
    ],
    principios:[
      {num:"1",titulo:"División del trabajo",desc:"La especialización incrementa la producción."},
      {num:"2",titulo:"Autoridad y responsabilidad",desc:"Derecho de mandar ligado siempre a la responsabilidad."},
      {num:"3",titulo:"Disciplina",desc:"Los empleados deben obedecer y respetar las normas."},
      {num:"4",titulo:"Unidad de mando",desc:"Cada empleado recibe órdenes de UN ÚNICO superior."},
      {num:"5",titulo:"Unidad de dirección",desc:"Un solo plan de acción que guíe a gerentes y trabajadores."},
      {num:"6",titulo:"Subordinación al interés general",desc:"Los intereses individuales no priman sobre los de la organización."},
      {num:"7",titulo:"Remuneración",desc:"Los trabajadores reciben un salario justo."},
      {num:"8",titulo:"Centralización",desc:"Grado en que los subordinados se involucran en las decisiones."},
      {num:"9",titulo:"Jerarquía",desc:"Línea de autoridad del nivel más alto al más bajo."},
      {num:"10",titulo:"Orden",desc:"Personas y materiales en el lugar y momento exacto."},
      {num:"11",titulo:"Equidad",desc:"Los gerentes deben ser amables y justos."},
      {num:"12",titulo:"Estabilidad del personal",desc:"Planificación ordenada del personal con reemplazos disponibles."},
      {num:"13",titulo:"Iniciativa",desc:"Los empleados autorizados para proponer y ejecutar planes ejercen altos niveles de esfuerzo."},
      {num:"14",titulo:"Espíritu de grupo",desc:"Fomentar el espíritu de equipo genera armonía y unidad."},
    ],
    contribuciones:[
      "Primera teoría de administración general aplicable a cualquier tipo de organización",
      "Definición de las funciones del gerente (base de la administración moderna)",
      "14 principios como marco de referencia para la práctica administrativa",
    ],
    criticas:[
      "Principios rígidos aunque él mismo reconoció que no son taxativos",
      "Ignora la dimensión humana informal",
      "Simon demostró que los principios son contradictorios y ambiguos entre sí",
    ],
    resumenExamen:[
      "Fayol: Administración INTEGRAL, aplicable a diferentes tipos de organizaciones",
      "Administrar = prever, organizar, dirigir, coordinar y controlar",
      "Diferencia clave con Taylor: Fayol estudia la administración GENERAL; Taylor solo el área FABRIL",
      "14 principios de administración (enunciativos, no taxativos)",
      "UNIDAD DE MANDO: cada empleado recibe órdenes de UN ÚNICO superior",
      "6 funciones de la empresa: técnicas, comerciales, financieras, seguridad, contabilidad, administración",
      "Escuela FORMAL: el hombre es un recurso dirigible",
    ],
    confusionFrecuente:"No confundir con Taylor. Fayol = administración GENERAL (toda la empresa, cualquier organización). Taylor = solo el área FABRIL (hombre-máquina-producción).",
    vf:[
      {q:"Fayol fue el primero en identificar las funciones del gerente: planear, organizar, dirigir, coordinar y controlar.",r:true},
      {q:"Fayol centró su estudio en el área industrial-fabril igual que Taylor.",r:false,a:"Fayol estudió la administración GENERAL, aplicable a cualquier organización."},
      {q:"Fayol enunció 14 principios de administración.",r:true},
      {q:"El principio de unidad de mando establece que cada empleado puede recibir órdenes de varios superiores.",r:false,a:"La unidad de mando dice que cada empleado debe tener UN ÚNICO superior."},
    ],
  },
  {
    id:"rrhumanas",nombre:"Relaciones Humanas",autor:"Elton Mayo",
    vida:"1880–1949",periodo:"1925–1935",tipo:"INFORMAL",color:C.green,icono:"👥",
    contexto:"Durante los años '20 se agota la panacea de la productividad. Las empresas con excelentes beneficios y altos salarios enfrentaban hostilidad, ausentismo e impuntualidad. Los obreros rechazaban los incentivos económicos. Western Electric de Chicago llamó a especialistas de Harvard para estudiar el fenómeno: nacieron los experimentos Hawthorne.",
    fraseProf:"Las Escuelas Informales se centran en la parte humana. El hombre es el elemento más importante. En la Escuela de RR.HH. los trabajadores son considerados personas RACIONALES y SOCIALES.",
    hombre:"Ser social y racional",relacion:"HOMBRE – GRUPO – ORGANIZACIÓN",
    keywords:["grupo informal","factor humano","Hawthorne","Western Electric","ser social","ser racional","exigencias de participación","rechazo de sistemas autoritarios","liderazgo informal"],
    definiciones:[
      {term:"Grupo informal",def:"Estructura que emerge espontáneamente, con normas y objetivos propios que pueden oponerse a los formales de la organización."},
      {term:"Experimentos Hawthorne",def:"Investigación en Western Electric (Chicago) que demostró que factores humanos y sociales afectan más la productividad que las condiciones físicas o los incentivos económicos."},
    ],
    situacionesNuevas:[
      "Exigencias crecientes de participación por parte de obreros y empleados",
      "Rechazo total de los sistemas autoritarios",
      "Regulación de la producción dentro de límites fijados por los propios obreros",
      "Rechazo de los sistemas de incentivos, aun a costa de perder ingresos",
      "Indiferencia y hastío generados por las tareas rutinarias y la excesiva división del trabajo",
      "Desarrollo de altos índices de agrupación informal con objetivos propios opuestos a los formales",
    ],
    principios:[
      "El trabajador es un ser SOCIAL y RACIONAL, no solo económico",
      "Los grupos informales influyen decisivamente en la conducta y la productividad",
      "La producción es controlada por normas sociales del grupo, no solo por incentivos económicos",
      "Los incentivos económicos no son el único ni el principal motivador",
      "La comunicación y el liderazgo informal son claves para la gestión",
      "Los modelos de Taylor y Fayol demuestran ser impotentes para esta nueva realidad",
    ],
    contribuciones:[
      "Descubrimiento del poder del grupo informal en las organizaciones",
      "Primer estudio empírico-experimental en organizaciones",
      "Bases del comportamiento organizacional y la psicología industrial",
    ],
    criticas:[
      "Idealiza la armonía grupal e ignora el conflicto capital-trabajo",
      "Desatiende la estructura formal de la organización",
      "Sus resultados son difíciles de generalizar a otros contextos",
    ],
    resumenExamen:[
      "Escuela INFORMAL: el hombre es el elemento MÁS IMPORTANTE de la empresa",
      "Los trabajadores son seres SOCIALES y RACIONALES (no solo económicos)",
      "Experimentos HAWTHORNE en WESTERN ELECTRIC de CHICAGO",
      "Los obreros producían más por razones HUMANAS, SOCIALES y GRUPALES",
      "Descubrimiento del GRUPO INFORMAL y su influencia en la productividad",
      "Los modelos de Taylor y Fayol se muestran IMPOTENTES para esta nueva realidad",
    ],
    confusionFrecuente:"El ser humano NO es económico en esta escuela. Mayo demostró que los obreros rechazaban los incentivos económicos y que los factores SOCIALES y HUMANOS son más importantes.",
    vf:[
      {q:"Mayo considera a los trabajadores como personas sociales y racionales.",r:true},
      {q:"En la Escuela de RR.HH. el hombre es considerado un mero recurso.",r:false,a:"Eso corresponde a las Escuelas Formales. Las Informales ven al hombre como el elemento más importante."},
      {q:"Los experimentos Hawthorne se realizaron en Western Electric de Chicago.",r:true},
      {q:"En la Escuela de RR.HH. los incentivos económicos son la principal herramienta de motivación.",r:false,a:"Mayo descubrió que los factores SOCIALES y HUMANOS influyen más que los económicos."},
    ],
  },
  {
    id:"neoclasica",nombre:"Neoclásica",autor:"Gulick, Urwick, Koontz, Newman",
    vida:"Varios",periodo:"1925–1945",tipo:"FORMAL",color:"#8B949E",icono:"📐",
    contexto:"Con más de 30 años de vigencia de las técnicas clásicas, la Segunda Guerra Mundial y la expansión económica de EE.UU. transformaron las organizaciones: mayor automatización, menor mano de obra, más miembros y más fines. Los neoclásicos adaptan los esquemas clásicos sin modificarlos sustancialmente, reivindicando su filiación clásica.",
    fraseProf:"La Escuela Neoclásica busca responder a la tendencia de las organizaciones a ser PLURIFINALISTAS.",
    hombre:"Recurso dirigible (igual que los clásicos)",relacion:"EFICIENCIA – PRINCIPIOS – ADAPTACIÓN",
    keywords:["plurifinalistas","mayor automatización","Segunda Guerra Mundial","departamentalización","autoridad funcional","POSDCORB","filiación clásica","span of control"],
    definiciones:[
      {term:"Plurifinalista",def:"Organización que persigue múltiples fines simultáneamente (no un solo objetivo)."},
      {term:"Departamentalización",def:"Agrupación de actividades y personas en unidades para atender la multiplicidad de fines de la organización."},
      {term:"POSDCORB",def:"Modelo de Gulick: Planificación, Organización, formación del plantel (Staffing), Dirección, Coordinación, Rendición de cuentas (Reporting), Confección del presupuesto (Budgeting)."},
    ],
    causas:[
      "Mayor automatización en los procesos productivos",
      "Menor utilización de mano de obra en producción y transporte",
      "Mayor cantidad de miembros por crecimiento de las organizaciones",
      "Mayor cantidad de fines: las organizaciones se vuelven plurifinalistas",
    ],
    principios:[
      "Adaptar técnicas de eficiencia clásicas a los cambios tecnológicos",
      "Adecuar procedimientos y principios de dirección a organizaciones más grandes",
      "Formular principios de departamentalización y autoridad funcional",
      "Responder a la plurifinalidad de las organizaciones modernas",
    ],
    contribuciones:[
      "Sistematización y difusión de las técnicas clásicas a escala mundial",
      "POSDCORB como herramienta de gestión pública y empresarial",
      "Ampliación de los conceptos de estructura organizativa",
    ],
    criticas:[
      "No reelabora los modelos clásicos, solo los adapta",
      "Simon demostró que sus principios son contradictorios y ambiguos",
      "Ignora la dimensión informal del comportamiento",
    ],
    resumenExamen:[
      "Responde a la tendencia de las organizaciones a ser PLURIFINALISTAS",
      "Contexto: MAYOR automatización post-Segunda Guerra Mundial",
      "Los neoclásicos reivindican su FILIACIÓN CLÁSICA: adaptan sin cambiar",
      "No modifican el modelo: solo ajustan los esquemas de Taylor y Fayol",
      "Gulick propone POSDCORB como modelo de administración",
      "Escuela FORMAL: mismo enfoque que los clásicos, mismo concepto del hombre",
    ],
    confusionFrecuente:"MAYOR automatización, no menor. La SGM generó MAYOR automatización y crecimiento organizacional. Los neoclásicos respondieron a ese aumento.",
    vf:[
      {q:"La Escuela Neoclásica surge como respuesta a la MAYOR automatización post-Segunda Guerra Mundial.",r:true},
      {q:"Los neoclásicos proponen un modelo completamente nuevo, alejado de los clásicos.",r:false,a:"Reivindican su filiación clásica y solo adaptan sin cambiar el modelo."},
      {q:"La Escuela Neoclásica busca responder a la tendencia de las organizaciones a ser plurifinalistas.",r:true},
      {q:"POSDCORB es el modelo de administración propuesto por Gulick.",r:true},
    ],
  },
  {
    id:"burocratica",nombre:"Burocrática",autor:"Max Weber",
    vida:"1864–1920",periodo:"1910–1950",tipo:"FORMAL",color:C.purple,icono:"📋",
    contexto:"Weber, sociólogo alemán, desarrolló su teoría a principios de siglo como modelo de control social. Primer intento de lograr un modelo integrador de control administrativo. Junto a los neoclásicos, cierra la etapa de administración tradicional de modelos formales. Incorporó la riqueza metodológica de la sociología a la administración.",
    fraseProf:"Weber imaginó un modelo de control social que persigue eficiencia y racionalidad, apoyado en una estructura jerárquica, inflexible, impersonal y altamente centralizada. El ser humano es simplemente un RECURSO. Debe ser obediente a los REGLAMENTOS.",
    hombre:"Recurso obediente a reglamentos",relacion:"REGLA – NORMA – JERARQUÍA – OBEDIENCIA",
    keywords:["poder","obediencia","reglamentos","normas","impersonalidad","meritocracia","dominación legal","dominación carismática","dominación tradicional","FARP","sistema mayor","sistema menor"],
    definiciones:[
      {term:"Poder",def:"La capacidad de inducir a otro a aceptar órdenes."},
      {term:"Obediencia",def:"El nivel de aceptación de las órdenes por parte de un subordinado."},
      {term:"Burocracia",def:"Forma de organización basada en normas formales, jerarquía, impersonalidad y meritocracia. Modelo de control social que persigue eficiencia y racionalidad."},
      {term:"Sistema Mayor",def:"La autoridad legal: reglamentos, normas, leyes y ordenanzas que nutren de autoridad a la estructura. Lo más valioso para Weber."},
      {term:"Sistema Menor",def:"La estructura de la empresa: niveles, puestos y cargos con sus jerarquías, regidos estrictamente por el Sistema Mayor."},
      {term:"FARP",def:"Lo que debe contener cada cargo: Funciones, Atribuciones, Responsabilidad y Procedimientos."},
    ],
    tiposAutoridad:[
      {tipo:"Dominación Legal/Racional",desc:"Basada en normas y reglas establecidas. Fundamento de la burocracia. La más eficiente y predecible."},
      {tipo:"Dominación Carismática",desc:"Basada en las cualidades personales excepcionales del líder. No puede transmitirse ni sistematizarse."},
      {tipo:"Dominación Tradicional",desc:"Basada en la costumbre y la herencia. El líder manda porque 'siempre fue así'."},
    ],
    principios:[
      "Normas y reglamentos formales escritos y conocidos por todos desde el ingreso",
      "Jerarquía de autoridad claramente definida",
      "División del trabajo y especialización",
      "Impersonalidad en las relaciones: el CARGO manda, no la persona",
      "Selección y ascenso por mérito y competencia técnica (meritocracia)",
      "Separación entre propiedad y administración",
      "Los cargos no se monopolizan ni son de por vida",
    ],
    restricciones:[
      "Es exclusivamente formal: no considera las variables de la conducta",
      "Sumamente rígido e inflexible: genera ineficiencia, lentitud y recargo de tareas",
      "Todos los problemas tienden a subir hasta la cúspide: comunicación lenta",
      "Su herramienta de aplicación fue tomada de la escuela clásica, arrastrando sus problemas",
      "No resuelve el proceso decisorio ni el sistema de influencia",
      "La rigidez genera reacciones en el campo informal y disfunciones constantes",
    ],
    contribuciones:[
      "Primer modelo integrador de control administrativo",
      "Incorporó la riqueza metodológica de la sociología a la administración",
      "Formulación de modelos globales de control social",
    ],
    resumenExamen:[
      "PODER = capacidad de inducir a otro a aceptar órdenes",
      "OBEDIENCIA = nivel de aceptación de las órdenes por parte del subordinado",
      "El ser humano: RECURSO obediente a REGLAMENTOS",
      "Modelo de control social: estructura jerárquica, inflexible, impersonal y centralizada",
      "Sistema MAYOR (autoridad legal: normas, reglamentos) → nutre al Sistema MENOR (estructura)",
      "FARP: Funciones, Atribuciones, Responsabilidad, Procedimientos de cada cargo",
      "3 tipos de dominación: LEGAL/RACIONAL, CARISMÁTICA, TRADICIONAL",
      "Primer modelo integrador de control; cierra la etapa de administración tradicional",
    ],
    confusionFrecuente:"No confundir PODER con OBEDIENCIA. PODER = lo que tiene el superior (capacidad de inducir). OBEDIENCIA = lo que hace el subordinado (nivel de aceptación). Son dos caras distintas.",
    vf:[
      {q:"Para Weber, el PODER es la capacidad de inducir a otro a aceptar órdenes.",r:true},
      {q:"La OBEDIENCIA refiere al nivel de aceptación de las órdenes por parte de un subordinado.",r:true},
      {q:"En el modelo burocrático, la persona que ocupa el cargo es más importante que el cargo mismo.",r:false,a:"En la burocracia, el CARGO predomina sobre la persona. La impersonalidad es un principio central."},
      {q:"El Sistema Mayor de Weber está compuesto por la estructura de la empresa con sus puestos y jerarquías.",r:false,a:"Eso es el Sistema MENOR. El Sistema Mayor es la autoridad legal (normas, reglamentos, leyes)."},
    ],
  },
  {
    id:"psicologia",nombre:"Psicología y Sociología",autor:"Maslow, McGregor, Herzberg",
    vida:"Varios",periodo:"1940–1960",tipo:"INFORMAL",color:C.teal,icono:"🧠",
    contexto:"Superada la etapa de las relaciones humanas, psicólogos y sociólogos profundizan en el comportamiento individual. Maslow ordena las necesidades en jerarquía. McGregor describe dos visiones opuestas del hombre (X e Y). Herzberg distingue motivadores de factores de higiene. Son la base de las prácticas modernas de recursos humanos.",
    fraseProf:"Las necesidades de AUTORREALIZACIÓN son las necesidades humanas más elevadas. Cuando el individuo es dominado por necesidades de SEGURIDAD, su organismo actúa como mecanismo de búsqueda de protección.",
    hombre:"Ser con necesidades jerarquizadas y motivaciones",relacion:"NECESIDADES – MOTIVACIÓN – COMPORTAMIENTO",
    keywords:["autorrealización","seguridad","sociales","fisiológicas","ego/estima","pirámide de Maslow","Teoría X","Teoría Y","motivadores","factores de higiene","Herzberg"],
    definiciones:[
      {term:"Autorrealización",def:"Las necesidades humanas más elevadas: necesidad de realizar el propio potencial y de autodesarrollarse continuamente."},
      {term:"Seguridad",def:"Cuando domina al individuo, su organismo actúa como mecanismo de búsqueda de protección, funcionando como elemento organizador casi exclusivo del comportamiento."},
      {term:"Teoría X",def:"Visión negativa: el hombre es perezoso por naturaleza, evita el trabajo y necesita control, dirección y amenaza de castigo."},
      {term:"Teoría Y",def:"Visión positiva: el trabajo es natural, el hombre busca responsabilidad, se autodirige y aplica imaginación y creatividad."},
      {term:"Motivadores (Herzberg)",def:"Factores que producen satisfacción real: logro, reconocimiento, el trabajo en sí, responsabilidad, crecimiento."},
      {term:"Higiene (Herzberg)",def:"Factores que evitan la insatisfacción pero NO motivan por sí solos: salario, condiciones de trabajo, políticas de la empresa."},
    ],
    piramide:[
      {nivel:5,nombre:"Autorrealización",desc:"Realizar el propio potencial, autodesarrollarse continuamente",color:C.gold},
      {nivel:4,nombre:"Estima / Ego",desc:"Reconocimiento, autoestima, logro, respeto de los demás",color:"#8B949E"},
      {nivel:3,nombre:"Sociales",desc:"Afecto, pertenencia, amistad, amor, sentido de comunidad",color:C.green},
      {nivel:2,nombre:"Seguridad",desc:"Protección, orden, estabilidad, ausencia de peligro",color:C.blue},
      {nivel:1,nombre:"Fisiológicas",desc:"Hambre, sed, abrigo, sueño (necesidades básicas de supervivencia)",color:C.red},
    ],
    principios:[
      "Las necesidades humanas están jerarquizadas: las básicas deben satisfacerse antes que las superiores",
      "Una necesidad satisfecha deja de motivar; el hombre busca la siguiente",
      "La autorrealización es el nivel más alto y nunca se sacia completamente",
      "La visión que tiene el gerente del hombre determina su estilo de liderazgo (X o Y)",
      "Los factores de higiene no motivan, solo evitan la insatisfacción",
    ],
    contribuciones:[
      "Base teórica de la motivación en las organizaciones",
      "Pirámide de Maslow: herramienta conceptual universal todavía aplicada",
      "Teorías X e Y: marco para el liderazgo y el diseño de puestos de trabajo",
    ],
    criticas:[
      "La pirámide de Maslow no tiene validación empírica universal",
      "Dificultad para medir y aplicar los conceptos en la práctica organizacional real",
      "No considera diferencias culturales en la jerarquía de necesidades",
    ],
    resumenExamen:[
      "Escuela INFORMAL: el hombre es el elemento más importante",
      "Pirámide de Maslow (base → cima): FISIOLÓGICAS → SEGURIDAD → SOCIALES → ESTIMA → AUTORREALIZACIÓN",
      "AUTORREALIZACIÓN = las necesidades humanas MÁS ELEVADAS (cima de la pirámide)",
      "SEGURIDAD: el organismo actúa como mecanismo de búsqueda de PROTECCIÓN",
      "Teoría X = hombre perezoso, necesita control y dirección",
      "Teoría Y = hombre busca responsabilidad, se autodirige",
      "Herzberg: MOTIVADORES (logro, reconocimiento) vs. HIGIENE (salario, condiciones)",
    ],
    confusionFrecuente:"No invertir la pirámide. La BASE es lo más básico (fisiológicas). La CIMA es lo más elevado (autorrealización). 'Las más elevadas' = autorrealización, NO fisiológicas.",
    vf:[
      {q:"Las necesidades de autorrealización están en la cima de la jerarquía de Maslow.",r:true},
      {q:"Cuando el individuo es dominado por necesidades de seguridad, su organismo actúa como mecanismo de búsqueda de protección.",r:true},
      {q:"La Teoría Y de McGregor sostiene que el hombre es perezoso por naturaleza y necesita control.",r:false,a:"Eso es la Teoría X. La Teoría Y tiene una visión positiva: el trabajo es natural para el hombre."},
      {q:"Las necesidades fisiológicas son las más elevadas de la pirámide de Maslow.",r:false,a:"Las fisiológicas están en la BASE. Las más elevadas son las de autorrealización (cima)."},
    ],
  },
  {
    id:"organizacion",nombre:"Teoría de la Organización",autor:"Simon, Barnard, March, Cyert",
    vida:"Simon 1916–2001 · Nobel 1978",periodo:"1946–1965",tipo:"FORMAL",color:C.blue,icono:"🔬",
    contexto:"Primer modelo integrador con rigor científico. Surge cuando los modelos burocráticos y neoclásicos dominan la práctica. Simon, influenciado por Barnard, critica los principios neoclásicos demostrando que son contradictorios y ambiguos, y propone la organización como un sistema de toma de decisiones.",
    fraseProf:"SIMON consideraba: que toda organización es un sistema de toma de decisiones. Sus aportes más relevantes incluyen el análisis completo del proceso decisorio y el concepto de racionalidad limitada.",
    hombre:"Hombre administrativo (racionalidad limitada)",relacion:"DECISIÓN – INFLUENCIA – EQUILIBRIO",
    keywords:["racionalidad limitada","hombre administrativo","influencia organizativa","área de aceptación","teoría del equilibrio","sistema de toma de decisiones","objetivos satisfactorios","homo economicus","contribuciones y compensaciones"],
    definiciones:[
      {term:"Racionalidad limitada",def:"El ser humano no opera con conocimiento total sino parcializado. No maximiza: elige alternativas satisfactorias dentro de sus límites cognitivos."},
      {term:"Hombre administrativo",def:"Actúa con racionalidad limitada y busca objetivos satisfactorios (no óptimos). Contrario al homo economicus que maximizaba sin restricciones."},
      {term:"Influencia organizativa",def:"La autoridad no se impone: el subordinado la acepta cuando reconoce aptitud en el superior. El grado de convencimiento del subordinado es central."},
      {term:"Área de aceptación",def:"Zona dentro de la cual el subordinado acepta la influencia del superior sin cuestionarla. Varía según la organización y la personalidad de los miembros."},
      {term:"Teoría del equilibrio",def:"Balance entre contribuciones (esfuerzos y recursos aportados) y compensaciones (alicientes recibidos). Si el balance es positivo, la organización crece."},
      {term:"Cadena de medios a fines",def:"Todo proceso decisorio está estructurado en eslabones donde algunos se comportan como medios y otros como fines. Base del comportamiento racional."},
    ],
    autores:[
      {nombre:"Chester Barnard (1887–1961)",obra:"Las funciones del dirigente (1938)",aporte:"Autoridad como influencia aceptada + área de aceptación + teoría del equilibrio. Sienta bases para la T. de Sistemas."},
      {nombre:"Herbert Simon (1916–2001)",obra:"El comportamiento administrativo (1946); Teoría de la organización (1958)",aporte:"Racionalidad limitada + proceso decisorio + hombre administrativo + crítica a principios neoclásicos. Premio Nobel de Economía 1978."},
      {nombre:"March, Simon & Guetzkow",obra:"Teoría de la organización (1958)",aporte:"Profundización del equilibrio y la participación + categorización de conflictos + modelos de motivación. Obra cumbre de la escuela."},
      {nombre:"Cyert & March",obra:"Teoría de las decisiones económicas en la empresa (1963)",aporte:"Formación de objetivos organizacionales + fines individuales y grupales + proceso de toma de decisiones estructurado."},
      {nombre:"Miller & Starr",obra:"Acuerdos ejecutivos e investigación de operaciones (1958)",aporte:"Modelos de decisión ante certeza, riesgo, incertidumbre e información parcial. Bases de la teoría de la decisión."},
    ],
    modelosDecision:[
      {estado:"Certeza",desc:"Se conocen todas las alternativas y sus resultados con exactitud.",nivel:"Bajo riesgo",color:C.green},
      {estado:"Riesgo",desc:"Se conocen las alternativas y se pueden asignar probabilidades a los resultados.",nivel:"Riesgo calculable",color:C.blue},
      {estado:"Incertidumbre",desc:"Se conocen las alternativas pero NO se pueden asignar probabilidades.",nivel:"Riesgo elevado",color:C.gold},
      {estado:"Información parcial",desc:"NO se conocen todas las alternativas ni sus resultados.",nivel:"Riesgo máximo",color:C.red},
    ],
    contribuciones:[
      "Primer modelo integrador con rigor científico sobre el comportamiento organizacional",
      "Primera preocupación por la semántica de la administración",
      "Primeros modelos predictivos además de explicativos",
      "Teoría de la decisión como disciplina fundamental",
      "Racionalidad limitada: concepto que revolucionó economía, psicología y administración",
    ],
    criticas:[
      "No logra el modelo integral completo: subdesarrolló la psicología (percepción, motivación, personalidad)",
      "Influencia conductista de los años 40-50 ya superada en la psicología",
      "Privilegió la sociología sobre la psicología en sus modelos",
    ],
    resumenExamen:[
      "SIMON: toda organización es un SISTEMA DE TOMA DE DECISIONES",
      "RACIONALIDAD LIMITADA: conocimiento parcial → objetivos SATISFACTORIOS (no óptimos)",
      "HOMBRE ADMINISTRATIVO vs. HOMO ECONOMICUS (que maximizaba sin restricciones)",
      "INFLUENCIA ORGANIZATIVA: la autoridad se ACEPTA, no se impone (Barnard)",
      "ÁREA DE ACEPTACIÓN: zona donde el subordinado acepta sin cuestionar",
      "TEORÍA DEL EQUILIBRIO: balance contribuciones-compensaciones (Barnard/Simon)",
      "Primer modelo integrador con rigor científico · Premio NOBEL DE ECONOMÍA 1978",
      "Modelos de decisión: CERTEZA → RIESGO → INCERTIDUMBRE → INFORMACIÓN PARCIAL",
    ],
    confusionFrecuente:"No confundir 'primer científico' con 'primer integrador': Taylor = primer intento científico (área fabril). Weber = primer modelo integrador de control. Simon = primer modelo integrador con rigor científico del COMPORTAMIENTO organizacional.",
    vf:[
      {q:"La Teoría de la Organización es el primer desarrollo científico que se propone normalizar los procesos productivos.",r:false,a:"Eso es Taylor (Adm. Científica). La T. Organización es el primer MODELO INTEGRADOR con rigor científico sobre el comportamiento organizacional."},
      {q:"El concepto de racionalidad limitada pertenece a la Teoría de la Organización.",r:true},
      {q:"El grado de convencimiento de un subordinado está contemplado dentro del término Influencia Organizativa.",r:true},
      {q:"Simon consideraba que toda organización es un sistema de toma de decisiones.",r:true},
    ],
  },
  {
    id:"sistemas",nombre:"Teoría de los Sistemas",autor:"Ludwig von Bertalanffy",
    vida:"1901–1972",periodo:"1960–1975",tipo:"FORMAL",color:C.red,icono:"🔄",
    contexto:"Bertalanffy propone una teoría general aplicable a todas las ciencias. La administración la adopta para entender a las organizaciones como sistemas abiertos en interacción con el entorno. Es la base conceptual de toda la informática y computación aplicada a las empresas.",
    fraseProf:"Las organizaciones son SISTEMAS ABIERTOS. Interactúan con el ambiente, se adaptan al medio ambiente y compiten con otros sistemas.",
    hombre:"Componente de un sistema",relacion:"ENTRADA – PROCESO – SALIDA – RETROALIMENTACIÓN",
    keywords:["sistema abierto","homeostasis","retroalimentación","entropía","sinergia","subsistemas","ambiente","inputs-outputs","equilibrio dinámico"],
    definiciones:[
      {term:"Sistema abierto",def:"Aquel que intercambia energía, materia e información con su entorno. Las empresas son sistemas abiertos."},
      {term:"Homeostasis",def:"Equilibrio dinámico entre las partes del sistema. Tendencia a adaptarse para alcanzar equilibrio interno frente a cambios externos del entorno."},
      {term:"Retroalimentación",def:"Proceso por el cual el sistema recibe información sobre su funcionamiento para auto-corregirse."},
      {term:"Entropía",def:"Tendencia natural al desorden y la desintegración. Los sistemas abiertos combaten la entropía con inputs del entorno."},
      {term:"Sinergia",def:"El todo es mayor que la suma de las partes."},
    ],
    parametros:[
      {p:"Elementos de entrada (Inputs)",desc:"Recursos que ingresan al sistema desde el ambiente"},
      {p:"Procesamiento",desc:"Transformación de los inputs en outputs"},
      {p:"Elementos de salida (Outputs)",desc:"Resultados del proceso que se entregan al ambiente"},
      {p:"Retroalimentación",desc:"Información sobre los outputs que vuelve al sistema para corregirlo"},
      {p:"Ambiente",desc:"Contexto externo con el que el sistema interactúa permanentemente"},
    ],
    principios:[
      "Las organizaciones son sistemas ABIERTOS que interactúan con el ambiente",
      "Se adaptan al medio ambiente para sobrevivir y crecer",
      "Compiten con otros sistemas del entorno",
      "La homeostasis mantiene el equilibrio dinámico del sistema",
      "La sinergia: el todo organizacional es mayor que la suma de sus partes",
    ],
    contribuciones:[
      "Marco conceptual integrador para todas las ciencias y la administración",
      "Base teórica de la informática y computación empresarial",
      "Visión holística e interdependiente de la organización y su entorno",
    ],
    criticas:[
      "Nivel de abstracción muy alto, difícil de operacionalizar en la práctica",
      "No siempre explica el comportamiento humano dentro del sistema",
    ],
    resumenExamen:[
      "Organizaciones = SISTEMAS ABIERTOS que interactúan con el ambiente",
      "HOMEOSTASIS = equilibrio dinámico entre partes del sistema",
      "Parámetros: ENTRADA → PROCESAMIENTO → SALIDA → RETROALIMENTACIÓN + AMBIENTE",
      "Las organizaciones interactúan con el ambiente, SE ADAPTAN y COMPITEN",
      "TGS = base conceptual de la INFORMÁTICA y COMPUTACIÓN en empresas",
      "SINERGIA: el todo es mayor que la suma de las partes",
      "ENTROPÍA: tendencia al desorden que los sistemas abiertos combaten",
    ],
    confusionFrecuente:"Sistema ABIERTO, no cerrado. Las organizaciones interactúan con el ambiente. Un sistema cerrado no intercambia nada con el entorno, lo cual no describe a las empresas reales.",
    vf:[
      {q:"Las organizaciones son sistemas abiertos que interactúan con el ambiente.",r:true},
      {q:"La homeostasis es el proceso por el cual un sistema absorbe energía del entorno para crecer.",r:false,a:"La homeostasis es el EQUILIBRIO DINÁMICO entre partes del sistema."},
      {q:"Las organizaciones son sistemas cerrados que se autoabastecen.",r:false,a:"Son sistemas ABIERTOS: interactúan con el ambiente, se adaptan y compiten."},
      {q:"La sinergia establece que el todo es mayor que la suma de las partes.",r:true},
    ],
  },
];

// ─── SCHOOL DETAIL ────────────────────────────────────────────────────────────
function SchoolDetail({school,onBack}){
  const [tab,setTab]=useState("resumen");
  const [vfAns,setVfAns]=useState({});
  const [revealedItems,setRevealedItems]=useState({});

  const toggleReveal=(key)=>setRevealedItems(p=>({...p,[key]:!p[key]}));

  return(
    <div>
      <button onClick={onBack} style={{background:"none",border:`1px solid ${C.border}`,color:C.textMid,padding:"0.4rem 0.9rem",borderRadius:"4px",cursor:"pointer",fontSize:"0.75rem",fontFamily:"sans-serif",marginBottom:"1rem"}}>← Volver a todas las escuelas</button>
      
      <div style={{display:"flex",alignItems:"flex-start",gap:"1rem",flexWrap:"wrap",marginBottom:"1rem"}}>
        <div style={{fontSize:"2.5rem"}}>{school.icono}</div>
        <div style={{flex:1}}>
          <div style={{display:"flex",gap:"0.5rem",flexWrap:"wrap",marginBottom:"0.4rem"}}>
            <Tag color={school.color}>{school.tipo}</Tag>
            <Tag color={C.gold}>{school.periodo}</Tag>
          </div>
          <h1 style={{margin:"0 0 0.15rem",fontSize:"clamp(1.2rem,3vw,1.5rem)",color:C.text,fontWeight:"normal"}}>{school.nombre}</h1>
          <p style={{margin:0,color:school.color,fontSize:"0.82rem",fontFamily:"sans-serif"}}>{school.autor} · {school.vida}</p>
        </div>
      </div>

      <div style={{background:`${school.color}11`,border:`1px solid ${school.color}44`,borderLeft:`3px solid ${school.color}`,borderRadius:"4px",padding:"0.7rem 1rem",marginBottom:"1.2rem"}}>
        <p style={{margin:"0 0 0.2rem",fontSize:"0.57rem",color:school.color,fontFamily:"sans-serif",letterSpacing:"0.15em",textTransform:"uppercase"}}>📌 ÉNFASIS DEL PROFESOR</p>
        <p style={{margin:0,color:C.text,fontSize:"0.82rem",fontFamily:"sans-serif",fontStyle:"italic"}}>{school.fraseProf}</p>
      </div>

      <div style={{display:"flex",borderBottom:`1px solid ${C.border}`,marginBottom:"1.5rem",overflowX:"auto"}}>
        {[["resumen","📖 Resumen"],["keywords","⭐ Palabras clave"],["examen","📋 Para el examen"],["practica","✏️ Práctica"]].map(([id,label])=>(
          <button key={id} onClick={()=>setTab(id)} style={{background:"none",border:"none",borderBottom:tab===id?`2px solid ${school.color}`:"2px solid transparent",color:tab===id?school.color:C.textDim,padding:"0.6rem 0.9rem",cursor:"pointer",fontSize:"0.7rem",fontFamily:"sans-serif",textTransform:"uppercase",fontWeight:tab===id?"600":"400",whiteSpace:"nowrap"}}>{label}</button>
        ))}
      </div>

      {/* ── RESUMEN ── */}
      {tab==="resumen"&&(
        <div style={{display:"grid",gap:"1rem"}}>
          <Card><p style={{margin:0,fontStyle:"italic",color:C.textMid,fontSize:"0.85rem",lineHeight:1.65}}>{school.contexto}</p></Card>

          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:"0.7rem"}}>
            <Card style={{borderTop:`3px solid ${school.color}`}}><p style={{margin:"0 0 0.3rem",fontSize:"0.57rem",color:school.color,letterSpacing:"0.15em",fontFamily:"sans-serif",textTransform:"uppercase"}}>Visión del hombre</p><p style={{margin:0,color:C.text,fontSize:"0.88rem"}}>{school.hombre}</p></Card>
            <Card style={{borderTop:`3px solid ${school.color}`}}><p style={{margin:"0 0 0.3rem",fontSize:"0.57rem",color:school.color,letterSpacing:"0.15em",fontFamily:"sans-serif",textTransform:"uppercase"}}>Relación central</p><p style={{margin:0,color:C.text,fontSize:"0.82rem",fontFamily:"monospace",letterSpacing:"0.05em"}}>{school.relacion}</p></Card>
          </div>

          {school.definiciones&&(<div><SH>Definiciones clave</SH>{school.definiciones.map((d,i)=>(<div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,borderLeft:`3px solid ${school.color}`,borderRadius:"4px",padding:"0.7rem 1rem",marginBottom:"0.5rem"}}><span style={{color:school.color,fontWeight:"600",fontSize:"0.82rem"}}>{d.term}: </span><span style={{color:C.textMid,fontSize:"0.8rem",fontFamily:"sans-serif"}}>{d.def}</span></div>))}</div>)}

          {school.piramide&&(<div><SH>Pirámide de Maslow</SH><div style={{display:"grid",gap:"0.3rem"}}>{school.piramide.map((n,i)=>(<div key={i} style={{background:`${n.color}18`,border:`1px solid ${n.color}44`,borderRadius:"3px",padding:"0.55rem 1rem",marginLeft:`${(5-n.nivel)}rem`,marginRight:`${(5-n.nivel)}rem`}}><span style={{color:n.color,fontWeight:"600",fontSize:"0.78rem"}}>Nivel {n.nivel} – {n.nombre}: </span><span style={{color:C.textMid,fontSize:"0.75rem",fontFamily:"sans-serif"}}>{n.desc}</span></div>))}</div></div>)}

          {school.tiposAutoridad&&(<div><SH>Tipos de Dominación (Weber)</SH>{school.tiposAutoridad.map((t,i)=>(<div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,borderLeft:`3px solid ${school.color}`,borderRadius:"4px",padding:"0.7rem 1rem",marginBottom:"0.5rem"}}><p style={{margin:"0 0 0.2rem",color:school.color,fontSize:"0.82rem",fontWeight:"600"}}>{t.tipo}</p><p style={{margin:0,color:C.textMid,fontSize:"0.78rem",fontFamily:"sans-serif"}}>{t.desc}</p></div>))}</div>)}

          {school.id==="burocratica"&&(<div><SH>Sistema Mayor y Sistema Menor</SH><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:"0.7rem"}}>{[{t:"Sistema Mayor",c:C.purple,d:"Autoridad legal: reglamentos, normas, leyes, ordenanzas. Lo más valioso e importante del modelo de Weber. Nutre de autoridad a todos los cargos."},{t:"Sistema Menor",c:"#6A6A8E",d:"Estructura de la empresa: niveles, puestos y cargos con jerarquías. Se rige estrictamente por el Sistema Mayor."}].map((s,i)=>(<Card key={i} style={{borderTop:`3px solid ${s.c}`}}><p style={{margin:"0 0 0.3rem",color:s.c,fontWeight:"600",fontSize:"0.82rem"}}>{s.t}</p><p style={{margin:0,color:C.textMid,fontSize:"0.78rem",fontFamily:"sans-serif"}}>{s.d}</p></Card>))}</div></div>)}

          {school.autores&&(<div><SH>Autores y sus aportes</SH>{school.autores.map((a,i)=>(<div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,borderLeft:`3px solid ${school.color}`,borderRadius:"4px",padding:"0.7rem 1rem",marginBottom:"0.5rem"}}><p style={{margin:"0 0 0.15rem",color:school.color,fontWeight:"600",fontSize:"0.8rem"}}>{a.nombre}</p><p style={{margin:"0 0 0.2rem",color:C.textDim,fontSize:"0.7rem",fontFamily:"sans-serif",fontStyle:"italic"}}>{a.obra}</p><p style={{margin:0,color:C.textMid,fontSize:"0.78rem",fontFamily:"sans-serif"}}>{a.aporte}</p></div>))}</div>)}

          {school.modelosDecision&&(<div><SH>Modelos de decisión según estado de información</SH>{school.modelosDecision.map((m,i)=>(<div key={i} style={{display:"flex",alignItems:"center",gap:"1rem",padding:"0.65rem 1rem",background:C.surface,border:`1px solid ${C.border}`,borderBottom:"none",borderRadius:i===0?"4px 4px 0 0":i===3?"0 0 4px 4px":"0",marginBottom:"1px"}}><div style={{width:"8px",height:"8px",borderRadius:"50%",background:m.color,flexShrink:0,boxShadow:`0 0 6px ${m.color}66`}}/><div style={{flex:1}}><span style={{color:m.color,fontWeight:"600",fontSize:"0.8rem"}}>{m.estado}: </span><span style={{color:C.textMid,fontSize:"0.78rem",fontFamily:"sans-serif"}}>{m.desc}</span></div><span style={{fontSize:"0.65rem",color:C.textDim,fontFamily:"sans-serif",whiteSpace:"nowrap"}}>{m.nivel}</span></div>))}</div>)}

          {school.parametros&&(<div><SH>Parámetros del sistema</SH>{school.parametros.map((p,i)=>(<div key={i} style={{display:"flex",gap:"0.7rem",marginBottom:"0.5rem",background:C.surface,border:`1px solid ${C.border}`,borderLeft:`3px solid ${school.color}`,borderRadius:"3px",padding:"0.6rem 0.9rem"}}><span style={{color:school.color,minWidth:"1.4rem",fontSize:"0.72rem",fontWeight:"bold"}}>{i+1}.</span><div><p style={{margin:"0 0 0.1rem",color:C.text,fontSize:"0.8rem",fontWeight:"600"}}>{p.p}</p><p style={{margin:0,color:C.textMid,fontSize:"0.75rem",fontFamily:"sans-serif"}}>{p.desc}</p></div></div>))}</div>)}

          {school.funcionesEmpresa&&(<div><SH>6 Funciones de la empresa (Fayol)</SH><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:"0.5rem"}}>{school.funcionesEmpresa.map((f,i)=>(<div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:"3px",padding:"0.6rem 0.8rem"}}><p style={{margin:"0 0 0.15rem",color:"#D4A843",fontWeight:"600",fontSize:"0.78rem"}}>{f.f}</p><p style={{margin:0,color:C.textMid,fontSize:"0.73rem",fontFamily:"sans-serif"}}>{f.desc}</p></div>))}</div></div>)}

          {school.situacionesNuevas&&(<div><SH>Nuevas situaciones que impulsaron la escuela</SH>{school.situacionesNuevas.map((s,i)=>(<Bullet key={i} color={school.color}>{s}</Bullet>))}</div>)}
          {school.causas&&(<div><SH>Características organizacionales que motivaron la escuela</SH>{school.causas.map((c,i)=>(<Bullet key={i} color={school.color}>{c}</Bullet>))}</div>)}

          {school.principios&&(<div><SH>{school.id==="industrial"?"Los 14 principios de Fayol":school.id==="cientifica"?"Principios fundamentales de Taylor":"Ideas fundamentales"}</SH>{school.principios.map((p,i)=>{const isObj=typeof p==="object";return(<div key={i} style={{display:"flex",gap:"0.7rem",marginBottom:"0.4rem",background:C.surface,border:`1px solid ${C.border}`,borderRadius:"3px",padding:"0.6rem 0.9rem"}}><span style={{color:school.color,minWidth:"1.6rem",fontFamily:"sans-serif",fontSize:"0.7rem",fontWeight:"bold"}}>{isObj?p.num+".":`${i+1}.`}</span><div>{isObj&&<p style={{margin:"0 0 0.1rem",color:C.text,fontSize:"0.8rem",fontWeight:"600"}}>{p.titulo}</p>}<p style={{margin:0,color:C.textMid,fontSize:"0.77rem",fontFamily:"sans-serif"}}>{isObj?p.desc:p}</p></div></div>);})}
          </div>)}

          {school.metodologia&&(<div><SH>Metodología operativa de Taylor</SH>{school.metodologia.map((m,i)=>(<Bullet key={i} color={school.color}>{m}</Bullet>))}</div>)}

          {school.restricciones&&(<div><SH>Restricciones del modelo burocrático</SH>{school.restricciones.map((r,i)=>(<Check key={i} ok={false}>{r}</Check>))}</div>)}

          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"0.8rem"}}>
            <div><SH>Contribuciones</SH>{(school.contribuciones||[]).map((c,i)=>(<Check key={i} ok={true}>{c}</Check>))}</div>
            <div><SH>Críticas y limitaciones</SH>{(school.criticas||[]).map((c,i)=>(<Check key={i} ok={false}>{c}</Check>))}</div>
          </div>
        </div>
      )}

      {/* ── KEYWORDS ── */}
      {tab==="keywords"&&(
        <div>
          <SH>Palabras clave para el examen</SH>
          <p style={{color:C.textMid,fontSize:"0.78rem",fontFamily:"sans-serif",marginBottom:"1rem"}}>Estas son las palabras exactas que el profesor usa en los blancos. Memorizalas tal cual.</p>
          <div style={{display:"flex",flexWrap:"wrap",gap:"0.6rem",marginBottom:"2rem"}}>
            {school.keywords.map((k,i)=>(<span key={i} style={{background:C.kwBg,color:C.kw,border:`1px solid ${C.kw}55`,padding:"0.4rem 0.9rem",borderRadius:"3px",fontSize:"0.8rem",fontFamily:"sans-serif",fontWeight:"600"}}>⭐ {k}</span>))}
          </div>
          <SH>Frases incompletas al estilo del examen</SH>
          <div style={{display:"grid",gap:"0.8rem"}}>
            {(school.resumenExamen||[]).map((frase,i)=>{
              const key=`kw-${school.id}-${i}`;
              const isRev=revealedItems[key];
              const words=frase.split(" ");
              const uppercasePattern=/^[A-ZÁÉÍÓÚ][A-ZÁÉÍÓÚ\s/–]+[A-ZÁÉÍÓÚ]$/;
              return(
                <Card key={i}>
                  <p style={{margin:"0 0 0.7rem",color:C.text,fontSize:"0.85rem",fontFamily:"sans-serif",lineHeight:1.6}}>
                    {isRev?frase.split(/([A-ZÁÉÍÓÚ][A-ZÁÉÍÓÚ\s/–]+[A-ZÁÉÍÓÚ])/).map((part,j)=>(uppercasePattern.test(part.trim())&&part.trim().length>2?<KW key={j}>{part}</KW>:<span key={j}>{part}</span>)):frase.replace(/[A-ZÁÉÍÓÚ][A-ZÁÉÍÓÚ\s/–]+[A-ZÁÉÍÓÚ]/g,"_______")}
                  </p>
                  <button onClick={()=>toggleReveal(key)} style={{background:isRev?`${school.color}22`:C.surface,border:`1px solid ${school.color}55`,color:school.color,padding:"0.3rem 0.8rem",borderRadius:"3px",cursor:"pointer",fontSize:"0.7rem",fontFamily:"sans-serif"}}>{isRev?"Ocultar respuesta":"Ver respuesta"}</button>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* ── PARA EL EXAMEN ── */}
      {tab==="examen"&&(
        <div>
          <SH>Resumen para el examen</SH>
          <p style={{color:C.textMid,fontSize:"0.78rem",fontFamily:"sans-serif",marginBottom:"1rem"}}>Frases más representativas. Las palabras en <span style={{color:C.kw,fontWeight:"bold"}}>dorado</span> son las que van en los blancos del "Complete la frase".</p>
          <div style={{display:"grid",gap:"0.5rem",marginBottom:"1.5rem"}}>
            {(school.resumenExamen||[]).map((item,i)=>(
              <div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,borderLeft:`3px solid ${school.color}`,borderRadius:"4px",padding:"0.7rem 1rem",display:"flex",gap:"0.7rem",alignItems:"flex-start"}}>
                <span style={{color:school.color,fontSize:"0.65rem",fontFamily:"sans-serif",marginTop:"0.2rem",flexShrink:0}}>{i+1}.</span>
                <p style={{margin:0,fontSize:"0.83rem",fontFamily:"sans-serif",lineHeight:1.55,color:C.text}}>
                  {item.split(/([A-ZÁÉÍÓÚ][A-ZÁÉÍÓÚ\s/–]+[A-ZÁÉÍÓÚ])/).map((part,j)=>{const up=/^[A-ZÁÉÍÓÚ][A-ZÁÉÍÓÚ\s/–]+[A-ZÁÉÍÓÚ]$/.test(part.trim())&&part.trim().length>2;return up?<KW key={j}>{part}</KW>:<span key={j}>{part}</span>;})}
                </p>
              </div>
            ))}
          </div>

          <SH>⚠️ Confusión más frecuente de esta escuela</SH>
          <div style={{background:`${C.red}11`,border:`1px solid ${C.red}33`,borderRadius:"6px",padding:"1rem"}}>
            <p style={{margin:0,color:C.textMid,fontSize:"0.82rem",fontFamily:"sans-serif",lineHeight:1.6}}>{school.confusionFrecuente}</p>
          </div>
        </div>
      )}

      {/* ── PRÁCTICA ── */}
      {tab==="practica"&&(
        <div>
          <SH>Práctica de la escuela</SH>
          {(school.vf||[]).map((q,i)=>{
            const ans=vfAns[i];const answered=ans!==undefined;const correct=ans===q.r;
            return(
              <Card key={i} style={{marginBottom:"0.8rem",borderLeft:answered?`3px solid ${correct?C.green:C.red}`:`3px solid ${C.border}`}}>
                <p style={{margin:"0 0 0.7rem",color:C.text,fontSize:"0.85rem",fontFamily:"sans-serif",lineHeight:1.5}}>{q.q}</p>
                <div style={{display:"flex",gap:"0.5rem",marginBottom:answered?"0.6rem":0}}>
                  {[true,false].map(val=>(<button key={val.toString()} onClick={()=>setVfAns(p=>({...p,[i]:val}))} style={{background:ans===val?(val?`${C.green}33`:`${C.red}33`):C.surface,border:`1px solid ${ans===val?(val?C.green:C.red):C.border}`,color:ans===val?(val?C.green:C.red):C.textMid,padding:"0.35rem 0.8rem",borderRadius:"3px",cursor:"pointer",fontSize:"0.78rem",fontFamily:"sans-serif"}}>{val?"✓ Verdadero":"✗ Falso"}</button>))}
                </div>
                {answered&&(<div style={{background:correct?"#3FB95018":"#F8514918",border:`1px solid ${correct?C.green:C.red}44`,borderRadius:"3px",padding:"0.5rem 0.7rem"}}><p style={{margin:0,color:correct?C.green:C.red,fontSize:"0.78rem",fontFamily:"sans-serif"}}>{correct?"✓ Correcto":"✗ Incorrecto"}{!correct&&q.a&&` — ${q.a}`}</p></div>)}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── ESCUELAS ─────────────────────────────────────────────────────────────────
function EscuelasView(){
  const [view,setView]=useState("timeline");
  const school=SCHOOLS.find(s=>s.id===view);
  if(school)return <SchoolDetail school={school} onBack={()=>setView("timeline")}/>;

  return(
    <div>
      <div style={{display:"flex",gap:"0.5rem",marginBottom:"1.5rem",flexWrap:"wrap"}}>
        {[["timeline","📊 Línea de tiempo"],["compare","⚖️ Comparativo"]].map(([id,label])=>(
          <button key={id} onClick={()=>setView(id)} style={{background:view===id?`${C.gold}22`:C.surface,border:`1px solid ${view===id?C.gold:C.border}`,color:view===id?C.gold:C.textMid,padding:"0.45rem 1rem",borderRadius:"4px",cursor:"pointer",fontSize:"0.75rem",fontFamily:"sans-serif"}}>{label}</button>
        ))}
      </div>

      {view==="timeline"&&(
        <div>
          <SH>Evolución cronológica de las escuelas</SH>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:"0.7rem",marginBottom:"1.2rem"}}>
            {[["FORMAL",C.orange,"Estructura, normas, métodos. El hombre = recurso."],["INFORMAL",C.green,"Factor humano. El hombre = elemento más importante."]].map(([l,c,d])=>(<div key={l} style={{background:`${c}11`,border:`1px solid ${c}33`,borderRadius:"4px",padding:"0.6rem 0.9rem"}}><Tag color={c}>{l}</Tag><p style={{margin:"0.4rem 0 0",fontSize:"0.72rem",color:C.textMid,fontFamily:"sans-serif"}}>{d}</p></div>))}
          </div>
          <div style={{position:"relative",paddingLeft:"1.5rem"}}>
            <div style={{position:"absolute",left:"0.4rem",top:0,bottom:0,width:"2px",background:`linear-gradient(to bottom,${C.orange},${C.blue},${C.red})`}}/>
            {SCHOOLS.map(s=>(
              <div key={s.id} style={{display:"flex",gap:"0.8rem",alignItems:"flex-start",marginBottom:"0.7rem"}}>
                <div style={{width:"10px",height:"10px",borderRadius:"50%",background:s.color,flexShrink:0,marginTop:"0.9rem",boxShadow:`0 0 8px ${s.color}88`}}/>
                <button onClick={()=>setView(s.id)} style={{background:C.surface,border:`1px solid ${C.border}`,borderLeft:`3px solid ${s.color}`,borderRadius:"4px",padding:"0.8rem 1rem",cursor:"pointer",textAlign:"left",flex:1}} onMouseEnter={e=>{e.currentTarget.style.background=C.surface2}} onMouseLeave={e=>{e.currentTarget.style.background=C.surface}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.3rem",marginBottom:"0.3rem"}}>
                    <span style={{color:C.text,fontSize:"0.88rem"}}>{s.icono} {s.nombre}</span>
                    <div style={{display:"flex",gap:"0.3rem"}}><Tag color={s.tipo==="FORMAL"?C.orange:C.green}>{s.tipo}</Tag><Tag color={s.color}>{s.periodo}</Tag></div>
                  </div>
                  <p style={{margin:"0 0 0.4rem",color:C.textMid,fontSize:"0.73rem",fontFamily:"sans-serif"}}><strong style={{color:s.color}}>{s.autor.split(",")[0]}</strong></p>
                  <div style={{display:"flex",flexWrap:"wrap",gap:"0.3rem"}}>
                    {s.keywords.slice(0,4).map((k,i)=>(<span key={i} style={{background:C.kwBg,color:C.kw,border:`1px solid ${C.kw}33`,padding:"1px 5px",borderRadius:"2px",fontSize:"0.62rem",fontFamily:"sans-serif"}}>⭐ {k}</span>))}
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {view==="compare"&&(
        <div>
          <SH>Cuadro comparativo entre escuelas</SH>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:"0.68rem",fontFamily:"sans-serif"}}>
              <thead>
                <tr>
                  {["Aspecto",...SCHOOLS.map(s=>`${s.icono}`)].map((h,i)=>(
                    <th key={i} style={{padding:"0.55rem 0.5rem",textAlign:i===0?"left":"center",background:C.surface,color:i===0?C.gold:SCHOOLS[i-1]?.color,borderBottom:`2px solid ${i===0?C.gold:(SCHOOLS[i-1]?.color||C.border)}55`,whiteSpace:"nowrap",fontSize:i===0?"0.6rem":"0.9rem"}}>{h}{i>0&&<div style={{fontSize:"0.55rem",color:SCHOOLS[i-1]?.color,letterSpacing:0}}>{SCHOOLS[i-1]?.nombre.split(" ")[0]}</div>}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  {a:"Tipo",vals:SCHOOLS.map(s=>s.tipo)},
                  {a:"Período",vals:SCHOOLS.map(s=>s.periodo)},
                  {a:"Visión hombre",vals:["Máquina","Recurso","Ser social","Recurso","Recurso obediente","Ser con necesidades","Decisor limitado","Componente"]},
                  {a:"Autoridad",vals:["Sup. funcional","Jerarquía","Liderazgo informal","Principios","Poder/obediencia","Motivacional","Influencia aceptada","Coordinación"]},
                  {a:"Objetivo",vals:["Maximizar","Maximizar","Bienestar grupal","Maximizar","Cumplir normas","Autorrealización","Satisfacer","Adaptación"]},
                  {a:"Rigor científico",vals:["Medio","Bajo","Experimental","Bajo","Medio","Medio","Alto ★","Alto"]},
                ].map((row,i)=>(
                  <tr key={i} style={{borderBottom:`1px solid ${C.border}`}}>
                    <td style={{padding:"0.5rem 0.6rem",color:C.gold,fontWeight:"600",whiteSpace:"nowrap"}}>{row.a}</td>
                    {row.vals.map((v,j)=>(<td key={j} style={{padding:"0.5rem 0.4rem",color:C.textMid,textAlign:"center",fontSize:"0.67rem"}}>{v}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PRÁCTICA VIEW ────────────────────────────────────────────────────────────
function PracticaView(){
  const [nivel,setNivel]=useState("facil");
  const [answers,setAnswers]=useState({});
  const [score,setScore]=useState(null);
  const qs=QUESTIONS[nivel];
  const allAnswered=Object.keys(answers).length===qs.length;
  const calcScore=()=>{let c=0;qs.forEach((q,i)=>{if(answers[i]===q.r)c++;});setScore(c);};
  const reset=()=>{setAnswers({});setScore(null);};
  const changeNivel=(n)=>{setNivel(n);setAnswers({});setScore(null);};

  const nivelInfo={
    facil:{label:"🟢 Fácil",desc:"Identificación directa de conceptos",color:C.green,n:QUESTIONS.facil.length},
    medio:{label:"🟡 Medio",desc:"Confusiones entre escuelas (estilo UNSAM)",color:C.gold,n:QUESTIONS.medio.length},
    dificil:{label:"🔴 Difícil",desc:"Distinciones finas y conceptos profundos",color:C.red,n:QUESTIONS.dificil.length},
  };

  return(
    <div>
      <SH>Práctica de examen por niveles</SH>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"0.6rem",marginBottom:"1.5rem"}}>
        {Object.entries(nivelInfo).map(([id,info])=>(
          <button key={id} onClick={()=>changeNivel(id)} style={{background:nivel===id?`${info.color}22`:C.surface,border:`1px solid ${nivel===id?info.color:C.border}`,borderTop:nivel===id?`3px solid ${info.color}`:"3px solid transparent",borderRadius:"4px",padding:"0.7rem 0.5rem",cursor:"pointer",textAlign:"center"}}>
            <p style={{margin:"0 0 0.2rem",color:nivel===id?info.color:C.textMid,fontSize:"0.78rem",fontFamily:"sans-serif",fontWeight:"600"}}>{info.label}</p>
            <p style={{margin:"0 0 0.2rem",color:C.textDim,fontSize:"0.62rem",fontFamily:"sans-serif"}}>{info.desc}</p>
            <p style={{margin:0,color:info.color,fontSize:"0.65rem",fontFamily:"sans-serif"}}>{info.n} preguntas</p>
          </button>
        ))}
      </div>

      {score!==null&&(
        <div style={{background:score/qs.length>=0.8?`${C.green}22`:score/qs.length>=0.6?`${C.gold}22`:`${C.red}22`,border:`1px solid ${score/qs.length>=0.8?C.green:score/qs.length>=0.6?C.gold:C.red}`,borderRadius:"6px",padding:"1rem",marginBottom:"1.5rem",textAlign:"center"}}>
          <p style={{margin:0,fontSize:"2rem",color:score/qs.length>=0.8?C.green:score/qs.length>=0.6?C.gold:C.red,fontWeight:"bold"}}>{score}/{qs.length}</p>
          <p style={{margin:"0.3rem 0 0.6rem",color:C.textMid,fontSize:"0.82rem",fontFamily:"sans-serif"}}>{score/qs.length>=0.8?"Excelente 🎉":score/qs.length>=0.6?"Bien, seguí repasando 👍":"Repasá los marcados en rojo 📚"}</p>
          <button onClick={reset} style={{background:C.surface,border:`1px solid ${C.border}`,color:C.textMid,padding:"0.4rem 1rem",borderRadius:"4px",cursor:"pointer",fontSize:"0.75rem",fontFamily:"sans-serif"}}>Reintentar</button>
        </div>
      )}

      <div style={{display:"grid",gap:"0.8rem"}}>
        {qs.map((q,i)=>{
          const ans=answers[i];const answered=ans!==undefined;const correct=ans===q.r;const revealed=score!==null;
          return(
            <Card key={i} style={{borderLeft:revealed?`3px solid ${correct?C.green:C.red}`:`3px solid ${C.border}`}}>
              <p style={{margin:"0 0 0.7rem",color:C.text,fontSize:"0.85rem",fontFamily:"sans-serif",lineHeight:1.5}}><span style={{color:C.textDim,marginRight:"0.5rem",fontSize:"0.7rem"}}>{i+1}.</span>{q.q}</p>
              <div style={{display:"flex",gap:"0.5rem",marginBottom:revealed&&(!correct||q.a)?"0.6rem":0}}>
                {[true,false].map(val=>(<button key={val.toString()} onClick={()=>{if(score===null)setAnswers(p=>({...p,[i]:val}));}} style={{background:ans===val?(val?`${C.green}33`:`${C.red}33`):C.surface,border:`1px solid ${revealed&&val===q.r?C.green:ans===val?(val?C.green:C.red):C.border}`,color:ans===val?(val?C.green:C.red):C.textMid,padding:"0.35rem 0.8rem",borderRadius:"3px",cursor:score===null?"pointer":"default",fontSize:"0.78rem",fontFamily:"sans-serif"}}>{val?"✓ V":"✗ F"}</button>))}
              </div>
              {revealed&&!correct&&q.a&&(<div style={{background:"#F8514918",border:"1px solid #F8514933",borderRadius:"3px",padding:"0.5rem 0.7rem"}}><p style={{margin:0,color:"#F8514999",fontSize:"0.78rem",fontFamily:"sans-serif"}}>💡 {q.a}</p></div>)}
              {revealed&&correct&&(<div style={{background:"#3FB95012",border:"1px solid #3FB95033",borderRadius:"3px",padding:"0.3rem 0.6rem"}}><p style={{margin:0,color:C.green,fontSize:"0.72rem",fontFamily:"sans-serif"}}>✓ Correcto{q.a&&` — ${q.a}`}</p></div>)}
            </Card>
          );
        })}
      </div>

      {!score&&(<button onClick={calcScore} disabled={!allAnswered} style={{marginTop:"1.2rem",background:allAnswered?C.gold:C.surface,border:`1px solid ${allAnswered?C.gold:C.border}`,color:allAnswered?C.bg:C.textDim,padding:"0.7rem 2rem",borderRadius:"4px",cursor:allAnswered?"pointer":"not-allowed",fontSize:"0.82rem",fontFamily:"sans-serif",fontWeight:"600",width:"100%"}}>{allAnswered?"Ver resultados":`Respondé todas (${Object.keys(answers).length}/${qs.length})`}</button>)}
    </div>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function HomeView({setSection}){
  return(
    <div>
      <div style={{textAlign:"center",marginBottom:"2rem"}}>
        <p style={{color:C.textDim,fontSize:"0.65rem",letterSpacing:"0.3em",fontFamily:"sans-serif",marginBottom:"0.5rem",textTransform:"uppercase"}}>UNSAM · Administración 1</p>
        <h1 style={{fontSize:"clamp(1.4rem,3.5vw,2.2rem)",color:C.text,margin:"0 0 0.4rem",fontWeight:"normal"}}>Portal de Estudio</h1>
        <p style={{color:C.textMid,fontSize:"0.8rem",fontFamily:"sans-serif",margin:0}}>Basado en clases, presentaciones del profesor y exámenes anteriores</p>
      </div>

      <div style={{background:`${C.gold}11`,border:`1px solid ${C.gold}33`,borderRadius:"6px",padding:"1rem 1.2rem",marginBottom:"1.5rem"}}>
        <p style={{margin:"0 0 0.5rem",fontSize:"0.6rem",color:C.gold,letterSpacing:"0.2em",fontFamily:"sans-serif",textTransform:"uppercase"}}>📋 Estilo del parcial UNSAM</p>
        <div style={{display:"flex",flexWrap:"wrap",gap:"0.5rem"}}>
          {[["Complete la frase","Términos exactos en blancos",C.blue],["Verdadero o Falso","Confusiones entre escuelas",C.green],["A desarrollar","Comparaciones entre escuelas",C.orange]].map(([t,d,c])=>(<div key={t} style={{background:`${c}11`,border:`1px solid ${c}33`,borderRadius:"3px",padding:"0.4rem 0.8rem"}}><p style={{margin:0,color:c,fontSize:"0.72rem",fontWeight:"600",fontFamily:"sans-serif"}}>{t}</p><p style={{margin:0,color:C.textMid,fontSize:"0.66rem",fontFamily:"sans-serif"}}>{d}</p></div>))}
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:"1rem",marginBottom:"1.5rem"}}>
        {[
          {id:"escuelas",icono:"🏛️",titulo:"Escuelas de la Administración",desc:"Línea de tiempo + comparativo + detalle expandido de cada escuela con contexto histórico, definiciones, autores, palabras clave y resumen para el examen.",color:C.gold,badge:"8 escuelas"},
          {id:"practica",icono:"✏️",titulo:"Práctica 3 niveles",desc:"Fácil → Medio → Difícil. V/F al estilo del parcial UNSAM con feedback y explicación de cada error.",color:C.green,badge:"Fácil · Medio · Difícil"},
        ].map(card=>(
          <button key={card.id} onClick={()=>setSection(card.id)} style={{background:C.surface,border:`1px solid ${C.border}`,borderTop:`3px solid ${card.color}`,borderRadius:"6px",padding:"1.4rem",cursor:"pointer",textAlign:"left"}} onMouseEnter={e=>{e.currentTarget.style.background=C.surface2}} onMouseLeave={e=>{e.currentTarget.style.background=C.surface}}>
            <div style={{fontSize:"2rem",marginBottom:"0.6rem"}}>{card.icono}</div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"0.4rem"}}>
              <h3 style={{margin:0,color:C.text,fontSize:"0.95rem",fontWeight:"normal"}}>{card.titulo}</h3>
              <Tag color={card.color}>{card.badge}</Tag>
            </div>
            <p style={{margin:0,color:C.textMid,fontSize:"0.78rem",lineHeight:1.5,fontFamily:"sans-serif"}}>{card.desc}</p>
          </button>
        ))}
      </div>

      <SH>Confusiones más frecuentes en el parcial</SH>
      {[
        {conf:"Taylor = primer intento científico → normalizar PROCESOS PRODUCTIVOS para aumentar eficiencia",fix:"Ese enunciado es FALSO como descripción de la T. Organización. Taylor normaliza procesos FABRILES. Simon crea el primer modelo integrador sobre el COMPORTAMIENTO organizacional.",color:C.red},
        {conf:"Hombre administrativo = Escuela Clásica",fix:"FALSO. El hombre administrativo (racionalidad limitada) es de SIMON (T. Organización). La Clásica ve al hombre como MÁQUINA DE PRODUCCIÓN.",color:C.red},
        {conf:"SGM = MENOR automatización → Escuela Neoclásica",fix:"FALSO. Fue la MAYOR automatización la que impulsó la Neoclásica. La respuesta fue a MÁS automatización, no menos.",color:C.red},
        {conf:"Formal vs. Informal: ¿cuáles son cuáles?",fix:"FORMALES: Clásica, Neoclásica, Burocrática, T.Organización, Sistemas → eficiencia/estructura/normas. INFORMALES: RR.HH., Psicología y Sociología → factor humano.",color:C.gold},
      ].map((c,i)=>(<div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,borderLeft:`3px solid ${c.color}`,borderRadius:"4px",padding:"0.8rem 1rem",marginBottom:"0.6rem"}}><p style={{margin:"0 0 0.3rem",color:c.color,fontSize:"0.78rem",fontWeight:"600",fontFamily:"sans-serif"}}>⚠️ {c.conf}</p><p style={{margin:0,color:C.textMid,fontSize:"0.75rem",fontFamily:"sans-serif"}}>→ {c.fix}</p></div>))}
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App(){
  const [section,setSection]=useState("home");
  return(
    <div style={{fontFamily:"'Georgia','Times New Roman',serif",background:C.bg,minHeight:"100vh",color:C.text}}>
      <nav style={{background:C.surface,borderBottom:`1px solid ${C.border}`,padding:"0 1.2rem",display:"flex",alignItems:"center",position:"sticky",top:0,zIndex:100}}>
        <div style={{padding:"0.7rem 1rem 0.7rem 0",borderRight:`1px solid ${C.border}`,marginRight:"0.5rem"}}><p style={{margin:0,fontSize:"0.75rem",color:C.gold,fontFamily:"sans-serif",fontWeight:"600"}}>📚 ADM 1</p></div>
        {[{id:"home",label:"Inicio"},{id:"escuelas",label:"Escuelas"},{id:"practica",label:"Práctica"}].map(item=>(<button key={item.id} onClick={()=>setSection(item.id)} style={{background:"none",border:"none",borderBottom:section===item.id?`2px solid ${C.gold}`:"2px solid transparent",color:section===item.id?C.gold:C.textMid,padding:"0.75rem 0.8rem",cursor:"pointer",fontSize:"0.72rem",fontFamily:"sans-serif",letterSpacing:"0.08em",textTransform:"uppercase",fontWeight:"500"}}>{item.label}</button>))}
      </nav>
      <div style={{maxWidth:"860px",margin:"0 auto",padding:"1.5rem 1rem 3rem"}}>
        {section==="home"&&<HomeView setSection={setSection}/>}
        {section==="escuelas"&&<EscuelasView/>}
        {section==="practica"&&<PracticaView/>}
      </div>
      <div style={{textAlign:"center",padding:"1rem",borderTop:`1px solid ${C.border}`}}><p style={{margin:0,fontSize:"0.62rem",color:C.textDim,fontFamily:"sans-serif"}}>Hermida, Serra & Kastika · Robbins · Presentaciones del docente · UNSAM</p></div>
    </div>
  );
}
