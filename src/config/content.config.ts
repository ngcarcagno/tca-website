export const siteContent = {
  metadata: {
    title: 'Grupo TCA | Excelencia en Salud Mental',
    description: 'Especialistas en Psiquiatría, Psicología y Nutrición con un enfoque integral y humano en el corazón de Buenos Aires.',
    keywords: 'TCA, Psiquiatría, Psicología, Nutrición, Salud Mental, Buenos Aires',
    ogImage: '/og-image.jpg',
  },
  
  navigation: {
    logo: { text: 'Grupo TCA', icon: 'clinical_notes' },
    links: [
      { label: 'Inicio', href: '#inicio' },
      { label: 'Formación', href: '#formacion' },
      { label: 'Tratamientos', href: '#tratamientos' },
      { label: 'Nuestro Equipo', href: '#equipo' },
    ],
    cta: { text: 'Agenda Consulta', href: '#contacto' }
  },
  
  hero: {
    preTitle: 'Cuidado',
    highlightTitle: 'Personalizado',
    postTitle: 'en cada etapa de la vida',
    subtitle: 'Especialistas en Psiquiatría, Psicología y Nutrición con un enfoque integral y humano en el corazón de Buenos Aires.',
    badges: [
      { text: 'Psiquiatría', icon: 'psychology' },
      { text: 'Psicología', icon: 'favorite' },
      { text: 'Nutrición', icon: 'nutrition' }
    ]
  },

  formacion: {
    tag: 'Excelencia Académica',
    title: 'Nuestra',
    titleHighlight: 'Formación',
    description: 'Somos un equipo de profesionales formados en los centros de referencia más prestigiosos de Argentina. Nuestra práctica se fundamenta en la evidencia científica y la calidez humana, especializándonos en el tratamiento integral de los Trastornos de la Conducta Alimentaria.',
    stats: [
      { title: 'Especialización', desc: 'Enfoque interdisciplinario en TCA, integrando psiquiatría, psicología y nutrición clínica avanzada.' },
      { title: 'Trayectoria', desc: 'Años de experiencia en hospitales públicos y clínicas privadas de alta complejidad en Buenos Aires.' }
    ],
    cta: { text: 'Conoce al equipo completo', href: '#' },
    institutions: {
      title: 'Centros de Referencia',
      subtitle: 'Instituciones donde hemos consolidado nuestra experiencia clínica y académica.',
      pills: [
        { name: 'Hospital Borda', colorClass: 'bg-primary' },
        { name: 'UBA Medicina', colorClass: 'bg-orange-400' },
        { name: 'Fleni', colorClass: 'bg-green-400', isLarge: true },
        { name: 'Investigación Clínica', colorClass: 'bg-primary', isIcon: true },
        { name: 'Hospital Moyano', colorClass: 'bg-purple-400' },
        { name: 'APSAP', colorClass: 'bg-yellow-400' }
      ]
    }
  },
  
  tratamientos: {
    tag: 'Nuestros Servicios',
    title: 'Tratamientos Especializados',
    cards: [
      {
        id: '01',
        title: 'Psiquiatría Especializada',
        description: 'Evaluación diagnóstica precisa y manejo farmacológico cuando es necesario, siempre en sintonía con el proceso terapéutico.',
        linkText: 'Conocer más',
        colorKey: 'cardBlue' // Tying to primary/blue styling
      },
      {
        id: '02',
        title: 'Psicoterapia Focalizada',
        description: 'Espacios seguros para explorar emociones y patrones de pensamiento, utilizando enfoques cognitivo-conductuales y sistémicos.',
        linkText: 'Ver enfoque',
        colorKey: 'cardCream' // Tying to amber styling
      },
      {
        id: '03',
        title: 'Reeducación Nutricional',
        description: 'Trabajo conjunto con nutricionistas especializados para reconstruir una relación saludable y flexible con la alimentación.',
        linkText: 'Nuestro método',
        colorKey: 'cardGreen' // Tying to emerald/green styling
      },
      {
        id: '04',
        title: 'Orientación Familiar',
        description: 'El entorno es clave. Brindamos herramientas y contención a familias para que sean aliados activos en la recuperación.',
        linkText: 'Leer más',
        colorKey: 'cardPurple' // Tying to purple styling
      },
      {
        id: '05',
        title: 'Telemedicina y Soporte Virtual',
        description: 'Entendemos la necesidad de accesibilidad. Ofrecemos sesiones online seguras y confidenciales para pacientes en todo el país o con dificultades de movilidad.',
        linkText: 'Consultar modalidad',
        colorKey: 'light' // Tying to slate-50 styling
      }
    ]
  },
  
  equipo: {
    tag: 'PROFESIONALES',
    title: 'Nuestro Equipo',
    cta: 'Ver equipo completo',
    members: [
      {
        name: 'Dra. Sofía Mendez',
        role: 'Psiquiatra Especialista en TCA',
        info: 'MP 123456 - Ex Residente Hospital Borda',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2uRUpirEdyhMXxbyc82KesTBUNHajdCm8aR-DwXOh_-yxxlWfZ5m3qDOJsH_2LNDpc0LB1TKCUuPYiP4Vsdd1cwrhzu3zz7v8YueYBdHhKAHLoD1VKNdXa5T4aZRWCjzua05HqElLEPe7VLBexY5lKidItXxcGb7ATCKSofZkO9uFCuC0WzWPicu9HnAUt2eMKmzAGkmnfno_zs3eKhDVf0781q5Ems7pchjb-1xQN37WO-nz-zylYUFUXHMMuOUqTBcswsBxK-M',
        colorKey: 'cardBlue'
      },
      {
        name: 'Dr. Alejandro Ruiz',
        role: 'Director Médico',
        info: 'MN 98765 - Docente UBA',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADwno7HR4iFpJtNvbkWPhAI4qdKpdUJK5NK1NVWTJvz1NCIU5QF5l4JwU09hj-Q8uD1dJmjI_cq0ZT-T8-VYEgHKgLkB_B-RqEUE7m3OojDcWsT4_JQv9ApR9Rj0CY_K7bavBhqAk9o3TeRC17lt_Fb57E1ZH48p1Shd2ZzmVn5b4-yi17Qhqck0iHoIlkrS_ROJsCsmybWe2oXXvHu97jqS7w9qNIg_IcY1UkedidydaunadRBeybzK5RBisaSDLdc5KcwdrlFHI',
        colorKey: 'cardCream'
      },
      {
        name: 'Lic. Clara Viale',
        role: 'Coord. de Psicoterapia',
        info: 'MN 44321 - Especialista Cognitivo Conductual',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYwioQ6ZPWks5fPA-0tpitdAXJIVQcywFh1zekiDbupp8xqqY7wB3Q_j8mgYZ0lOKrbQIEkzd0s50wzsaRDcB1buivOTRhg2xvTIRu5Cuv-Knq1oSJ2Bax7MmP4_rHbC7PKInPEUJ0ziUtqTj5N3mFroZ5P_4wqmCv7cBJWCCUmWrJzheoYmNwkPRiDZhk2PklzqmgFCI6EGMu-5oUqD7gRH1Y0vad3XH9ksP188-X_4y6M7sM5Cox9V2TA4t3Pmwt6kyJoJR9aAE',
        colorKey: 'cardGreen'
      }
    ]
  },
  
  contacto: {
    schedule: {
      title: 'Agenda tu consulta',
      availableLabel: 'Horarios Disponibles',
      monthLabel: 'Mayo 2024'
    },
    form: {
      title: '¿Dudas o Consultas?',
      description: 'Déjanos tu mensaje y un especialista se pondrá en contacto contigo en las próximas 24 horas.',
      fields: {
        name: { label: 'Nombre completo', placeholder: 'Ej. Juan Pérez' },
        email: { label: 'Email', placeholder: 'email@ejemplo.com' },
        message: { label: 'Mensaje', placeholder: '¿Cómo podemos ayudarte?' }
      },
      submitText: 'Enviar Mensaje'
    }
  },
  
  footer: {
    brand: {
      name: 'Grupo TCA',
      description: 'Especialistas en la salud mental con base en la excelencia académica y el trato humanizado.'
    },
    navTitles: {
      navigation: 'Navegación',
      location: 'Ubicación'
    },
    location: {
      text: 'Recoleta, Buenos Aires\nArgentina',
      short: 'Buenos Aires, Argentina'
    },
    copyright: '© 2024 Grupo TCA. Todos los derechos reservados.',
    links: [
      { label: 'Política de Privacidad', href: '#' },
      { label: 'Términos y Condiciones', href: '#' }
    ]
  }
} as const;

export type SiteContent = typeof siteContent;
