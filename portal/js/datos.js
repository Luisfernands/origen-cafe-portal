/**
 * @fileoverview Datos de los lotes de café del portal Origen Café.
 * Los productores, fincas y precios son datos de ejemplo del proyecto.
 * Responsable: Luis Fernando Samboni Molina.
 */

/**
 * Lotes disponibles. El perfil de taza va en el orden de ATRIBUTOS (perfil.js):
 * Aroma, Acidez, Cuerpo, Dulzor, Balance.
 */
const LOTES_PORTAL = [
  {
    id: 'hui-01', nombre: 'La Esperanza', region: 'Huila', municipio: 'Pitalito',
    productor: 'Familia Ortiz', variedad: 'Caturra', proceso: 'Lavado', altitud: 1650,
    puntaje: 85.5, precioLibra: 32000, perfil: [8, 7.5, 7, 7.5, 8],
    notas: 'Panela, naranja y chocolate con leche'
  },
  {
    id: 'hui-02', nombre: 'El Mirador', region: 'Huila', municipio: 'Acevedo',
    productor: 'Asociación Las Brisas', variedad: 'Pink Bourbon', proceso: 'Honey', altitud: 1800,
    puntaje: 87, precioLibra: 45000, perfil: [8.5, 8, 7, 8.5, 8],
    notas: 'Frutos rojos, miel y flor de café'
  },
  {
    id: 'nar-01', nombre: 'Alto Volcán', region: 'Nariño', municipio: 'Buesaco',
    productor: 'Familia Rosero', variedad: 'Castillo', proceso: 'Honey', altitud: 2100,
    puntaje: 86, precioLibra: 38000, perfil: [8, 8.5, 6.5, 7.5, 7.5],
    notas: 'Limonaria, caña de azúcar y durazno'
  },
  {
    id: 'nar-02', nombre: 'Los Andes', region: 'Nariño', municipio: 'La Unión',
    productor: 'Cooperativa del Sur', variedad: 'Caturra', proceso: 'Lavado', altitud: 1950,
    puntaje: 84, precioLibra: 34000, perfil: [7.5, 8, 6.5, 7, 7.5],
    notas: 'Manzana verde, caramelo y cacao'
  },
  {
    id: 'cau-01', nombre: 'Monte Geisha', region: 'Cauca', municipio: 'Inzá',
    productor: 'Familia Guetio', variedad: 'Geisha', proceso: 'Natural', altitud: 1900,
    puntaje: 89, precioLibra: 52000, perfil: [9, 8.5, 7, 8.5, 8.5],
    notas: 'Jazmín, mandarina y té negro'
  },
  {
    id: 'cau-02', nombre: 'La Meseta', region: 'Cauca', municipio: 'Piendamó',
    productor: 'Asociación Tierradentro', variedad: 'Colombia', proceso: 'Lavado', altitud: 1700,
    puntaje: 84.5, precioLibra: 33000, perfil: [7.5, 7.5, 7.5, 7.5, 7.5],
    notas: 'Nuez, panela y cítricos suaves'
  },
  {
    id: 'tol-01', nombre: 'Cañón de las Hermosas', region: 'Tolima', municipio: 'Chaparral',
    productor: 'Familia Bocanegra', variedad: 'Tabi', proceso: 'Natural', altitud: 1850,
    puntaje: 86.5, precioLibra: 41000, perfil: [8.5, 7.5, 8, 8, 8],
    notas: 'Uva, vino tinto y chocolate amargo'
  },
  {
    id: 'tol-02', nombre: 'Planadas Alto', region: 'Tolima', municipio: 'Planadas',
    productor: 'Comunidad Nasa We\'sx', variedad: 'Castillo', proceso: 'Lavado', altitud: 1750,
    puntaje: 85, precioLibra: 35000, perfil: [8, 7.5, 7, 7.5, 7.5],
    notas: 'Mora, panela y vainilla'
  }
];

if (typeof module !== 'undefined') {
  module.exports = { LOTES_PORTAL };
}
