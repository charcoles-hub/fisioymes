// Contenido por idioma. CA = primario (original de fisioymes.com). ES = versión oficial de la web.
export type Lang = 'ca' | 'es';

// Prefijo base del despliegue (p.ej. '/fisioymes/' en GitHub Pages, '/' en dominio propio).
const B = import.meta.env.BASE_URL;

// Estilo caligráfico (Dancing Script) en los títulos: envuelve una palabra clave en <span class="calli">.
// Por defecto la última palabra del título; overrides para los que no encajan ahí.
const calliOverride: Record<string, string> = {
  'Lesions més freqüents que tractem': 'Lesions',
  'Lesiones más frecuentes que tratamos': 'Lesiones',
  'Tens una mútua amb reemborsament?': 'mútua',
  '¿Tienes una mutua con reembolso?': 'mutua',
  'Avisos legals': 'Avisos',
  'Avisos legales': 'Avisos',
};
export function calliTitle(s: string): string {
  const word = calliOverride[s] ?? s.split(' ').pop()!;
  const i = s.indexOf(word);
  if (i < 0) return s;
  return s.slice(0, i) + '<span class="calli">' + word + '</span>' + s.slice(i + word.length);
}

// Slugs de cada página por idioma (rutas estáticas → buen SEO local).
export const routes: Record<Lang, Record<string, string>> = {
  ca: { home: B, treatments: B + 'tractaments/', team: B + 'equip/', clinic: B + 'la-clinica/', prices: B + 'tarifes/', classes: B + 'classes-dirigides/', booking: B + 'reservar-cites/', legal: B + 'avisos-legals/' },
  es: { home: B + 'es/', treatments: B + 'es/tratamientos/', team: B + 'es/equipo/', clinic: B + 'es/la-clinica/', prices: B + 'es/tarifas/', classes: B + 'es/clases-dirigidas/', booking: B + 'es/reservar-citas/', legal: B + 'es/avisos-legales/' },
};

// Calendari setmanal de classes dirigides (igual en CA i ES; els noms de classe no es tradueixen).
// dies: 0 = Dilluns … 4 = Divendres. Cada cel·la referencia una clau de `classKinds`.
export const classSchedule = {
  hours: ['09:00', '10:00', '12:00', '13:00', '18:00', '19:00'],
  // Franja de tarda: la fila que obre el bloc de tarda porta un separador visual.
  afternoonFrom: '18:00',
  kinds: {
    pilates: { label: 'Pilates', tone: 'soft' },
    forca: { label: 'Força funcional', tone: 'strong' },
    reactivat: { label: "Reactiva't", tone: 'grey' },
  } as Record<string, { label: string; tone: 'soft' | 'strong' | 'grey' }>,
  // [hora]: { dia: clau }
  cells: {
    '09:00': { 1: 'pilates' },
    '10:00': { 1: 'pilates', 4: 'pilates' },
    '12:00': { 4: 'forca' },
    '13:00': { 2: 'reactivat' },
    '18:00': { 0: 'pilates', 1: 'forca', 2: 'pilates', 3: 'pilates' },
    '19:00': { 0: 'pilates', 3: 'pilates' },
  } as Record<string, Record<number, string>>,
};

// Consentimiento del formulario (1.ª capa, LOPDGDD). Texto literal de la asesoría del cliente:
// se muestra igual en las dos versiones del sitio, no se traduce.
export const consent = {
  heading: 'PROTECCIÓN DE DATOS:',
  intro: 'De conformidad con las normativas de protección de datos, le facilitamos la siguiente información del tratamiento:',
  items: [
    'Responsable: FISIOYMES READEP S.L.P.',
    'Fines del tratamiento: mantener una relación comercial y enviar comunicaciones de productos o servicios',
    'Derechos que le asisten: acceso, rectificación, portabilidad, supresión, limitación y oposición',
  ],
  more: 'Más información del tratamiento en la',
  moreLink: 'Política de privacidad',
  check: 'Acepto el tratamiento de mis datos para el envío de comunicaciones de productos o servicios',
};

export const t = {
  ca: {
    langName: 'CA',
    other: { code: 'es', name: 'ES' },
    nav: { home: 'Inici', treatments: 'Tractaments', team: 'Equip', clinic: 'La Clínica', prices: 'Tarifes', classes: 'Classes', booking: 'Reservar Cita' },
    cta: { book: 'Reservar cita', contact: 'Contacte', whatsapp: 'Contacta per WhatsApp', seeTreatments: 'Veure tractaments', callUs: 'Truca’ns', seePrices: 'Veure tarifes', readMore: 'Veure més', zoom: 'Ampliar imatge:', close: 'Tancar' },
    hero: {
      title: 'Benvingut/da a Fisioymés',
      text: 'Un equip compromès amb la teva salut. Apostem per una fisioteràpia basada en l’evidència, el tracte proper i tractaments adaptats a cada persona per ajudar-te a mantenir una vida activa i saludable.',
      ratingText: 'sobre {n} ressenyes a Google',
    },
    lesions: {
      title: 'Lesions més freqüents que tractem',
      subtitle: 'Recuperem la teva mobilitat i el teu benestar amb un pla personalitzat. Toca cada lesió per saber-ne més.',
      more: 'Veure més lesions',
      items: [
        { name: 'Cervicàlgia', desc: 'Dolor al coll, causat per tensions o lesions als músculs i articulacions del coll. Pot empitjorar amb moviments específics.' },
        { name: 'Dorsàlgies', desc: 'Dolor a l’esquena per lesions musculars, hèrnies discals o problemes de la columna vertebral. Varia en intensitat i localització.' },
        { name: 'Lumbàlgies', desc: 'Dolor a la part baixa de l’esquena, sovint per esquinçaments als discos o problemes a les articulacions lumbars. Empitjora amb l’estrès o la mala postura.' },
        { name: 'Radiculopaties', desc: 'Dolors que afecten els nervis que surten de la columna, amb formigueig, entumiment o dolor que s’irradia cap a cames o braços.' },
        { name: 'Migranyes i cefalees tensionals', desc: 'Mals de cap per tensió muscular, canvis hormonals o problemes de circulació. Atacs de dolor intens, sovint a un costat del cap.' },
        { name: 'Rigidesa articular', desc: 'Dificultat per moure una articulació per pèrdua de mobilitat. Causada per lesions, artritis o falta de lubricació articular.' },
        { name: 'Tendinopaties', desc: 'Inflamacions dels tendons, que connecten els músculs amb els ossos. Dolor i rigidesa, especialment després de l’activitat física.' },
        { name: 'Hèrnies discals', desc: 'Protrusions dels discos intervertebrals fora de la seva posició normal, que causen dolor i molèsties a l’esquena i les extremitats.' },
        { name: 'Sobrecàrregues musculars', desc: 'Lesions per ús excessiu d’un múscul o grup muscular, amb dolor, debilitat i rigidesa a la zona afectada.' },
        { name: 'Trencaments musculars', desc: 'Lesions que ocorren quan un múscul es trenca, amb dolor intens, immobilitat i debilitat a la zona afectada.' },
        { name: 'Limfedema', desc: 'Acumulació de líquid limfàtic. El drenatge limfàtic ajuda a eliminar-ne l’excés i alleuja el dolor i la inflamació.' },
        { name: 'Punts gallet', desc: 'Àrees sensibles als músculs que, en pressionar-les, poden causar dolor o molèsties en altres parts del cos.' },
        { name: 'Disfuncions del sòl pelvià', desc: 'Quan els músculs, lligaments i teixits del sòl pelvià no funcionen correctament. Donen suport a òrgans com la bufeta, l’úter i el recte.' },
        { name: 'Articulació temporomandibular', desc: 'Articulació que connecta la mandíbula amb el crani. El dolor pot venir de lesions, artritis, bruxisme o alteracions posturals.' },
        { name: 'Rehabilitació postquirúrgica', desc: 'Procés de recuperació i enfortiment després d’una cirurgia, per millorar la mobilitat, la funció i el benestar del pacient.' },
      ],
    },
    treatments: {
      title: 'Els nostres tractaments',
      subtitle: 'Teràpia manual i tecnologia avançada per reduir al màxim els temps de recuperació.',
      cards: [
        { name: 'Massatge terapèutic', img: B + 'assets/tx-massatge.jpg', text: 'La nostra eina més potent per tractar lesions musculars, tendinoses i lligamentoses. Personalitzat per a cada pacient: descontracturant, esportiu, relaxant o drenatge limfàtic.' },
        { name: 'Fisioteràpia esportiva', img: B + 'assets/tx-esportiva.jpg', text: 'Prevenció, tractament i rehabilitació de lesions en esportistes. Tècniques i exercicis per millorar força, flexibilitat i mobilitat, i optimitzar el rendiment.' },
        { name: 'Pilates terapèutic', img: B + 'assets/tx-pilates.jpg', text: 'Enforteix, flexibilitza i tonifica el teu cos amb classes adaptades al grup. La primera classe és gratuïta i sense compromís.', badge: '1a classe gratuïta' },
      ],
    },
    testimonials: { title: 'Què diuen de Fisioymés', subtitle: 'Ressenyes reals dels nostres pacients a Google.', swipe: 'Llisca per veure’n més' },
    contact: {
      title: 'Contacte',
      text: 'Tens algun dubte o necessites més informació? Som aquí per ajudar-te.',
      name: 'Nom', email: 'Correu electrònic', message: 'Missatge', send: 'Enviar',
      or: 'o', prefer: 'Prefereixes reservar directament?',
    },
    footer: { hours: 'Horari', closed: 'Tancat', follow: 'Segueix-nos', rights: 'Tots els drets reservats.', tagline: 'Fisioteràpia esportiva · Pilates · Massatge terapèutic' },
    legal: { title: 'Avisos legals', subtitle: 'Avís legal, política de privacitat i política de cookies de FISIOYMES READEP S.L.P. Textos facilitats en castellà per l’assessoria del centre i publicats de manera literal.', notice: 'Avís legal', privacy: 'Política de privacitat', cookies: 'Política de cookies', booking: 'Termes de reserva', panel: 'Panell de cookies' },
    days: ['Dilluns','Dimarts','Dimecres','Dijous','Divendres','Dissabte','Diumenge'],
    pages: {
      treatments: { title: 'Els nostres tractaments', subtitle: 'Teràpia manual i tecnologia avançada per reduir al màxim els temps de recuperació.' },
      team: { title: 'El nostre equip', intro: 'A Fisioymés treballem en equip per oferir una atenció personalitzada i de qualitat. Compartim coneixement i experiència clínica per dissenyar plans de tractament adaptats a cada pacient.' },
      clinic: { title: 'La clínica', subtitle: 'Fisioteràpia a Sant Cugat del Vallès amb tracte proper i tecnologia avançada.', galleryTitle: 'Les nostres instal·lacions' },
      prices: {
        title: 'Tarifes', subtitle: 'Preus clars i sense sorpreses.', note: 'Primera classe de pilates gratuïta.',
        insurance: {
          title: 'Tens una mútua amb reemborsament?',
          subtitle: 'Recupera fins al 80% del cost de la teva sessió de fisioteràpia.',
          p1: 'A la nostra clínica no treballem directament amb mútues, perquè això ens permet dedicar el temps necessari a cada pacient i oferir un tractament totalment personalitzat.',
          p2: 'Ara bé, si la teva pòlissa inclou reemborsament de despeses o lliure elecció de professionals, és molt probable que la teva asseguradora et retorni entre el 60% i el 80% del cost de la sessió (segons les condicions de la teva mútua).',
          stepsTitle: 'Com funciona?',
          steps: [
            { title: 'Comprova la teva pòlissa', text: 'Contacta amb la teva mútua i confirma que disposes de cobertura amb reemborsament o lliure elecció de professionals.' },
            { title: 'Reserva la teva visita', text: 'Realitza el teu tractament amb nosaltres amb la tranquil·litat de rebre una atenció individualitzada.' },
            { title: 'Rep la teva factura', text: 'En acabar la sessió, t’entregarem la factura amb totes les dades necessàries.' },
            { title: 'Sol·licita el reemborsament', text: 'Presenta la factura a la teva asseguradora perquè gestioni el retorn de l’import que et correspongui.' },
          ],
        },
      },
      booking: { title: 'Reservar cita', text: 'Reserva la teva cita online en menys d’un minut, quan et vagi bé.', fallback: 'Si no veus el sistema de reserva, obre’l aquí', phoneAlt: 'o truca’ns al', termsPre: 'En reservar, acceptes els', termsLink: 'termes i condicions de reserva online' },
      classes: {
        title: 'Classes dirigides',
        subtitle: 'Entrena en grups reduïts i sempre supervisat per fisioterapeutes. Adaptem cada sessió al teu nivell perquè progressis de manera segura.',
        scheduleLabel: 'Horari',
        calendarTitle: 'Horari setmanal',
        calendarNote: 'Places limitades. Consulta disponibilitat i reserva la teva plaça.',
        cta: 'Reserva la teva plaça',
        items: [
          {
            name: 'Pilates terapèutic',
            img: B + 'assets/class-pilates.webp',
            paras: [
              'Les sessions de Pilates terapèutic s’enfoquen a millorar la teva mobilitat, força i control corporal amb exercicis adaptats a les teves necessitats i capacitats. Treballem de manera progressiva i supervisada, perquè cada moviment es faci de forma segura, conscient i eficaç.',
              'Amb exercicis específics treballem la força, la mobilitat, l’estabilitat, el control postural, la coordinació i la respiració, parant especial atenció a la musculatura profunda de l’abdomen i a una correcta alineació corporal.',
              'Especialment indicat per a persones amb dolor d’esquena, molèsties cervicals o lumbars, alteracions posturals, pèrdua de mobilitat o debilitat muscular, i per a qui vol prevenir lesions o completar una fase de recuperació.',
              'Les sessions estan supervisades per fisioterapeutes, que adapten els exercicis i la intensitat segons les necessitats, limitacions i evolució de cada persona.',
            ],
            schedule: ['Dilluns 18:00 i 19:00', 'Dimarts 09:00, 10:00 i 18:00', 'Dimecres 18:00', 'Dijous 18:00 i 19:00', 'Divendres 10:00'],
          },
          {
            name: 'Força funcional',
            img: B + 'assets/class-forca.webp',
            paras: [
              'Les nostres classes de força estan pensades per a persones que volen mantenir-se actives, guanyar força i millorar la seva condició física d’una manera segura, progressiva i supervisada per un fisioterapeuta.',
              'Treballem en grups reduïts, fet que ens permet adaptar els exercicis al nivell i les capacitats de cada persona, controlar-ne l’execució i garantir una progressió adequada. Les sessions combinen força, estabilitat, equilibri, coordinació i mobilitat amb un treball dinàmic i funcional.',
              'L’entrenament es fa principalment en format circuit, alternant estacions de treball per exercitar de manera global les extremitats superiors i inferiors, el core i el sistema cardiovascular.',
              'Ideals tant per començar a entrenar amb seguretat com per mantenir o millorar la força, prevenir la pèrdua de massa muscular i conservar una bona capacitat funcional amb el pas dels anys.',
            ],
            schedule: ['Dimarts 18:00', 'Divendres 12:00'],
          },
          {
            name: 'Entrenament personal',
            img: B + 'assets/class-entrenament.webp',
            paras: [
              'Les sessions d’entrenament personal estan pensades per oferir-te un treball completament individualitzat, adaptat a la teva condició física, les teves necessitats i els objectius que vulguis assolir.',
              'Amb una planificació progressiva i supervisada treballem la força, la resistència, la mobilitat, la coordinació i l’equilibri, parant especial atenció a la correcta execució de cada exercici.',
              'Cada sessió es planteja específicament per a tu, ajustant exercicis, càrregues i intensitat segons la teva evolució, amb un seguiment professional continu que t’ajuda a mantenir la motivació i millorar la tècnica.',
              'Una bona opció tant si vols millorar la condició física, guanyar força, reduir greix o augmentar el rendiment esportiu, com si simplement vols mantenir-te actiu entrenant de manera controlada i segura.',
            ],
            schedule: ['Sessions individuals amb cita prèvia'],
          },
        ],
      },
    },
  },
  es: {
    langName: 'ES',
    other: { code: 'ca', name: 'CA' },
    nav: { home: 'Inicio', treatments: 'Tratamientos', team: 'Equipo', clinic: 'La Clínica', prices: 'Tarifas', classes: 'Clases', booking: 'Reservar Cita' },
    cta: { book: 'Reservar cita', contact: 'Contacto', whatsapp: 'Contacta por WhatsApp', seeTreatments: 'Ver tratamientos', callUs: 'Llámanos', seePrices: 'Ver tarifas', readMore: 'Ver más', zoom: 'Ampliar imagen:', close: 'Cerrar' },
    hero: {
      title: 'Bienvenido/a a Fisioymés',
      text: 'Un equipo comprometido con tu salud. Apostamos por una fisioterapia basada en la evidencia, el trato cercano y tratamientos adaptados a cada persona para ayudarte a mantener una vida activa y saludable.',
      ratingText: 'sobre {n} reseñas en Google',
    },
    lesions: {
      title: 'Lesiones más frecuentes que tratamos',
      subtitle: 'Recuperamos tu movilidad y bienestar con un plan personalizado. Toca cada lesión para saber más.',
      more: 'Ver más lesiones',
      items: [
        { name: 'Cervicalgia', desc: 'Dolor en el cuello, causado por tensiones o lesiones en los músculos y articulaciones. Puede empeorar con movimientos específicos.' },
        { name: 'Dorsalgias', desc: 'Dolor en la espalda por lesiones musculares, hernias discales o problemas de la columna vertebral. Varía en intensidad y localización.' },
        { name: 'Lumbalgias', desc: 'Dolor en la parte baja de la espalda, a menudo por desgarros en los discos o problemas en las articulaciones lumbares. Empeora con el estrés o la mala postura.' },
        { name: 'Radiculopatías', desc: 'Dolores que afectan a los nervios que salen de la columna, con hormigueo, entumecimiento o dolor que se irradia hacia piernas o brazos.' },
        { name: 'Migrañas y cefaleas tensionales', desc: 'Dolores de cabeza por tensión muscular, cambios hormonales o problemas de circulación. Ataques de dolor intenso, a menudo en un lado de la cabeza.' },
        { name: 'Rigidez articular', desc: 'Dificultad para mover una articulación por pérdida de movilidad. Causada por lesiones, artritis o falta de lubricación articular.' },
        { name: 'Tendinopatías', desc: 'Inflamaciones de los tendones, que conectan los músculos con los huesos. Dolor y rigidez, especialmente tras la actividad física.' },
        { name: 'Hernias discales', desc: 'Protrusiones de los discos intervertebrales fuera de su posición normal, que causan dolor y molestias en la espalda y las extremidades.' },
        { name: 'Sobrecargas musculares', desc: 'Lesiones por uso excesivo de un músculo o grupo muscular, con dolor, debilidad y rigidez en la zona afectada.' },
        { name: 'Roturas musculares', desc: 'Lesiones que ocurren cuando un músculo se rompe, con dolor intenso, inmovilidad y debilidad en la zona afectada.' },
        { name: 'Linfedema', desc: 'Acumulación de líquido linfático. El drenaje linfático ayuda a eliminar el exceso y alivia el dolor y la inflamación.' },
        { name: 'Puntos gatillo', desc: 'Áreas sensibles en los músculos que, al presionarlas, pueden causar dolor o molestias en otras partes del cuerpo.' },
        { name: 'Disfunciones del suelo pélvico', desc: 'Cuando los músculos, ligamentos y tejidos del suelo pélvico no funcionan correctamente. Dan soporte a órganos como la vejiga, el útero y el recto.' },
        { name: 'Articulación temporomandibular', desc: 'Articulación que conecta la mandíbula con el cráneo. El dolor puede venir de lesiones, artritis, bruxismo o alteraciones posturales.' },
        { name: 'Rehabilitación postquirúrgica', desc: 'Proceso de recuperación y fortalecimiento tras una cirugía, para mejorar la movilidad, la función y el bienestar del paciente.' },
      ],
    },
    treatments: {
      title: 'Nuestros tratamientos',
      subtitle: 'Terapia manual y tecnología avanzada para reducir al máximo los tiempos de recuperación.',
      cards: [
        { name: 'Masaje terapéutico', img: B + 'assets/tx-massatge.jpg', text: 'Nuestra herramienta más potente para tratar lesiones musculares, tendinosas y ligamentosas. Personalizado para cada paciente: descontracturante, deportivo, relajante o drenaje linfático.' },
        { name: 'Fisioterapia deportiva', img: B + 'assets/tx-esportiva.jpg', text: 'Prevención, tratamiento y rehabilitación de lesiones en deportistas. Técnicas y ejercicios para mejorar fuerza, flexibilidad y movilidad, y optimizar el rendimiento.' },
        { name: 'Pilates terapéutico', img: B + 'assets/tx-pilates.jpg', text: 'Fortalece, flexibiliza y tonifica tu cuerpo con clases adaptadas al grupo. La primera clase es gratuita y sin compromiso.', badge: '1ª clase gratis' },
      ],
    },
    testimonials: { title: 'Qué dicen de Fisioymés', subtitle: 'Reseñas reales de nuestros pacientes en Google.', swipe: 'Desliza para ver más' },
    contact: {
      title: 'Contacto',
      text: '¿Tienes alguna duda o necesitas más información? Estamos aquí para ayudarte.',
      name: 'Nombre', email: 'Correo electrónico', message: 'Mensaje', send: 'Enviar',
      or: 'o', prefer: '¿Prefieres reservar directamente?',
    },
    footer: { hours: 'Horario', closed: 'Cerrado', follow: 'Síguenos', rights: 'Todos los derechos reservados.', tagline: 'Fisioterapia deportiva · Pilates · Masaje terapéutico' },
    legal: { title: 'Avisos legales', subtitle: 'Aviso legal, política de privacidad y política de cookies de FISIOYMES READEP S.L.P., según los textos facilitados por la asesoría del centro.', notice: 'Aviso legal', privacy: 'Política de privacidad', cookies: 'Política de cookies', booking: 'Términos de reserva', panel: 'Panel de cookies' },
    days: ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'],
    pages: {
      treatments: { title: 'Nuestros tratamientos', subtitle: 'Terapia manual y tecnología avanzada para reducir al máximo los tiempos de recuperación.' },
      team: { title: 'Nuestro equipo', intro: 'En Fisioymés trabajamos en equipo para ofrecer una atención personalizada y de calidad. Compartimos conocimiento y experiencia clínica para diseñar planes de tratamiento adaptados a cada paciente.' },
      clinic: { title: 'La clínica', subtitle: 'Fisioterapia en Sant Cugat del Vallès con trato cercano y tecnología avanzada.', galleryTitle: 'Nuestras instalaciones' },
      prices: {
        title: 'Tarifas', subtitle: 'Precios claros y sin sorpresas.', note: 'Primera clase de pilates gratis.',
        insurance: {
          title: '¿Tienes una mutua con reembolso?',
          subtitle: 'Recupera hasta el 80% del coste de tu sesión de fisioterapia.',
          p1: 'En nuestra clínica no trabajamos directamente con mutuas, porque esto nos permite dedicar el tiempo necesario a cada paciente y ofrecer un tratamiento totalmente personalizado.',
          p2: 'Ahora bien, si tu póliza incluye reembolso de gastos o libre elección de profesionales, es muy probable que tu aseguradora te devuelva entre el 60% y el 80% del coste de la sesión (según las condiciones de tu mutua).',
          stepsTitle: '¿Cómo funciona?',
          steps: [
            { title: 'Comprueba tu póliza', text: 'Contacta con tu mutua y confirma que dispones de cobertura con reembolso o libre elección de profesionales.' },
            { title: 'Reserva tu visita', text: 'Realiza tu tratamiento con nosotros con la tranquilidad de recibir una atención individualizada.' },
            { title: 'Recibe tu factura', text: 'Al terminar la sesión, te entregaremos la factura con todos los datos necesarios.' },
            { title: 'Solicita el reembolso', text: 'Presenta la factura a tu aseguradora para que gestione la devolución del importe que te corresponda.' },
          ],
        },
      },
      booking: { title: 'Reservar cita', text: 'Reserva tu cita online en menos de un minuto, cuando mejor te vaya.', fallback: 'Si no ves el sistema de reserva, ábrelo aquí', phoneAlt: 'o llámanos al', termsPre: 'Al reservar, aceptas los', termsLink: 'términos y condiciones de reserva online' },
      classes: {
        title: 'Clases dirigidas',
        subtitle: 'Entrena en grupos reducidos y siempre supervisado por fisioterapeutas. Adaptamos cada sesión a tu nivel para que progreses de forma segura.',
        scheduleLabel: 'Horario',
        calendarTitle: 'Horario semanal',
        calendarNote: 'Plazas limitadas. Consulta disponibilidad y reserva tu plaza.',
        cta: 'Reserva tu plaza',
        items: [
          {
            name: 'Pilates terapéutico',
            img: B + 'assets/class-pilates.webp',
            paras: [
              'Nuestras sesiones de Pilates terapéutico están enfocadas a mejorar tu movilidad, fuerza y control corporal mediante ejercicios adaptados a tus necesidades y capacidades. Trabajamos de forma progresiva y supervisada, buscando que cada movimiento se realice de manera segura, consciente y eficaz.',
              'A través de ejercicios específicos trabajamos la fuerza, la movilidad, la estabilidad, el control postural, la coordinación y la respiración, prestando especial atención a la musculatura profunda del abdomen y a una correcta alineación corporal.',
              'Está especialmente indicado para personas con dolor de espalda, molestias cervicales o lumbares, alteraciones posturales, pérdida de movilidad o debilidad muscular, así como para quienes quieren prevenir lesiones o completar una fase de recuperación.',
              'Las sesiones están supervisadas por fisioterapeutas, que adaptan los ejercicios y su intensidad según las necesidades, limitaciones y evolución de cada persona.',
            ],
            schedule: ['Lunes 18:00 y 19:00', 'Martes 09:00, 10:00 y 18:00', 'Miércoles 18:00', 'Jueves 18:00 y 19:00', 'Viernes 10:00'],
          },
          {
            name: 'Fuerza funcional',
            img: B + 'assets/class-forca.webp',
            paras: [
              'Nuestras clases de fuerza están pensadas para personas que quieren mantenerse activas, ganar fuerza y mejorar su condición física de una manera segura, progresiva y supervisada por un fisioterapeuta.',
              'Trabajamos en grupos reducidos, lo que nos permite adaptar los ejercicios al nivel y las capacidades de cada persona, controlar su ejecución y garantizar una progresión adecuada. Las sesiones combinan fuerza, estabilidad, equilibrio, coordinación y movilidad con un trabajo dinámico y funcional.',
              'El entrenamiento se realiza principalmente en formato circuito, alternando estaciones de trabajo para ejercitar de forma global las extremidades superiores e inferiores, el core y el sistema cardiovascular.',
              'Ideales tanto para empezar a entrenar con seguridad como para mantener o mejorar la fuerza, prevenir la pérdida de masa muscular y conservar una buena capacidad funcional con el paso de los años.',
            ],
            schedule: ['Martes 18:00', 'Viernes 12:00'],
          },
          {
            name: 'Entrenamiento personal',
            img: B + 'assets/class-entrenament.webp',
            paras: [
              'Nuestras sesiones de entrenamiento personal están diseñadas para ofrecerte un trabajo completamente individualizado, adaptado a tu condición física, tus necesidades y los objetivos que quieras alcanzar.',
              'A través de una planificación progresiva y supervisada trabajamos la fuerza, la resistencia, la movilidad, la coordinación y el equilibrio, prestando especial atención a la correcta ejecución de cada ejercicio.',
              'Cada sesión se plantea específicamente para ti, ajustando ejercicios, cargas e intensidad en función de tu evolución, con un seguimiento profesional continuo que te ayuda a mantener la motivación y mejorar la técnica.',
              'Una buena opción tanto si quieres mejorar la condición física, ganar fuerza, reducir grasa o aumentar el rendimiento deportivo, como si simplemente quieres mantenerte activo entrenando de forma controlada y segura.',
            ],
            schedule: ['Sesiones individuales con cita previa'],
          },
        ],
      },
    },
  },
} as const;

// Reseñas reales de Google (se muestran en su idioma original en ambas versiones).
export const testimonials = [
  { name: 'Carlos de Viguri', text: 'Hasta ahora el mejor centro que he probado nunca, lo tienen absolutamente todo: amabilidad, comprensión y empatía irrefutable con el paciente. Entras con dolor y sales nuevo.' },
  { name: 'Victoria Corral', text: 'La rehabilitación de mi codo después de una fractura y operación muy complicada ha sido absolutamente excelente. La recuperación de la movilidad ha sobrepasado todas las expectativas médicas.' },
  { name: 'Isabel De Gregorio', text: 'Recomiendo totalmente este centro. Me atiende Diana, gran profesional experta en localizar y tratar las disfunciones con métodos eficaces. Muy contenta con los resultados.' },
  { name: 'Nil Jaimejuan', text: 'Fa anys que hi vaig i no puc estar més content. Tots són súper professionals i simpàtics. Recomano 100%. Tracte immillorable.' },
  { name: 'Anna Codes', text: 'Fa més d’un any que vaig a sessions de pilates i és el que m’ha anat millor. El tracte és excepcional i es respira un ambient molt agradable i familiar.' },
  { name: 'Teresa Gallego', text: 'Estoy muy contenta, me tratan genial. Tuve un ictus cerebral y poco a poco me estoy recuperando. No sabría pasar sin ellas.' },
];

// Horario (índice de día → texto). Domingo cerrado.
export const hours = ['9:00 – 21:00','9:00 – 21:00','9:00 – 21:00','9:00 – 21:00','9:00 – 20:00','10:00 – 14:00', null];

// ---- Contenido de páginas internas ----

export interface Treatment { name: string; img: string; text: string; }
export const treatmentsList: Record<Lang, Treatment[]> = {
  ca: [
    { name: 'Massatge terapèutic', img: B + 'assets/tx2-massatge.jpg', text: 'El massatge és la nostra eina terapèutica més potent per tractar tot tipus de lesions musculars, tendinoses i lligamentoses. És completament personalitzat per a cada pacient. Realitzem massatge descontracturant, esportiu, relaxant i drenatge limfàtic manual.' },
    { name: 'Fisioteràpia esportiva', img: B + 'assets/tx2-esportiva.jpg', text: 'Prevenció, tractament i rehabilitació de lesions en esportistes amb tècniques i exercicis específics per millorar força, flexibilitat i mobilitat, i optimitzar el rendiment.' },
    { name: 'Teràpia manual', img: B + 'assets/tx2-manual.jpg', text: 'Conjunt de tècniques aplicades amb les mans del fisioterapeuta per valorar, tractar i prevenir disfuncions musculoesquelètiques: mobilitzacions articulars, manipulacions i tècniques miofascials per modular el dolor, normalitzar el to muscular i millorar la mobilitat.' },
    { name: 'Radiofreqüència / Tecarteràpia', img: B + 'assets/tx2-tecarterapia.jpg', text: 'Tecnologia que utiliza corrents d’alta freqüència per generar un augment controlat de temperatura als teixits profunds. Estimula la microcirculació, incrementa l’oxigenació cel·lular i afavoreix la reparació tissular. Indicada en lesions agudes i cròniques.' },
    { name: 'Tractament del sòl pèlvic', img: B + 'assets/tx2-suelo-pelvico.jpeg', text: 'Durant l’embaràs i el postpart cuidem el cos de la dona: alleugem molèsties com el mal d’esquena i la tensió pèlvica, preparem el cos per al part i treballem la recuperació del sòl pelvià i la faixa abdominal.' },
    { name: 'Ones de xoc', img: B + 'assets/tx2-ondas-choque.jpg', text: 'Polsos acústics d’alta energia aplicats sobre la zona lesionada. Estimulen la circulació, promouen la regeneració cel·lular i ajuden a descompondre dipòsits de calci en tendons i lligaments. Indicades en tendinitis, fascitis plantar, epicondilitis, esperó calcani i contractures.' },
    { name: 'Magnetoteràpia', img: B + 'assets/tx2-magnetoterapia.jpg', text: 'Teràpia superinductiva basada en un camp electromagnètic d’alta intensitat. Alleuja el dolor, accelera la recuperació de fractures i edemes ossis, relaxa i estimula la musculatura i regenera el teixit, amb efecte neuromodulador.' },
    { name: 'Punció seca', img: B + 'assets/tx2-puncio-seca.jpg', text: 'Tècnica ràpida i efectiva en problemes musculars: actua sobre la placa motora del múscul i desencadena una reacció reflexa que baixa el to muscular. També tracta els punts gallet, causants de dolors referits.' },
    { name: 'Electròlisi percutània (EPTE)', img: B + 'assets/tx2-epte.jpg', text: 'Tècnica revolucionària per al tractament de tendinopaties. Aplica microcorrents a través d’una agulla d’acupuntura, de manera pràcticament indolora, per accedir al teixit danyat i induir-ne l’autorecuperació, escurçant els temps de recuperació.' },
    { name: 'Ecografia', img: B + 'assets/tx2-ecografia.jpg', text: 'Eina avançada de diagnòstic que visualitza en temps real músculs, tendons i lligaments. Permet identificar l’origen de la lesió, valorar-ne l’abast, fer seguiment de l’evolució i guiar amb precisió tècniques invasives.' },
    { name: 'Fisioestètica', img: B + 'assets/tx2-fisioestetica.webp', text: 'La fisioestètica és una especialitat de la fisioteràpia que combina tècniques manuals i tecnologia avançada per millorar la salut i la qualitat dels teixits. Realitzem tractaments corporals i facials, com el lifting facial amb INDIBA®, que estimula la producció de col·lagen i elastina, millora la fermesa de la pell, redefineix l’oval facial i aporta un aspecte més lluminós i rejovenit de manera natural i no invasiva.' },
    { name: 'Articulació temporomandibular (ATM)', img: B + 'assets/tx2-atm.webp', text: 'Tractament multifactorial de la disfunció de l’ATM (traumatismes, estrès, bruxisme, alteracions posturals) mitjançant treball postural de columna cervical i dorsal, teràpia manual i estiraments.' },
  ],
  es: [
    { name: 'Masaje terapéutico', img: B + 'assets/tx2-massatge.jpg', text: 'El masaje es nuestra herramienta más potente para tratar lesiones musculares, tendinosas y ligamentosas. Totalmente personalizado: descontracturante, deportivo, relajante y drenaje linfático manual.' },
    { name: 'Fisioterapia deportiva', img: B + 'assets/tx2-esportiva.jpg', text: 'Prevención, tratamiento y rehabilitación de lesiones en deportistas con técnicas y ejercicios específicos para mejorar fuerza, flexibilidad y movilidad, y optimizar el rendimiento.' },
    { name: 'Terapia manual', img: B + 'assets/tx2-manual.jpg', text: 'Conjunto de técnicas aplicadas con las manos del fisioterapeuta para valorar, tratar y prevenir disfunciones musculoesqueléticas: movilizaciones articulares, manipulaciones y técnicas miofasciales para modular el dolor, normalizar el tono muscular y mejorar la movilidad.' },
    { name: 'Radiofrecuencia / Tecarterapia', img: B + 'assets/tx2-tecarterapia.jpg', text: 'Tecnología que utiliza corrientes de alta frecuencia para generar un aumento controlado de temperatura en los tejidos profundos. Estimula la microcirculación, incrementa la oxigenación celular y favorece la reparación tisular. Indicada en lesiones agudas y crónicas.' },
    { name: 'Tratamiento del suelo pélvico', img: B + 'assets/tx2-suelo-pelvico.jpeg', text: 'Durante el embarazo y el postparto cuidamos el cuerpo de la mujer: aliviamos molestias como el dolor de espalda y la tensión pélvica, preparamos el cuerpo para el parto y trabajamos la recuperación del suelo pélvico y la faja abdominal.' },
    { name: 'Ondas de choque', img: B + 'assets/tx2-ondas-choque.jpg', text: 'Pulsos acústicos de alta energía aplicados sobre la zona lesionada. Estimulan la circulación, promueven la regeneración celular y ayudan a descomponer depósitos de calcio en tendones y ligamentos. Indicadas en tendinitis, fascitis plantar, epicondilitis, espolón calcáneo y contracturas.' },
    { name: 'Magnetoterapia', img: B + 'assets/tx2-magnetoterapia.jpg', text: 'Terapia superinductiva basada en un campo electromagnético de alta intensidad. Alivia el dolor, acelera la recuperación de fracturas y edemas óseos, relaja y estimula la musculatura y regenera el tejido, con efecto neuromodulador.' },
    { name: 'Punción seca', img: B + 'assets/tx2-puncio-seca.jpg', text: 'Técnica rápida y efectiva en problemas musculares: actúa sobre la placa motora del músculo y desencadena una reacción refleja que baja el tono muscular. También trata los puntos gatillo, causantes de dolores referidos.' },
    { name: 'Electrólisis percutánea (EPTE)', img: B + 'assets/tx2-epte.jpg', text: 'Técnica revolucionaria para el tratamiento de tendinopatías. Aplica microcorrientes a través de una aguja de acupuntura, de forma prácticamente indolora, para acceder al tejido dañado e inducir su autorrecuperación, acortando los tiempos de recuperación.' },
    { name: 'Ecografía', img: B + 'assets/tx2-ecografia.jpg', text: 'Herramienta avanzada de diagnóstico que visualiza en tiempo real músculos, tendones y ligamentos. Permite identificar el origen de la lesión, valorar su alcance, hacer seguimiento de la evolución y guiar con precisión técnicas invasivas.' },
    { name: 'Fisioestética', img: B + 'assets/tx2-fisioestetica.webp', text: 'La fisioestética es una especialidad de la fisioterapia que combina técnicas manuales y tecnología avanzada para mejorar la salud y la calidad de los tejidos. Realizamos tratamientos corporales y faciales, como el lifting facial con INDIBA®, que estimula la producción de colágeno y elastina, mejora la firmeza de la piel, redefine el óvalo facial y aporta un aspecto más luminoso y rejuvenecido de forma natural y no invasiva.' },
    { name: 'Articulación temporomandibular (ATM)', img: B + 'assets/tx2-atm.webp', text: 'Tratamiento multifactorial de la disfunción de la ATM (traumatismos, estrés, bruxismo, alteraciones posturales) mediante trabajo postural de columna cervical y dorsal, terapia manual y estiramientos.' },
  ],
};

export interface TeamMember { img: string; name: string; role: string; col: string; bullets: string[]; bio?: string[]; }
export const teamList: Record<Lang, TeamMember[]> = {
  ca: [
    { img: B + 'assets/team-DIANA-LLONGUERAS.jpg', name: 'Diana Llongueras Boqué', role: 'Directora de Fisioymés', col: 'Col. 12.476', bullets: ['Màster en Fisioteràpia de l’Esport i Readaptació Esportiva', 'Graduada en Fisioteràpia per l’Escola Universitària Gimbernat', 'Ecografia musculoesquelètica aplicada al diagnòstic i al tractament', 'Síndrome de Dolor Miofascial (Travell & Simons)', 'Fibròlisi Instrumental Miofascial (Ganxos)', 'Fisioestètica Avançada (Winback Academy)', 'Formació en teràpies invasives ecoguiades'], bio: ['Fisioterapeuta especialitzada en fisioteràpia avançada i ecoguiada.', 'Des de l’inici de la meva trajectòria professional he apostat per una fisioteràpia basada en l’evidència científica, la tecnologia i el tractament individualitzat. Com a directora de Fisioymés, el meu objectiu és oferir una atenció de màxima qualitat, combinant una valoració exhaustiva amb les tècniques més innovadores per ajudar cada pacient a recuperar-se de la manera més eficient possible.'] },
    { img: B + 'assets/team-LAIA-TEIXIDO.jpg', name: 'Laia Teixidó', role: 'Fisioterapeuta especialitzada en sòl pelvià', col: 'Col. 11.959', bullets: ['Fisioteràpia uroginecològica: postpart i disfuncions del sòl pelvià', 'Punció seca', 'Gimnàstica abdominal hipopressiva', 'Exercici terapèutic en l’embaràs', 'Mètode Pilates sòl', 'Ecografia musculoesquelètica'], bio: ['Amb més de 10 anys d’experiència en fisioteràpia del sòl pelvià, la Laia destaca per la seva proximitat, sensibilitat i vocació per cuidar. Creu en l’acompanyament individualitzat i en la importància d’escoltar cada pacient per oferir el millor tractament possible. La seva passió per aquesta especialitat la porta a formar-se contínuament per incorporar les tècniques i coneixements més actuals. T’acompanyarà amb confiança, professionalitat i empatia durant tot el teu embaràs, des del primer dia, i en qualsevol etapa de la teva salut pelviana.'] },
    { img: B + 'assets/team-raulSerra.webp', name: 'Raúl Serra', role: 'Especialista en teràpia manual', col: 'Col. 4212 (CFC)', bullets: ['+20 anys d’experiència', 'Disfuncions cràniomandibulars i ATM', 'Punció seca i dolor miofascial', 'Ones de xoc', 'Fisioteràpia i massatge esportiu'], bio: ['Amb més de 25 anys d’experiència en el món de la fisioteràpia, en Raúl és un professional amb una gran vocació per cuidar les persones. Especialista en teràpia manual i massoteràpia, destaca per les seves mans expertes i per la seva capacitat per tractar tota mena de dolors musculoesquelètics, especialment els problemes d’esquena. El seu tracte proper, la seva capacitat d’escolta i la seva dedicació fan que cada pacient se senti acompanyat i en bones mans durant tot el procés de recuperació.'] },
    { img: B + 'assets/team-Dylan-Koelma.webp', name: 'Dylan Koelma', role: 'Fisioterapeuta esportiu', col: 'Col. 17.166', bullets: ['Postgrau Expert en Diagnòstic Diferencial (2025)', 'Formació en Indiba Activ', 'Punció seca', 'Neuromodulació en patologia clínica', 'Especialista en exercici terapèutic'], bio: ['En Dylan és un fisioterapeuta esportiu apassionat pel moviment i el rendiment físic. Entén l’esport des de dins i treballa perquè cada pacient pugui recuperar-se amb seguretat i tornar a fer allò que més li agrada. La seva inquietud el porta a formar-se contínuament per oferir els tractaments més actuals.'] },
    { img: B + 'assets/team-guillem-armengol.webp', name: 'Guillem Armengol Diego', role: 'Fisioterapeuta', col: 'Col. 17752', bullets: ['Grau en Fisioteràpia – Escoles Universitàries Gimbernat (UAB)', 'Màster en Readaptació Esportiva – Universitat Blanquerna (en curs)', 'Formació en Punció Seca', 'Formació en Thrust (manipulacions vertebrals i perifèriques)', 'Formació en Biomecànica del peu', 'Formació en Quiromassatge'], bio: ['En Guillem destaca per la seva implicació i pel seu enfocament actiu de la fisioteràpia. Amant de l’esport i de la readaptació, acompanya cada pacient amb proximitat i professionalitat, apostant sempre per una formació constant i basada en l’evidència científica.'] },
    { img: B + 'assets/team-marina-marti.webp', name: 'Marina Martí Casado', role: 'Fisioterapeuta', col: 'Col. 17890', bullets: ['Grau en Fisioteràpia (Menció en Aparell Locomotor)', 'Postgrau en Fisioteràpia Invasiva (ecografia, neuromodulació, neuroeix i electròlisi)', 'Seminaris Travell & Simons – Punció seca', 'Indiba Academy: musculoesquelètic i dermatofuncional'], bio: ['La Marina viu la fisioteràpia amb entusiasme i dedicació. Especialitzada en l’àmbit esportiu, combina un tracte proper amb una actualització constant dels seus coneixements per ajudar cada pacient a recuperar-se, prevenir lesions i assolir els seus objectius.'] },
  ],
  es: [
    { img: B + 'assets/team-DIANA-LLONGUERAS.jpg', name: 'Diana Llongueras Boqué', role: 'Directora de Fisioymés', col: 'Col. 12.476', bullets: ['Máster en Fisioterapia del Deporte y Readaptación Deportiva', 'Graduada en Fisioterapia por la Escuela Universitaria Gimbernat', 'Ecografía musculoesquelética aplicada al diagnóstico y al tratamiento', 'Síndrome de Dolor Miofascial (Travell & Simons)', 'Fibrólisis Instrumental Miofascial (Ganchos)', 'Fisioestética Avanzada (Winback Academy)', 'Formación en terapias invasivas ecoguiadas'], bio: ['Fisioterapeuta especializada en fisioterapia avanzada y ecoguiada.', 'Desde el inicio de mi trayectoria profesional he apostado por una fisioterapia basada en la evidencia científica, la tecnología y el tratamiento individualizado. Como directora de Fisioymés, mi objetivo es ofrecer una atención de máxima calidad, combinando una valoración exhaustiva con las técnicas más innovadoras para ayudar a cada paciente a recuperarse de la manera más eficiente posible.'] },
    { img: B + 'assets/team-LAIA-TEIXIDO.jpg', name: 'Laia Teixidó', role: 'Fisioterapeuta especializada en suelo pélvico', col: 'Col. 11.959', bullets: ['Fisioterapia uroginecológica: postparto y disfunciones del suelo pélvico', 'Punción seca', 'Gimnasia abdominal hipopresiva', 'Ejercicio terapéutico en el embarazo', 'Método Pilates suelo', 'Ecografía musculoesquelética'], bio: ['Con más de 10 años de experiencia en fisioterapia del suelo pélvico, Laia destaca por su cercanía, sensibilidad y vocación por cuidar. Cree en el acompañamiento individualizado y en la importancia de escuchar a cada paciente para ofrecer el mejor tratamiento posible. Su pasión por esta especialidad la lleva a formarse continuamente para incorporar las técnicas y conocimientos más actuales. Te acompañará con confianza, profesionalidad y empatía durante todo tu embarazo, desde el primer día, y en cualquier etapa de tu salud pélvica.'] },
    { img: B + 'assets/team-raulSerra.webp', name: 'Raúl Serra', role: 'Especialista en terapia manual', col: 'Col. 4212 (CFC)', bullets: ['+20 años de experiencia', 'Disfunciones craneomandibulares y ATM', 'Punción seca y dolor miofascial', 'Ondas de choque', 'Fisioterapia y masaje deportivo'], bio: ['Con más de 25 años de experiencia en el mundo de la fisioterapia, Raúl es un profesional con una gran vocación por cuidar a las personas. Especialista en terapia manual y masoterapia, destaca por sus manos expertas y por su capacidad para tratar todo tipo de dolores musculoesqueléticos, especialmente los problemas de espalda. Su trato cercano, su capacidad de escucha y su dedicación hacen que cada paciente se sienta acompañado y en buenas manos durante todo el proceso de recuperación.'] },
    { img: B + 'assets/team-Dylan-Koelma.webp', name: 'Dylan Koelma', role: 'Fisioterapeuta deportivo', col: 'Col. 17.166', bullets: ['Posgrado Experto en Diagnóstico Diferencial (2025)', 'Formación en Indiba Activ', 'Punción seca', 'Neuromodulación en patología clínica', 'Especialista en ejercicio terapéutico'], bio: ['Dylan es un fisioterapeuta deportivo apasionado por el movimiento y el rendimiento físico. Entiende el deporte desde dentro y trabaja para que cada paciente pueda recuperarse con seguridad y volver a hacer aquello que más le gusta. Su inquietud le lleva a formarse continuamente para ofrecer los tratamientos más actuales.'] },
    { img: B + 'assets/team-guillem-armengol.webp', name: 'Guillem Armengol Diego', role: 'Fisioterapeuta', col: 'Col. 17752', bullets: ['Grado en Fisioterapia – Escuelas Universitarias Gimbernat (UAB)', 'Máster en Readaptación Deportiva – Universidad Blanquerna (en curso)', 'Formación en Punción Seca', 'Formación en Thrust (manipulaciones vertebrales y periféricas)', 'Formación en Biomecánica del pie', 'Formación en Quiromasaje'], bio: ['Guillem destaca por su implicación y por su enfoque activo de la fisioterapia. Amante del deporte y de la readaptación, acompaña a cada paciente con cercanía y profesionalidad, apostando siempre por una formación constante y basada en la evidencia científica.'] },
    { img: B + 'assets/team-marina-marti.webp', name: 'Marina Martí Casado', role: 'Fisioterapeuta', col: 'Col. 17890', bullets: ['Grado en Fisioterapia (Mención en Aparato Locomotor)', 'Posgrado en Fisioterapia Invasiva (ecografía, neuromodulación, neuroeje y electrólisis)', 'Seminarios Travell & Simons – Punción seca', 'Indiba Academy: musculoesquelético y dermatofuncional'], bio: ['Marina vive la fisioterapia con entusiasmo y dedicación. Especializada en el ámbito deportivo, combina un trato cercano con una actualización constante de sus conocimientos para ayudar a cada paciente a recuperarse, prevenir lesiones y alcanzar sus objetivos.'] },
  ],
};

export const clinicText: Record<Lang, string[]> = {
  ca: [
    'A Fisioymés fusionem coneixements acumulats durant una dècada amb una perspectiva innovadora i actualitzada en fisioteràpia. La nostra ubicació a Sant Cugat del Vallès és l’epicentre del nostre compromís, on cada pacient rep atenció individualitzada per assolir una recuperació eficient i efectiva.',
    'Oferim un ambient acollidor i professional, amb un equip de fisioterapeutes altament capacitats i apassionats per la seva feina. Cada tractament s’adapta amb cura a les necessitats de cada pacient, garantint resultats efectius i una experiència positiva.',
    'No només tractem lesions del sistema musculoesquelètic: construïm una relació de confiança amb cada persona. La combinació d’experiència, dedicació i tecnologia avançada ens fa referents en fisioteràpia a Sant Cugat del Vallès.',
  ],
  es: [
    'En Fisioymés fusionamos conocimientos acumulados durante una década con una perspectiva innovadora y actualizada en fisioterapia. Nuestra ubicación en Sant Cugat del Vallès es el epicentro de nuestro compromiso, donde cada paciente recibe atención individualizada para lograr una recuperación eficiente y efectiva.',
    'Ofrecemos un ambiente acogedor y profesional, con un equipo de fisioterapeutas altamente capacitados y apasionados por su trabajo. Cada tratamiento se adapta con cuidado a las necesidades de cada paciente, garantizando resultados efectivos y una experiencia positiva.',
    'No solo tratamos lesiones del sistema musculoesquelético: construimos una relación de confianza con cada persona. La combinación de experiencia, dedicación y tecnología avanzada nos hace referentes en fisioterapia en Sant Cugat del Vallès.',
  ],
};

export interface GalleryItem { img: string; label: string; }
export const clinicGallery: Record<Lang, GalleryItem[]> = {
  ca: [
    { img: B + 'assets/tx-pilates.jpg', label: 'Sala de pilates' },
    { img: B + 'assets/clinic-gym.webp', label: 'Gimnàs' },
    { img: B + 'assets/clinic-Sala-1-1.jpeg', label: 'Sala 1' },
    { img: B + 'assets/clinic-Sala-2.jpeg', label: 'Sala 2' },
    { img: B + 'assets/clinic-Sala-3-1.jpeg', label: 'Sala 3' },
    { img: B + 'assets/clinic-clinica2.webp', label: 'Recepció' },
  ],
  es: [
    { img: B + 'assets/tx-pilates.jpg', label: 'Sala de pilates' },
    { img: B + 'assets/clinic-gym.webp', label: 'Gimnasio' },
    { img: B + 'assets/clinic-Sala-1-1.jpeg', label: 'Sala 1' },
    { img: B + 'assets/clinic-Sala-2.jpeg', label: 'Sala 2' },
    { img: B + 'assets/clinic-Sala-3-1.jpeg', label: 'Sala 3' },
    { img: B + 'assets/clinic-clinica2.webp', label: 'Recepción' },
  ],
};

export interface PriceTable { title: string; rows: { label: string; value: string }[]; }
export const pricesTables: Record<Lang, PriceTable[]> = {
  ca: [
    { title: 'Sessió de fisioteràpia', rows: [ { label: '30 min', value: '39 €' }, { label: '50 min', value: '55 €' } ] },
    { title: 'Bons (descompte sobre sessions)', rows: [ { label: '3 sessions', value: '6%' }, { label: '5 sessions', value: '10%' }, { label: '10 sessions', value: '15%' } ] },
    { title: 'Pilates en grup', rows: [ { label: '1 classe/setmana', value: '60 €/mes' }, { label: '2 classes/setmana', value: '90 €/mes' } ] },
    { title: 'Magnetoteràpia superinductiva', rows: [ { label: 'Primera visita / sessió individual', value: '25 €' }, { label: 'Pack 5 sessions', value: '100 €' }, { label: 'Pack 10 sessions', value: '150 €' } ] },
  ],
  es: [
    { title: 'Sesión de fisioterapia', rows: [ { label: '30 min', value: '39 €' }, { label: '50 min', value: '55 €' } ] },
    { title: 'Bonos (descuento sobre sesiones)', rows: [ { label: '3 sesiones', value: '6%' }, { label: '5 sesiones', value: '10%' }, { label: '10 sesiones', value: '15%' } ] },
    { title: 'Pilates en grupo', rows: [ { label: '1 clase/semana', value: '60 €/mes' }, { label: '2 clases/semana', value: '90 €/mes' } ] },
    { title: 'Magnetoterapia superinductiva', rows: [ { label: 'Primera visita / sesión individual', value: '25 €' }, { label: 'Pack 5 sesiones', value: '100 €' }, { label: 'Pack 10 sesiones', value: '150 €' } ] },
  ],
};
