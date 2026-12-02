// Datos generales y textos de bioindustria.org. Los textos son los que envió el
// cliente (2026-12-01); los datos de contacto, los de la web actual. No se
// inventan cifras, productos ni certificados.
export const SITE = {
  url: 'https://www.bioindustria.org',
  nombre: 'Bio Industria',
  razonSocial: 'Bio Industria S.A.S.',
  lema: 'From the Palm to the World.',
  descripcion: 'Especialistas en envasado, marcas propias y soluciones de exportación de aceites vegetales. Una empresa de Morano Gruppo.',
  // Contacto de la web actual.
  telefono: '+57 318 516 2999',
  whatsapp: '573185162999',
  whatsappTexto: 'Hola Bio Industria, quisiera información sobre envasado de aceites vegetales.',
  emails: [
    { label: 'Ventas', email: 'sales@bioindustria.org' },
    { label: 'Operaciones', email: 'coo@bioindustria.org' },
  ],
  email: 'sales@bioindustria.org',
  ubicacion: ['Parque Industrial Morano', 'Tucurinca, Magdalena, Colombia'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Parque+Industrial+Morano+Tucurinca+Magdalena+Colombia',
  /** Google Analytics: la web actual no tiene; si el cliente da un ID, va aquí. */
  gaId: '',
  gaHost: 'www.bioindustria.org',
  gruppo: [
    { nombre: 'Morano Gruppo', url: 'https://moranogruppo.com/' },
    { nombre: 'Morano Europe', url: 'https://moranoeurope.com/' },
    { nombre: 'Morano USA', url: 'https://moranousa.com/' },
  ],
  tesoroUrl: 'https://aceiteeltesoro.com/',
};

export const NAV = [
  { href: '/#nosotros', label: 'Nosotros' },
  { href: '/#lineas', label: 'Líneas de negocio' },
  { href: '/#integracion', label: 'Morano Gruppo' },
  { href: '/#certificaciones', label: 'Certificaciones' },
  { href: '/#proposito', label: 'Propósito' },
];

export const HOME = {
  heroLabel: 'Bio Industria S.A.S. · Una empresa de Morano Gruppo',
  heroTitulo: ['From the Palm', 'to the World.'],
  heroTexto: 'Especialistas en envasado, marcas propias y soluciones de exportación.',

  nosotros: [
    'Bio Industria S.A.S. es una empresa colombiana que forma parte de Morano Gruppo, grupo empresarial especializado en la cadena de valor de los aceites y grasas vegetales de palma, desde el cultivo y la producción de fruta hasta la extracción, refinación, transformación, envasado y comercialización nacional e internacional.',
    'Dentro de esta estructura, Bio Industria es el brazo industrial especializado en el envasado y desarrollo comercial de aceites vegetales, conectando la producción agroindustrial con los mercados de consumo masivo, el sector gastronómico y los canales de distribución nacionales e internacionales.',
  ],
  planta:
    'Su planta industrial está ubicada en el Parque Industrial Morano, en Tucurinca, departamento del Magdalena, Colombia, un complejo agroindustrial estratégico donde convergen diferentes procesos de la cadena productiva de la palma.',
  lineasEnvasado:
    'La compañía cuenta con infraestructura y líneas de envasado que permiten ofrecer diferentes presentaciones y formatos, adaptándose a las necesidades de clientes, distribuidores, cadenas comerciales e importadores.',

  lineas: [
    {
      id: 'envasado-exportacion',
      titulo: 'Envasado para exportación',
      texto: 'Producción y acondicionamiento de aceites vegetales en diferentes formatos, orientados a mercados internacionales y adaptados a las necesidades comerciales de cada destino.',
      foto: 'exportacion',
      alt: 'Montacargas cargando un contenedor con cajas de Aceite El Tesoro',
      // Segunda foto de la fila (enviada por el cliente el 2026-12-02)
      foto2: 'contenedor',
      alt2: 'Contenedor lleno de cajas de producto envasado',
      interes: 'Envasado para exportación',
    },
    {
      id: 'private-label',
      titulo: 'Private Label (marcas privadas)',
      texto: 'Servicio de envasado de aceites vegetales bajo marcas de terceros, ofreciendo a distribuidores, importadores y cadenas comerciales la posibilidad de desarrollar y comercializar sus propias marcas.',
      foto: 'linea-llenado',
      alt: 'Línea de llenado de botellas de aceite',
      interes: 'Private Label',
    },
    {
      id: 'el-tesoro',
      titulo: 'Marca propia: Aceite El Tesoro',
      texto: 'Desarrollo y comercialización de su marca Aceite El Tesoro, orientada a ofrecer productos de calidad para el consumo doméstico, gastronómico y comercial.',
      foto: 'el-tesoro',
      alt: 'Aceite vegetal extra fino El Tesoro: «El sabor de lo bien hecho»',
      interes: 'Aceite El Tesoro',
      completa: true,
    },
  ],

  // Calidad y presentaciones: datos de la pieza gráfica del cliente (2026-12-02),
  // pasados a texto (la pieza dice «tu marca»; aquí, «su marca», como el resto de la web).
  calidad: {
    lema: 'Envasamos calidad, impulsamos marcas, conectamos al mundo.',
    titulo: ['Calidad que se ve,', 'se siente y se confía.'],
    texto: 'En Bio Industria cuidamos cada detalle de nuestro envasado para garantizar productos seguros, prácticos y de la más alta calidad.',
    excelencia: 'Envasado de excelencia: tecnología de punta, personal calificado y materiales de la más alta calidad.',
    presentaciones: ['220 ml', '250 ml', '500 ml', '900 ml', '1,5 L', '3 L', '5 L', '10 L', '20 L'],
    presentacionesTexto: 'Presentaciones diseñadas para cada necesidad del mercado y de su marca.',
    pilares: [
      { titulo: 'Calidad certificada', texto: 'Procesos que cumplen estándares internacionales.' },
      { titulo: 'Inocuidad garantizada', texto: 'Comprometidos con la seguridad y la confianza de nuestros clientes.' },
      { titulo: 'Protección', texto: 'Envases resistentes que conservan la calidad del producto.' },
      { titulo: 'Tecnología', texto: 'Equipos modernos que aseguran precisión y eficiencia.' },
      { titulo: 'Versatilidad', texto: 'Soluciones de envasado para marcas propias y de terceros.' },
      { titulo: 'Alcance global', texto: 'Listos para llevar sus productos a cualquier destino.' },
    ],
  },

  integracion:
    'Gracias a su integración con Morano Gruppo, Bio Industria se beneficia de una cadena de suministro que abarca desde el origen agrícola hasta el producto terminado, fortaleciendo la trazabilidad, la eficiencia productiva y la capacidad de respuesta a los mercados internacionales.',
  // Etapas de la cadena de valor de Morano Gruppo (del primer párrafo del texto).
  cadena: [
    'Cultivo y producción de fruta',
    'Extracción',
    'Refinación',
    'Transformación',
    'Envasado',
    'Comercialización nacional e internacional',
  ],
  /** Índice de la etapa que hace Bio Industria. */
  cadenaBio: 4,

  // Certificaciones: las de la página «Certificaciones» de la web anterior
  // (confirmadas por el cliente el 2026-12-01: «Sí, agrégalos»). Textos resumidos de esa página.
  certificaciones: [
    {
      titulo: 'ISCC EU / PLUS',
      sellos: ['sello-iscc', 'sello-iscc-2'],
      alt: ['ISCC — Certified Sustainability, Certified GHG Savings', 'ISCC — contributing to responsible sourcing of bio-based materials'],
      texto:
        'La certificación ISCC EU prueba el cumplimiento de criterios ambientales, sociales y de trazabilidad. ISCC PLUS extiende la certificación de sostenibilidad a alimentos, piensos, aplicaciones técnicas y químicas y otras bioenergías.',
      puntos: ['Reducción de emisiones de gases de efecto invernadero', 'Uso sostenible de tierras', 'Protección de biosferas naturales', 'Incremento de la sostenibilidad social'],
    },
    {
      titulo: 'RSPO Supply Chain',
      sellos: ['sello-rspo'],
      alt: ['RSPO — Roundtable on Sustainable Palm Oil'],
      texto:
        'El estándar de la Mesa Redonda sobre Aceite de Palma Sostenible (RSPO) promueve el uso de aceite de palma sostenible. La certificación de la cadena de suministro garantiza su trazabilidad y seguridad, con evidencias creíbles del uso de fuentes sostenibles.',
      puntos: [],
    },
    {
      titulo: 'Certificación kosher',
      sellos: ['sello-kosher'],
      alt: ['Sellos kosher OU y KLBD'],
      texto:
        'Garantiza que la elaboración de los productos e ingredientes cumple con la política de alimentos kosher y con estrictas normas de limpieza, pureza y calidad, un requisito cada vez más valorado en mercados como Europa y Estados Unidos.',
      puntos: [],
    },
  ],

  proposito:
    'Nuestro propósito es transformar el potencial agroindustrial de la palma colombiana en productos terminados de alto valor agregado, impulsando la industria nacional y llevando nuestros aceites vegetales a los mercados del mundo.',

  // «Tu marca, nuestro compromiso» viene de la pieza gráfica del cliente (2026-12-02).
  contactoTitulo: ['Su marca,', 'nuestro compromiso.'],
  contactoIntro: 'Somos su aliado estratégico en envasado, maquila y exportación de aceites vegetales. Cuéntenos qué necesita y le responderemos con información de presentaciones, formatos y condiciones comerciales.',
  lineasOpciones: ['Envasado para exportación', 'Private Label', 'Aceite El Tesoro', 'Otro'],
};
