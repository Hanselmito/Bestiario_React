export type Monstruo = {
    id: number,
    nombre: string,
    imagen: string,
    titulo: string,
    clase: 'Bestia de colmillos' | 'Wyvern de colmillos' | 'Dragón anciano' | 'Anfibio' | 'Wyvern Pájaro' | 'Wyvern Volador' | 'Wyvern Brutal' | 'Leviatán' | 'Wyvern nadador',
    debilidades: string[],
    Elementos: string[],
    Estados: string[],
    hostilidad: 'Bajo' | 'Medio' | 'Alto' | 'Extremo'
  }