import type { Entrada } from "../types/entrada";

export const entradas: Entrada[] = [
  {
    id: 1,
    titular: "Bestiario de los monstruos del juego: Monster Hunter",
    imagen: "https://wallpapers.com/images/hd/monster-hunter-world-monster-hunter-generations-lu6ghmk38ti4rdt6.webp",
    cuerpo: ``,
    categoria: "React",
    etiquetas: ["React", "Frontend", "JavaScript"],
    monstruos: [
      {
        id: 1,
        nombre: "Rathalos",
        titulo: "El Rey de los Cielos",
        imagen: "https://imgs.search.brave.com/4xTrddIIxf8a4SuGGsAWGJ2a93PM9Iyl7FelAgqTOcM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zc2Iu/d2lraS5nYWxsZXJ5/L2ltYWdlcy90aHVt/Yi9mL2Y0L1JhdGhh/bG9zX01IVy5wbmcv/MzI1cHgtUmF0aGFs/b3NfTUhXLnBuZw",
        clase: "Wyvern Volador",
        debilidades: ["Dragón", "Rayo"],
        Elementos: ["Fuego"],
        Estados: ["Plaga de Fuego", "Veneno", "Aturdimiento"],
        hostilidad: "Alto"
      },
      {
        id: 2,
        nombre: "Nergigante",
        titulo: "Dragón Extinción",
        imagen: "https://i.redd.it/whats-the-difference-between-nergigante-and-ruiner-v0-kaornsow775e1.png?width=2022&format=png&auto=webp&s=ac271f571e8978a65e5537278726dc05e864c67a",
        clase: "Dragón anciano",
        debilidades: ["Hielo", "Dragón"],
        Elementos: ["Ninguno"],
        Estados: ["Ninguno"],
        hostilidad: "Extremo"
      },
      {
        id: 3,
        nombre: "Anjanath",
        titulo: "Wyvern Fauces Feroces",
        imagen: "https://www.mandatory.gg/wp-content/uploads/mandatory-mhrise-guides-monstres-anjanath.png",
        clase: "Wyvern Brutal",
        debilidades: ["Agua", "Hielo", "Rayo"],
        Elementos: ["Fuego"],
        Estados: ["Plaga de Fuego"],
        hostilidad: "Alto"
      },
      {
        id: 4,
        nombre: "Tobi-Kadachi",
        titulo: "Wyvern Trueno Volador",
        imagen: "https://monsterhunterwiki.org/images/thumb/3/3c/MHRS-Tobi-Kadachi_Render.png/194px-MHRS-Tobi-Kadachi_Render.png.webp",
        clase: "Wyvern de colmillos",
        debilidades: ["Agua","Fuego", "Hielo"],
        Elementos: ["Rayo"],
        Estados: ["Plaga de Rayo"],
        hostilidad: "Medio"
      }
    ],
    lugares: [
      {
        id: 1,
        nombre: "Astera",
        imagen: "https://imgs.search.brave.com/Z3Et_7zbprka6PVvnSxCS--bdCivMlf83oieiZXb9Js/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMxLWZyLm1pbGxl/bml1bS5nZy9hcnRp/Y2xlX29sZC9pbWFn/ZXMvY29udGVudS9h/Y3R1cy9KZXV4Vmlk/ZW8vbW9uc3Rlcl9o/dW50ZXJfd29ybGQv/bWh3X2FzdGVyYTEu/anBn",
      }
    ]
  }
];