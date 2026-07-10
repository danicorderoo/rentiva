/**
 * Datos geográficos de México para formularios
 * Estados y demarcaciones territoriales
 */

export interface StateOption {
  label: string;
  value: string;
}

export interface NationalityOption {
  label: string;
  value: string;
}

export interface TerritorialDivision {
  label: string;
  value: string;
}

// Estados de México
export const MEXICO_STATES: StateOption[] = [
  { label: "Aguascalientes", value: "aguascalientes" },
  { label: "Baja California", value: "baja-california" },
  { label: "Baja California Sur", value: "baja-california-sur" },
  { label: "Campeche", value: "campeche" },
  { label: "Chiapas", value: "chiapas" },
  { label: "Chihuahua", value: "chihuahua" },
  { label: "Ciudad de México", value: "cdmx" },
  { label: "Coahuila", value: "coahuila" },
  { label: "Colima", value: "colima" },
  { label: "Durango", value: "durango" },
  { label: "Guanajuato", value: "guanajuato" },
  { label: "Guerrero", value: "guerrero" },
  { label: "Hidalgo", value: "hidalgo" },
  { label: "Jalisco", value: "jalisco" },
  { label: "México", value: "mexico" },
  { label: "Michoacán", value: "michoacan" },
  { label: "Morelos", value: "morelos" },
  { label: "Nayarit", value: "nayarit" },
  { label: "Nuevo León", value: "nuevo-leon" },
  { label: "Oaxaca", value: "oaxaca" },
  { label: "Puebla", value: "puebla" },
  { label: "Querétaro", value: "queretaro" },
  { label: "Quintana Roo", value: "quintana-roo" },
  { label: "San Luis Potosí", value: "san-luis-potosi" },
  { label: "Sinaloa", value: "sinaloa" },
  { label: "Sonora", value: "sonora" },
  { label: "Tabasco", value: "tabasco" },
  { label: "Tamaulipas", value: "tamaulipas" },
  { label: "Tlaxcala", value: "tlaxcala" },
  { label: "Veracruz", value: "veracruz" },
  { label: "Yucatán", value: "yucatan" },
  { label: "Zacatecas", value: "zacatecas" },
];

export const NATIONALITIES = [
  { label: "Mexicana", value: "MEXICAN" },
  { label: "Extranjera", value: "FOREIGN" },
];

export const REFERENCE_RELATIONS = [
  { label: "Familiar", value: "FAMILY" },
  { label: "Laboral", value: "WORK" },
  { label: "Personal", value: "PERSONAL" },
  { label: "Otro", value: "OTHER" },
];

export const CONJUGAL_RELATIONS = [
  { label: "Cónyuge", value: "SPOUSE" },
  { label: "Concubino(a)", value: "COMMON_LAW_PARTNER" },
  { label: "Unión civil", value: "CIVIL_UNION" },
  { label: "Pareja", value: "PARTNER" },
  { label: "Ex cónyuge", value: "EX_SPOUSE" },
];

export const IDENTIFICATION_TYPES = [
  { label: "INE / IFE", value: "INE" },
  { label: "Pasaporte", value: "PASSPORT" },
  { label: "Cédula profesional", value: "PROFESSIONAL_ID" },
  { label: "Licencia de conducir", value: "DRIVER_LICENSE" },
  { label: "Cartilla militar", value: "MILITARY_ID" },
  { label: "Documento migratorio", value: "IMMIGRATION_DOCUMENT" },
  { label: "Otro", value: "OTHER" },
];

// Alcaldías de Ciudad de México
export const CDMX_ALCALDIAS: TerritorialDivision[] = [
  { label: "Álvaro Obregón", value: "alvaro-obregon" },
  { label: "Azcapotzalco", value: "azcapotzalco" },
  { label: "Benito Juárez", value: "benito-juarez" },
  { label: "Coyoacán", value: "coyoacan" },
  { label: "Cuajimalpa de Morelos", value: "cuajimalpa" },
  { label: "Cuauhtémoc", value: "cuauhtemoc" },
  { label: "Gustavo A. Madero", value: "gustavo-a-madero" },
  { label: "Iztacalco", value: "iztacalco" },
  { label: "Iztapalapa", value: "iztapalapa" },
  { label: "La Magdalena Contreras", value: "la-magdalena-contreras" },
  { label: "Miguel Hidalgo", value: "miguel-hidalgo" },
  { label: "Milpa Alta", value: "milpa-alta" },
  { label: "Tláhuac", value: "tlahuac" },
  { label: "Tlalpan", value: "tlalpan" },
  { label: "Venustiano Carranza", value: "venustiano-carranza" },
  { label: "Xochimilco", value: "xochimilco" },
];

// Municipios principales por estado (top 10-15 más poblados/importantes)
export const MUNICIPALITIES_BY_STATE: Record<string, TerritorialDivision[]> = {
  aguascalientes: [
    { label: "Aguascalientes", value: "aguascalientes" },
    { label: "Calvillo", value: "calvillo" },
    { label: "Jesús María", value: "jesus-maria" },
    { label: "Rincón de Romos", value: "rincon-de-romos" },
    { label: "San Francisco de los Romo", value: "san-francisco-de-los-romo" },
  ],
  "baja-california": [
    { label: "Tijuana", value: "tijuana" },
    { label: "Mexicali", value: "mexicali" },
    { label: "Ensenada", value: "ensenada" },
    { label: "Tecate", value: "tecate" },
    { label: "Playas de Rosarito", value: "playas-de-rosarito" },
  ],
  "baja-california-sur": [
    { label: "La Paz", value: "la-paz" },
    { label: "Los Cabos", value: "los-cabos" },
    { label: "Comondú", value: "comondu" },
    { label: "Loreto", value: "loreto" },
    { label: "Mulegé", value: "mulege" },
  ],
  campeche: [
    { label: "Campeche", value: "campeche" },
    { label: "Carmen", value: "carmen" },
    { label: "Champotón", value: "champoton" },
    { label: "Escárcega", value: "escarcega" },
    { label: "Calkiní", value: "calkini" },
  ],
  chiapas: [
    { label: "Tuxtla Gutiérrez", value: "tuxtla-gutierrez" },
    { label: "Tapachula", value: "tapachula" },
    {
      label: "San Cristóbal de las Casas",
      value: "san-cristobal-de-las-casas",
    },
    { label: "Comitán de Domínguez", value: "comitan-de-dominguez" },
    { label: "Chiapa de Corzo", value: "chiapa-de-corzo" },
    { label: "Palenque", value: "palenque" },
  ],
  chihuahua: [
    { label: "Chihuahua", value: "chihuahua" },
    { label: "Ciudad Juárez", value: "ciudad-juarez" },
    { label: "Cuauhtémoc", value: "cuauhtemoc" },
    { label: "Delicias", value: "delicias" },
    { label: "Parral", value: "parral" },
    { label: "Nuevo Casas Grandes", value: "nuevo-casas-grandes" },
  ],
  coahuila: [
    { label: "Saltillo", value: "saltillo" },
    { label: "Torreón", value: "torreon" },
    { label: "Monclova", value: "monclova" },
    { label: "Piedras Negras", value: "piedras-negras" },
    { label: "Acuña", value: "acuna" },
    { label: "Ramos Arizpe", value: "ramos-arizpe" },
  ],
  colima: [
    { label: "Colima", value: "colima" },
    { label: "Manzanillo", value: "manzanillo" },
    { label: "Tecomán", value: "tecoman" },
    { label: "Villa de Álvarez", value: "villa-de-alvarez" },
    { label: "Armería", value: "armeria" },
  ],
  durango: [
    { label: "Durango", value: "durango" },
    { label: "Gómez Palacio", value: "gomez-palacio" },
    { label: "Lerdo", value: "lerdo" },
    { label: "Santiago Papasquiaro", value: "santiago-papasquiaro" },
    { label: "Guadalupe Victoria", value: "guadalupe-victoria" },
  ],
  guanajuato: [
    { label: "León", value: "leon" },
    { label: "Irapuato", value: "irapuato" },
    { label: "Celaya", value: "celaya" },
    { label: "Salamanca", value: "salamanca" },
    { label: "Guanajuato", value: "guanajuato" },
    { label: "San Miguel de Allende", value: "san-miguel-de-allende" },
    { label: "Silao", value: "silao" },
  ],
  guerrero: [
    { label: "Acapulco", value: "acapulco" },
    { label: "Chilpancingo", value: "chilpancingo" },
    { label: "Iguala", value: "iguala" },
    { label: "Zihuatanejo", value: "zihuatanejo" },
    { label: "Taxco", value: "taxco" },
  ],
  hidalgo: [
    { label: "Pachuca", value: "pachuca" },
    { label: "Tulancingo", value: "tulancingo" },
    { label: "Tula de Allende", value: "tula-de-allende" },
    { label: "Tizayuca", value: "tizayuca" },
    { label: "Tepeji del Río", value: "tepeji-del-rio" },
  ],
  jalisco: [
    { label: "Guadalajara", value: "guadalajara" },
    { label: "Zapopan", value: "zapopan" },
    { label: "Tlaquepaque", value: "tlaquepaque" },
    { label: "Tonalá", value: "tonala" },
    { label: "Tlajomulco de Zúñiga", value: "tlajomulco-de-zuniga" },
    { label: "Puerto Vallarta", value: "puerto-vallarta" },
    { label: "El Salto", value: "el-salto" },
  ],
  mexico: [
    { label: "Ecatepec", value: "ecatepec" },
    { label: "Nezahualcóyotl", value: "nezahualcoyotl" },
    { label: "Naucalpan", value: "naucalpan" },
    { label: "Tlalnepantla", value: "tlalnepantla" },
    { label: "Toluca", value: "toluca" },
    { label: "Chimalhuacán", value: "chimalhuacan" },
    { label: "Atizapán de Zaragoza", value: "atizapan-de-zaragoza" },
    { label: "Cuautitlán Izcalli", value: "cuautitlan-izcalli" },
  ],
  michoacan: [
    { label: "Morelia", value: "morelia" },
    { label: "Uruapan", value: "uruapan" },
    { label: "Zamora", value: "zamora" },
    { label: "Lázaro Cárdenas", value: "lazaro-cardenas" },
    { label: "Pátzcuaro", value: "patzcuaro" },
  ],
  morelos: [
    { label: "Cuernavaca", value: "cuernavaca" },
    { label: "Jiutepec", value: "jiutepec" },
    { label: "Cuautla", value: "cuautla" },
    { label: "Temixco", value: "temixco" },
    { label: "Yautepec", value: "yautepec" },
  ],
  nayarit: [
    { label: "Tepic", value: "tepic" },
    { label: "Bahía de Banderas", value: "bahia-de-banderas" },
    { label: "Santiago Ixcuintla", value: "santiago-ixcuintla" },
    { label: "Compostela", value: "compostela" },
    { label: "Tuxpan", value: "tuxpan" },
  ],
  "nuevo-leon": [
    { label: "Monterrey", value: "monterrey" },
    { label: "Guadalupe", value: "guadalupe" },
    { label: "San Nicolás de los Garza", value: "san-nicolas-de-los-garza" },
    { label: "Apodaca", value: "apodaca" },
    { label: "San Pedro Garza García", value: "san-pedro-garza-garcia" },
    { label: "Escobedo", value: "escobedo" },
    { label: "Santa Catarina", value: "santa-catarina" },
  ],
  oaxaca: [
    { label: "Oaxaca de Juárez", value: "oaxaca-de-juarez" },
    { label: "Salina Cruz", value: "salina-cruz" },
    { label: "Juchitán", value: "juchitan" },
    { label: "Tuxtepec", value: "tuxtepec" },
    { label: "Huajuapan de León", value: "huajuapan-de-leon" },
  ],
  puebla: [
    { label: "Puebla", value: "puebla" },
    { label: "Tehuacán", value: "tehuacan" },
    { label: "San Martín Texmelucan", value: "san-martin-texmelucan" },
    { label: "Atlixco", value: "atlixco" },
    { label: "Cholula", value: "cholula" },
  ],
  queretaro: [
    { label: "Querétaro", value: "queretaro" },
    { label: "San Juan del Río", value: "san-juan-del-rio" },
    { label: "Corregidora", value: "corregidora" },
    { label: "El Marqués", value: "el-marques" },
    { label: "Tequisquiapan", value: "tequisquiapan" },
  ],
  "quintana-roo": [
    { label: "Cancún", value: "cancun" },
    { label: "Playa del Carmen", value: "playa-del-carmen" },
    { label: "Chetumal", value: "chetumal" },
    { label: "Cozumel", value: "cozumel" },
    { label: "Tulum", value: "tulum" },
  ],
  "san-luis-potosi": [
    { label: "San Luis Potosí", value: "san-luis-potosi" },
    {
      label: "Soledad de Graciano Sánchez",
      value: "soledad-de-graciano-sanchez",
    },
    { label: "Ciudad Valles", value: "ciudad-valles" },
    { label: "Matehuala", value: "matehuala" },
    { label: "Rioverde", value: "rioverde" },
  ],
  sinaloa: [
    { label: "Culiacán", value: "culiacan" },
    { label: "Mazatlán", value: "mazatlan" },
    { label: "Los Mochis", value: "los-mochis" },
    { label: "Guasave", value: "guasave" },
    { label: "Guamúchil", value: "guamuchil" },
  ],
  sonora: [
    { label: "Hermosillo", value: "hermosillo" },
    { label: "Ciudad Obregón", value: "ciudad-obregon" },
    { label: "Nogales", value: "nogales" },
    { label: "San Luis Río Colorado", value: "san-luis-rio-colorado" },
    { label: "Navojoa", value: "navojoa" },
  ],
  tabasco: [
    { label: "Villahermosa", value: "villahermosa" },
    { label: "Cárdenas", value: "cardenas" },
    { label: "Comalcalco", value: "comalcalco" },
    { label: "Huimanguillo", value: "huimanguillo" },
    { label: "Macuspana", value: "macuspana" },
  ],
  tamaulipas: [
    { label: "Reynosa", value: "reynosa" },
    { label: "Matamoros", value: "matamoros" },
    { label: "Nuevo Laredo", value: "nuevo-laredo" },
    { label: "Tampico", value: "tampico" },
    { label: "Ciudad Victoria", value: "ciudad-victoria" },
    { label: "Ciudad Madero", value: "ciudad-madero" },
  ],
  tlaxcala: [
    { label: "Tlaxcala", value: "tlaxcala" },
    { label: "Apizaco", value: "apizaco" },
    { label: "Huamantla", value: "huamantla" },
    { label: "Chiautempan", value: "chiautempan" },
    { label: "San Pablo del Monte", value: "san-pablo-del-monte" },
  ],
  veracruz: [
    { label: "Veracruz", value: "veracruz" },
    { label: "Xalapa", value: "xalapa" },
    { label: "Coatzacoalcos", value: "coatzacoalcos" },
    { label: "Poza Rica", value: "poza-rica" },
    { label: "Córdoba", value: "cordoba" },
    { label: "Boca del Río", value: "boca-del-rio" },
  ],
  yucatan: [
    { label: "Mérida", value: "merida" },
    { label: "Kanasín", value: "kanasin" },
    { label: "Valladolid", value: "valladolid" },
    { label: "Tizimín", value: "tizimin" },
    { label: "Progreso", value: "progreso" },
  ],
  zacatecas: [
    { label: "Zacatecas", value: "zacatecas" },
    { label: "Fresnillo", value: "fresnillo" },
    { label: "Guadalupe", value: "guadalupe" },
    { label: "Jerez", value: "jerez" },
    { label: "Río Grande", value: "rio-grande" },
  ],
};

// Valores válidos para validación
export const VALID_STATES = MEXICO_STATES.map((state) => state.value);
export const VALID_NATIONALITIES = NATIONALITIES.map(
  (nationalities) => nationalities.value,
);
export const VALID_CDMX_ALCALDIAS = CDMX_ALCALDIAS.map(
  (alcaldia) => alcaldia.value,
);

// Función helper para determinar si un estado es CDMX
export const isCDMX = (stateValue: string): boolean => {
  return stateValue === "cdmx";
};

// Función helper para obtener las opciones de demarcación territorial
export const getTerritorialOptions = (
  stateValue: string,
): TerritorialDivision[] => {
  if (isCDMX(stateValue)) {
    return CDMX_ALCALDIAS;
  }
  // Para otros estados, devolver municipios sugeridos
  return MUNICIPALITIES_BY_STATE[stateValue] || [];
};

// Función para obtener municipios sugeridos por estado
export const getMunicipalitySuggestions = (
  stateValue: string,
): TerritorialDivision[] => {
  return MUNICIPALITIES_BY_STATE[stateValue] || [];
};

// Colonias por demarcación territorial (ejemplo para CDMX y algunos municipios)
export const NEIGHBORHOODS_BY_TERRITORIAL_UNIT: Record<
  string,
  TerritorialDivision[]
> = {
  // Alcaldías de CDMX
  "benito-juarez": [
    { label: "Del Valle Centro", value: "del-valle-centro" },
    { label: "Del Valle Norte", value: "del-valle-norte" },
    { label: "Del Valle Sur", value: "del-valle-sur" },
    { label: "Narvarte Poniente", value: "narvarte-poniente" },
    { label: "Narvarte Oriente", value: "narvarte-oriente" },
    { label: "Doctores", value: "doctores" },
    { label: "Álamos", value: "alamos" },
    { label: "Acacias", value: "acacias" },
    { label: "Portales Norte", value: "portales-norte" },
    { label: "Portales Sur", value: "portales-sur" },
  ],
  "miguel-hidalgo": [
    { label: "Polanco I Sección", value: "polanco-i-seccion" },
    { label: "Polanco II Sección", value: "polanco-ii-seccion" },
    { label: "Polanco III Sección", value: "polanco-iii-seccion" },
    { label: "Polanco IV Sección", value: "polanco-iv-seccion" },
    { label: "Polanco V Sección", value: "polanco-v-seccion" },
    { label: "Anzures", value: "anzures" },
    { label: "Granada", value: "granada" },
    { label: "Ampliación Granada", value: "ampliacion-granada" },
    { label: "Condesa", value: "condesa" },
    { label: "Roma Norte", value: "roma-norte" },
  ],
  cuauhtemoc: [
    { label: "Centro Histórico", value: "centro-historico" },
    { label: "Roma Norte", value: "roma-norte" },
    { label: "Roma Sur", value: "roma-sur" },
    { label: "Condesa", value: "condesa" },
    { label: "Hipódromo", value: "hipodromo" },
    { label: "Hipódromo Condesa", value: "hipodromo-condesa" },
    { label: "Juárez", value: "juarez" },
    { label: "Tabacalera", value: "tabacalera" },
    { label: "Santa María la Ribera", value: "santa-maria-la-ribera" },
    { label: "Doctores", value: "doctores" },
  ],
  coyoacan: [
    { label: "Coyoacán Centro", value: "coyoacan-centro" },
    { label: "Del Carmen", value: "del-carmen" },
    { label: "San Diego Churubusco", value: "san-diego-churubusco" },
    { label: "Churubusco Country Club", value: "churubusco-country-club" },
    { label: "Copilco Universidad", value: "copilco-universidad" },
    { label: "Ciudad Universitaria", value: "ciudad-universitaria" },
    { label: "Pedregal de San Ángel", value: "pedregal-de-san-angel" },
    { label: "Jardines del Pedregal", value: "jardines-del-pedregal" },
    { label: "San Ángel", value: "san-angel" },
    { label: "Tlacopac", value: "tlacopac" },
  ],
  "alvaro-obregon": [
    { label: "San Ángel", value: "san-angel" },
    { label: "San Ángel Inn", value: "san-angel-inn" },
    { label: "Tlacopac", value: "tlacopac" },
    { label: "Altavista", value: "altavista" },
    { label: "Campestre", value: "campestre" },
    { label: "Florida", value: "florida" },
    { label: "Guadalupe Inn", value: "guadalupe-inn" },
    { label: "San José Insurgentes", value: "san-jose-insurgentes" },
    { label: "Mixcoac", value: "mixcoac" },
    { label: "Insurgentes Mixcoac", value: "insurgentes-mixcoac" },
  ],
  // Ejemplos de municipios del Estado de México
  nezahualcoyotl: [
    { label: "Benito Juárez", value: "benito-juarez-neza" },
    { label: "Ciudad Lago", value: "ciudad-lago" },
    { label: "Evolución", value: "evolucion" },
    { label: "Metropolitana 1ra Sección", value: "metropolitana-1ra-seccion" },
    { label: "Metropolitana 2da Sección", value: "metropolitana-2da-seccion" },
    { label: "Metropolitana 3ra Sección", value: "metropolitana-3ra-seccion" },
    { label: "Reforma", value: "reforma" },
    { label: "El Sol", value: "el-sol" },
    { label: "Esperanza", value: "esperanza" },
    { label: "Las Águilas", value: "las-aguilas-neza" },
  ],
  ecatepec: [
    {
      label: "Fraccionamiento Las Américas",
      value: "fraccionamiento-las-americas",
    },
    { label: "Ciudad Azteca", value: "ciudad-azteca" },
    { label: "Jardines de Morelos", value: "jardines-de-morelos" },
    { label: "Las Américas", value: "las-americas" },
    { label: "Olimpica", value: "olimpica" },
    { label: "Sagitario", value: "sagitario" },
    { label: "Tierra Blanca", value: "tierra-blanca" },
    { label: "Valle de Aragón", value: "valle-de-aragon" },
    {
      label: "Granjas Valle de Guadalupe",
      value: "granjas-valle-de-guadalupe",
    },
    { label: "Río de Luz", value: "rio-de-luz" },
  ],
  // Ejemplos de Guadalajara, Jalisco
  guadalajara: [
    { label: "Centro", value: "centro-guadalajara" },
    { label: "Americana", value: "americana" },
    { label: "Providencia", value: "providencia" },
    { label: "Chapalita", value: "chapalita" },
    { label: "Ciudad del Sol", value: "ciudad-del-sol" },
    { label: "Colinas de San Javier", value: "colinas-de-san-javier" },
    { label: "Country Club", value: "country-club" },
    { label: "Jardines del Bosque", value: "jardines-del-bosque" },
    { label: "Lafayette", value: "lafayette" },
    { label: "Monraz", value: "monraz" },
  ],
  zapopan: [
    { label: "Zapopan Centro", value: "zapopan-centro" },
    { label: "Puerta de Hierro", value: "puerta-de-hierro" },
    { label: "Andares", value: "andares" },
    { label: "Valle Real", value: "valle-real" },
    { label: "Santa Fe", value: "santa-fe-zapopan" },
    { label: "Tesistán", value: "tesistan" },
    { label: "La Calma", value: "la-calma" },
    { label: "Lomas del Valle", value: "lomas-del-valle" },
    { label: "Arcos Vallarta", value: "arcos-vallarta" },
    { label: "Ciudad Granja", value: "ciudad-granja" },
  ],
};

// Función para filtrar municipios por búsqueda
export const filterMunicipalities = (
  stateValue: string,
  searchTerm: string,
): TerritorialDivision[] => {
  const municipalities = getMunicipalitySuggestions(stateValue);
  if (!searchTerm || searchTerm.length < 2) {
    return municipalities;
  }

  const normalizedSearch = searchTerm.toLowerCase().trim();
  return municipalities.filter(
    (municipality) =>
      municipality.label.toLowerCase().includes(normalizedSearch) ||
      municipality.value.toLowerCase().includes(normalizedSearch),
  );
};

// Función helper para validar demarcación territorial
export const isValidTerritorialDivision = (
  stateValue: string,
  territorialValue: string,
): boolean => {
  if (isCDMX(stateValue)) {
    return VALID_CDMX_ALCALDIAS.includes(territorialValue);
  }
  // Para otros estados, cualquier texto válido es aceptable
  return !!(territorialValue && territorialValue.trim().length >= 2);
};

// Función para obtener colonias por demarcación territorial
// Función helper para normalizar valores de búsqueda
const normalizeSearchKey = (value: string): string => {
  return value
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Espacios a guiones
    .replace(/[áàäâ]/g, "a")
    .replace(/[éèëê]/g, "e")
    .replace(/[íìïî]/g, "i")
    .replace(/[óòöô]/g, "o")
    .replace(/[úùüû]/g, "u")
    .replace(/[ñ]/g, "n");
};

export const getNeighborhoodsByTerritorialUnit = (
  territorialUnitValue: string,
): TerritorialDivision[] => {
  // Intentar búsqueda directa primero
  let result = NEIGHBORHOODS_BY_TERRITORIAL_UNIT[territorialUnitValue];

  // Si no encuentra, intentar con valor normalizado
  if (!result) {
    const normalizedValue = normalizeSearchKey(territorialUnitValue);
    result = NEIGHBORHOODS_BY_TERRITORIAL_UNIT[normalizedValue];
  }

  // Si aún no encuentra, buscar en todas las claves normalizadas
  if (!result) {
    const availableKeys = Object.keys(NEIGHBORHOODS_BY_TERRITORIAL_UNIT);
    const normalizedInput = normalizeSearchKey(territorialUnitValue);
    const matchingKey = availableKeys.find(
      (key) => normalizeSearchKey(key) === normalizedInput,
    );

    if (matchingKey) {
      result = NEIGHBORHOODS_BY_TERRITORIAL_UNIT[matchingKey];
    }
  }

  const finalResult = result || [];
  return finalResult;
};

// Función para filtrar colonias por búsqueda
export const filterNeighborhoods = (
  territorialUnitValue: string,
  searchTerm: string,
): TerritorialDivision[] => {
  const neighborhoods = getNeighborhoodsByTerritorialUnit(territorialUnitValue);
  if (!searchTerm || searchTerm.length < 2) {
    return neighborhoods;
  }

  const normalizedSearch = searchTerm.toLowerCase().trim();
  return neighborhoods.filter(
    (neighborhood) =>
      neighborhood.label.toLowerCase().includes(normalizedSearch) ||
      neighborhood.value.toLowerCase().includes(normalizedSearch),
  );
};

// Función helper para validar colonia
export const isValidNeighborhood = (
  territorialUnitValue: string,
  neighborhoodValue: string,
): boolean => {
  if (!neighborhoodValue || neighborhoodValue.trim().length === 0) {
    return true; // Las colonias pueden ser opcionales
  }

  const availableNeighborhoods =
    getNeighborhoodsByTerritorialUnit(territorialUnitValue);
  if (availableNeighborhoods.length === 0) {
    // Si no hay colonias predefinidas para esta demarcación, cualquier texto es válido
    return neighborhoodValue.trim().length >= 2;
  }

  // Si hay colonias predefinidas, verificar que sea una de ellas o permitir texto libre
  return (
    availableNeighborhoods.some((n) => n.value === neighborhoodValue) ||
    neighborhoodValue.trim().length >= 2
  );
};
