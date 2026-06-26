import { ServiceItem, GalleryItem, MaterialItem, TestimonialItem, FAQItem, ProcessStep, BenefitItem, TeamMember } from './types';

export const BRAND_COLORS = {
  primary: '#6A93CB',
  primaryLight: '#A4C5EC',
  primaryDark: '#4F73A4',
  charcoal: '#1E2022',
  alabaster: '#FAF9F6',
  softGray: '#F5F5F3',
};

export const PHONE_NUMBER = '829.342.9551';
export const WHATSAPP_LINK = 'https://wa.me/18293429551?text=Hola%20Carpenter%20Company,%20me%20gustar%C3%ADa%20solicitar%20una%20cotizaci%C3%B3n%20para%20mi%20proyecto.';

export const STATISTICS = [
  { value: '500+', label: 'Proyectos Entregados', description: 'Cocinas, vestidores y remodelaciones integrales' },
  { value: '10+', label: 'Años de Experiencia', description: 'En el diseño y fabricación de mobiliario residencial' },
  { value: '100%', label: 'Personalización', description: 'Diseño 3D adaptado a su espacio y estilo de vida' },
  { value: '98%', label: 'Clientes Satisfechos', description: 'Calificaciones impecables por su calidad y puntualidad' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'cocinas-modulares',
    title: 'Cocinas Modulares',
    description: 'Sistemas inteligentes diseñados a medida que optimizan el flujo de trabajo, combinando ergonomía, almacenamiento y la sofisticación de las tendencias europeas.',
    image: '/src/assets/images/kitchen_hero_1782429963344.jpg',
    features: ['Optimización de esquinas y cajoneras', 'Sistemas de herrajes ocultos', 'Acabados resistentes a la humedad'],
  },
  {
    id: 'walk-in-closets',
    title: 'Walk-In Closets',
    description: 'Un santuario personal de organización. Armarios amplios tipo vestidor con iluminación LED oculta, cajones con divisiones de cuero y vitrinas de cristal templado.',
    image: '/src/assets/images/walk_in_closet_1782429991402.jpg',
    features: ['Iluminación LED integrada', 'Organizadores de joyas y relojes', 'Espejos de cuerpo completo'],
  },
  {
    id: 'closets',
    title: 'Closets a Medida',
    description: 'Armarios empotrados funcionales que se integran de manera impecable a la arquitectura de su habitación, maximizando cada centímetro de espacio disponible.',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80',
    features: ['Aprovechamiento de suelo a techo', 'Puertas batientes o correderas', 'Diseño interior configurable'],
  },
  {
    id: 'armarios',
    title: 'Armarios',
    description: 'Soluciones de almacenamiento exentas o empotradas, diseñadas con estructuras robustas y frentes limpios que añaden sobriedad y elegancia a cualquier estancia.',
    image: 'https://images.unsplash.com/photo-1558882224-cca166733360?auto=format&fit=crop&w=800&q=80',
    features: ['Sistemas de apertura push-to-open', 'Garantía anti-deformación', 'Variedad de texturas táctiles'],
  },
  {
    id: 'remodelaciones',
    title: 'Remodelaciones Residenciales',
    description: 'Transformación integral de espacios. Coordinamos desde el diseño conceptual en 3D hasta la obra civil y carpintería arquitectónica final.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    features: ['Gestión integral del proyecto', 'Personal altamente especializado', 'Plazos de entrega garantizados'],
  },
  {
    id: 'centros-entretenimiento',
    title: 'Centros de Entretenimiento',
    description: 'Muebles de TV y bibliotecas de salón que gestionan el cableado de forma invisible, con paneles flotantes iluminados y nichos de exhibición.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    features: ['Pasacables y gestión oculta', 'Paneles flotantes con texturas', 'Soporte acústico integrado'],
  },
  {
    id: 'home-office',
    title: 'Home Office',
    description: 'Espacios de trabajo ergonómicos que propician la concentración y productividad en casa, integrando estanterías modulares y escritorios personalizados.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    features: ['Ergonomía optimizada', 'Puertos de conectividad embebidos', 'Almacenamiento de archivos integrado'],
  },
  {
    id: 'muebles-personalizados',
    title: 'Muebles Personalizados',
    description: 'Piezas únicas diseñadas bajo pedido. Credenzas, consolas, tocadores y aparadores hechos a medida con maderas finas y acabados meticulosos.',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
    features: ['Ensambles tradicionales duraderos', 'Materiales exclusivos', 'Firmas visuales únicas'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Consulta Inicial',
    description: 'Nos reunimos de manera presencial o digital para comprender sus necesidades, estilo, presupuesto y los objetivos estéticos de su espacio.',
    duration: '1 - 2 Días',
    details: ['Definición de requerimientos', 'Presentación de portafolio conceptual', 'Revisión preliminar de gustos y acabados'],
  },
  {
    stepNumber: '02',
    title: 'Visita de Inspección',
    description: 'Nuestros diseñadores técnicos visitan su residencia para evaluar las condiciones del espacio, muros, iluminación natural e interacciones de servicios.',
    duration: '2 - 3 Días',
    details: ['Evaluación técnica inicial', 'Análisis estructural y de fontanería/electricidad', 'Registro fotográfico del entorno'],
  },
  {
    stepNumber: '03',
    title: 'Medición Precisa',
    description: 'Utilizamos tecnología de medición láser para levantar las dimensiones exactas, asegurando un encaje perfecto milímetro a milímetro de cada módulo.',
    duration: '1 Día',
    details: ['Levantamiento láser milimétrico', 'Verificación de plomos de paredes', 'Nivelación de pisos'],
  },
  {
    stepNumber: '04',
    title: 'Diseño 3D (Renderizado)',
    description: 'Modelamos su espacio en tres dimensiones para que pueda caminar virtualmente por él. Verá exactamente cómo lucirá cada color, textura y distribución de luces.',
    duration: '5 - 7 Días',
    details: ['Renders fotorrealistas de alta definición', 'Propuesta de iluminación y accesorios', 'Sesión interactiva de ajustes en tiempo real'],
  },
  {
    stepNumber: '05',
    title: 'Presupuesto Detallado',
    description: 'Presentamos una cotización transparente y desglosada con opciones de materiales, herrajes y acabados, garantizando un presupuesto cerrado sin sorpresas.',
    duration: '2 Días',
    details: ['Desglose completo de materiales', 'Opciones de herrajes europeos', 'Cronograma formal de ejecución'],
  },
  {
    stepNumber: '06',
    title: 'Fabricación Especializada',
    description: 'Nuestros maestros carpinteros fabrican sus piezas en nuestro taller de alta tecnología utilizando maquinaria CNC alemana de máxima precisión.',
    duration: '15 - 20 Días',
    details: ['Cortes computarizados limpios', 'Enchapado de cantos con poliuretano reactivo (PUR)', 'Ensamble e inspección de calidad previa'],
  },
  {
    stepNumber: '07',
    title: 'Instalación Profesional',
    description: 'Nuestro equipo propio de instaladores expertos transporta y ensambla sus módulos en su hogar con el máximo cuidado, limpieza y precisión.',
    duration: '2 - 4 Días',
    details: ['Personal de instalación certificado y de confianza', 'Uso de herramientas de succión de polvo', 'Nivelación micrométrica y ajustes finos'],
  },
  {
    stepNumber: '08',
    title: 'Entrega y Garantía',
    description: 'Realizamos una inspección final junto a usted para verificar que cada puerta, bisagra, luz y cajón funcione con absoluta fluidez. Entregamos su certificado de garantía.',
    duration: '1 Día',
    details: ['Prueba de cierre suave en cada accesorio', 'Limpieza profunda lista para usar', 'Firma de satisfacción y entrega de póliza de garantía'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Cocina Nórdica Minimalista',
    category: 'cocinas',
    image: '/src/assets/images/kitchen_hero_1782429963344.jpg',
    size: 'large',
    description: 'Gabinete integrado en tonos madera clara combinados con azul pizarra y encimera de cuarzo blanco puro.'
  },
  {
    id: 'g2',
    title: 'Vestidor Premium Iluminado',
    category: 'luxury',
    image: '/src/assets/images/walk_in_closet_1782429991402.jpg',
    size: 'medium',
    description: 'Walk-In closet espacioso con perfiles de aluminio negro, vidrios templados y luces LED empotradas.'
  },
  {
    id: 'g3',
    title: 'Cocina Mate Contemporánea',
    category: 'modernas',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    size: 'medium',
    description: 'Cocina de concepto abierto con puertas anti-huella en gris antracita y detalles en madera de nogal.'
  },
  {
    id: 'g4',
    title: 'Closet de Pared Empotrado',
    category: 'closets',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80',
    size: 'small',
    description: 'Diseño de armario de tres cuerpos con puertas corredizas y frentes de melamina texturizada.'
  },
  {
    id: 'g5',
    title: 'Cocina de Lujo en Mármol',
    category: 'luxury',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    size: 'large',
    description: 'Remodelación majestuosa con encimeras de mármol de Carrara y grifería de latón cepillado dorado.'
  },
  {
    id: 'g6',
    title: 'Walk-In Closet de Madera Natural',
    category: 'minimalistas',
    image: 'https://images.unsplash.com/photo-1558882224-cca166733360?auto=format&fit=crop&w=800&q=80',
    size: 'medium',
    description: 'Diseño zen en madera de roble, con repisas suspendidas y almacenamiento optimizado.'
  },
];

export const MATERIALS: MaterialItem[] = [
  {
    id: 'melamina',
    name: 'Melamina de Alta Densidad',
    type: 'Estructura',
    description: 'Tablero de partículas compactas con recubrimiento de resina melamínica, ofreciendo una superficie hermética y altamente higiénica.',
    benefits: ['Fácil limpieza y mantenimiento', 'Resistencia a rayas y desgaste', 'Gran variedad de acabados y texturas realistas'],
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'mdf-rh',
    name: 'MDF RH (Resistente a la Humedad)',
    type: 'Estructura',
    description: 'Fibras de madera de densidad media unidas con resinas especiales hidrófugas. Esencial para zonas húmedas como cocinas y baños.',
    benefits: ['Soporta vapores y salpicaduras', 'Estabilidad dimensional excelente', 'Excelente base para lacados y acabados mate'],
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'pvc',
    name: 'Polímeros Termoplásticos (PVC)',
    type: 'Estructura',
    description: 'Acabados termoformados de alta resistencia. Sin uniones visibles, lo que evita por completo las filtraciones y el desprendimiento.',
    benefits: ['100% impermeable en las caras', 'Esquinas suaves sin cantos pegados', 'Resistencia sobresaliente al impacto'],
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'madera-natural',
    name: 'Madera Natural Estabilizada',
    type: 'Estructura',
    description: 'Roble, nogal o fresno de fuentes sustentables, tratados con ceras y barnices de poro abierto que permiten respirar a la madera.',
    benefits: ['Belleza orgánica irrepetible', 'Aumenta el valor patrimonial', 'Altamente reparable ante rasguños'],
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'granito',
    name: 'Granito Exótico Natural',
    type: 'Encimera',
    description: 'Piedra natural de alta dureza extraída de canteras selectas. Cada placa tiene un patrón de vetas irrepetible.',
    benefits: ['Resiste el calor directo extrema', 'Inmune a los rayones de cuchillos', 'Resistencia total al paso del tiempo'],
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'cuarzo',
    name: 'Superficie de Cuarzo Tecnológico',
    type: 'Encimera',
    description: 'Compuesto por 93% cuarzo natural y resinas avanzadas. Brinda una superficie totalmente libre de poros, ideal para la manipulación de alimentos.',
    benefits: ['Cero porosidad (no absorbe líquidos)', 'Resistencia absoluta a manchas de vino/limón', 'Diseños puros y uniformes minimalistas'],
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'soft-close',
    name: 'Bisagras y Correderas Soft Close',
    type: 'Herrajes',
    description: 'Herrajes europeos premium (Blum/Hettich) certificados para más de 200,000 ciclos de apertura con amortiguación integrada.',
    benefits: ['Cierre silencioso y sin golpes', 'Apertura sin esfuerzo', 'Garantía ilimitada del fabricante'],
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'b1',
    title: 'Mayor Organización',
    description: 'Sistemas inteligentes diseñados en base a sus rutinas que logran guardar el doble de artículos en el mismo espacio físico.',
    iconName: 'LayoutGrid'
  },
  {
    id: 'b2',
    title: 'Incremento de Plusvalía',
    description: 'Una cocina o vestidor premium a medida eleva sustancialmente el valor comercial y el atractivo de su residencia.',
    iconName: 'TrendingUp'
  },
  {
    id: 'b3',
    title: 'Diseño Exclusivo y Propio',
    description: 'No fabricamos en serie. Cada mueble refleja la identidad de su hogar, sus hábitos y sus preferencias estéticas exactas.',
    iconName: 'Palette'
  },
  {
    id: 'b4',
    title: 'Aprovechamiento Máximo',
    description: 'Diseñamos salvando columnas, ángulos y espacios complejos, convirtiendo zonas muertas en áreas útiles de almacenamiento.',
    iconName: 'Maximize'
  },
  {
    id: 'b5',
    title: 'Durabilidad Estructural',
    description: 'Estructuras armadas con sistemas de sujeción alemanes de alta gama que previenen deformaciones y garantizan estabilidad.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'b6',
    title: 'Garantía Real por Escrito',
    description: 'Respaldamos la solidez de nuestra mano de obra e instalación por 5 años, y hasta de por vida en herrajes seleccionados.',
    iconName: 'Award'
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Alejandra Guzmán',
    role: 'Propietaria de Residencia',
    city: 'Santo Domingo',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    comment: 'Trabajar con Carpenter Company fue una experiencia excepcional. Desde el renderizado 3D sabíamos exactamente lo que íbamos a recibir. La instalación de la cocina fue sumamente limpia y puntual. El cierre suave es una delicia diaria.'
  },
  {
    id: 't2',
    name: 'Ing. Carlos Mendoza',
    role: 'Arquitecto e Interiorista',
    city: 'Santiago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    comment: 'Como arquitecto, exijo precisión milimétrica en mis obras. Carpenter Company cumple con los más altos estándares. Los cantos PUR de sus melaminas y la precisión en la nivelación láser de los closets marcan un estándar inigualable en el país.'
  },
  {
    id: 't3',
    name: 'Sofía Valenzuela',
    role: 'Diseñadora de Modas',
    city: 'La Romana',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    comment: 'Diseñaron mi Walk-In Closet y superaron mis expectativas. Los organizadores para carteras, la iluminación integrada con sensores de apertura y los tiradores premium de latón le dan un aspecto de boutique parisina a mi vestidor. Totalmente recomendados.'
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: '¿Cuánto tiempo tarda el proceso completo de diseño y entrega?',
    answer: 'Generalmente el proceso total toma entre 25 y 35 días calendario. Esto se distribuye en: 1 semana para el diseño 3D interactivo y aprobación del presupuesto, de 15 a 20 días en nuestro taller automatizado para la fabricación precisa, y de 2 a 4 días para la instalación final en su residencia.'
  },
  {
    id: 'f2',
    question: '¿Qué es el MDF RH y por qué es superior para cocinas modulares?',
    answer: 'El MDF RH es un tablero de fibra de madera hidrófugo (Resistente a la Humedad). Se diferencia del MDF estándar en que está compactado con resinas especiales de poliuretano que repelen el agua, impidiendo que el material se hinche, deforme o debilite con el vapor y eventuales salpicaduras de la cocina o el baño.'
  },
  {
    id: 'f3',
    question: '¿El diseño 3D tiene algún costo adicional?',
    answer: 'No, el modelado fotorrealista en 3D está completamente incluido en nuestra propuesta. Consideramos indispensable que usted visualice volumétrica y cromáticamente su proyecto antes de encender la primera sierra en nuestro taller, lo que elimina cualquier posibilidad de insatisfacción.'
  },
  {
    id: 'f4',
    question: '¿Brindan servicio de remodelación civil además del mobiliario?',
    answer: 'Sí. A diferencia de carpinterías tradicionales, contamos con un equipo multidisciplinario que maneja remodelaciones residenciales completas: demolición de muros viejos, renovación de tuberías de gas/agua, cableado eléctrico, enchapes de pisos e instalación de drywall e iluminación led.'
  },
  {
    id: 'f5',
    question: '¿Cuál es la garantía formal que ofrecen por sus proyectos?',
    answer: 'Ofrecemos una garantía total por escrito de 5 años contra defectos estructurales de fabricación e instalación. Adicionalmente, las bisagras y correderas europeas premium de cierre suave que utilizamos cuentan con garantía ilimitada de por vida certificada por su fabricante.'
  },
];

// CALCULATOR LOGIC CONFIGURATION
export const CALCULATOR_COEFFICIENTS = {
  projectType: {
    cocina: { basePrice: 4500, timeDays: 30, text: 'Cocina Modular Europea' },
    closet: { basePrice: 1800, timeDays: 25, text: 'Closet de Habitación' },
    'walk-in': { basePrice: 3200, timeDays: 28, text: 'Walk-In Closet de Lujo' },
    remodelacion: { basePrice: 6500, timeDays: 35, text: 'Remodelación Integral' },
  },
  size: {
    pequeno: { multiplier: 1.0, label: 'Compacto (Menos de 4m lineales)' },
    mediano: { multiplier: 1.6, label: 'Estándar (De 4m a 8m lineales)' },
    grande: { multiplier: 2.3, label: 'Residencial Amplio (Más de 8m lineales)' },
  },
  material: {
    melamina: { multiplier: 1.0, label: 'Melamina de Alta Densidad' },
    'mdf-rh': { multiplier: 1.25, label: 'MDF RH (Anti-Humedad)' },
    pvc: { multiplier: 1.35, label: 'Termofilm de PVC Impermeable' },
    'madera-natural': { multiplier: 1.7, label: 'Madera Natural Estabilizada' },
  },
  countertop: {
    'no-incluida': { flatPrice: 0, label: 'No requerida / No aplica' },
    granito: { flatPrice: 1200, label: 'Granito Exótico Natural' },
    cuarzo: { flatPrice: 2200, label: 'Cuarzo Tecnológico Antibacterias' },
  },
  accessories: {
    softClose: { flatPrice: 350, label: 'Cierre suave automático' },
    ledLighting: { flatPrice: 480, label: 'Iluminación LED indirecta' },
    organizers: { flatPrice: 280, label: 'Organizadores extraíbles' },
    premiumHandles: { flatPrice: 200, label: 'Tiradores italianos de latón' },
  },
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'm1',
    name: 'Alejandro Rivera',
    role: 'Director de Producción y Maestro Carpintero',
    specialty: 'Estructuras de Precisión y Maquinaria CNC',
    experience: '22 Años de Trayectoria',
    bio: 'Especializado en técnicas de ebanistería tradicional combinadas con automatización alemana de última generación. Asegura que cada corte, unión y ensamble modular cumpla con estándares de nivel milimétrico.',
    image: '/src/assets/images/team_member_alejandro_1782431256101.jpg',
    socials: {
      linkedin: '#',
      instagram: '#'
    }
  },
  {
    id: 'm2',
    name: 'Arq. Mariana Solís',
    role: 'Arquitecta Principal e Interiorista',
    specialty: 'Ergonomía de Cocinas y Distribución Premium',
    experience: '12 Años de Trayectoria',
    bio: 'Graduada en diseño arquitectónico con especialización en interiores europeos. Apasionada por integrar iluminación oculta inteligente, texturas táctiles contrastantes y flujos de trabajo funcionales y fluidos.',
    image: '/src/assets/images/team_member_mariana_1782431269210.jpg',
    socials: {
      linkedin: '#',
      instagram: '#'
    }
  },
  {
    id: 'm3',
    name: 'Ing. Héctor Castro',
    role: 'Director de Ingeniería y Control de Calidad',
    specialty: 'Levantamiento Láser y Nivelación Micrométrica',
    experience: '10 Años de Trayectoria',
    bio: 'Supervisa el riguroso levantamiento técnico y la instalación en obra. Utiliza instrumentación láser de grado industrial para garantizar un encaje impecable que se adapta perfectamente a la arquitectura de su hogar.',
    image: '/src/assets/images/team_member_hector_1782431281447.jpg',
    socials: {
      linkedin: '#',
      instagram: '#'
    }
  }
];
