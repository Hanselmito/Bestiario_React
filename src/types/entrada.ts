import type { Monstruo } from "./monstruo"
import type { Lugar } from "./lugare"

export type Entrada = {
    id: number,
    titular?: string,
    imagen?: string,
    cuerpo?: string,
    categoria?: string,
    etiquetas?: string[],
    monstruos: Monstruo[],
    lugares: Lugar[]
  }