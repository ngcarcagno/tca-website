export const routesConfig = {
  home: '/',
  // anchor links
  sections: {
    inicio: '#inicio',
    formacion: '#formacion',
    tratamientos: '#tratamientos',
    equipo: '#equipo',
    contacto: '#contacto',
  },
  social: {
    instagram: '#',
    linkedin: '#'
  }
} as const;

export type RoutesConfig = typeof routesConfig;
