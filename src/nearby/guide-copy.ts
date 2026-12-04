export const guideCopy = {
  en: {
    nearby: "Nearby attractions",
    oldTown: "Old Caracas and the west",
    center: "Maripérez and central Caracas",
    east: "Eastern Caracas and El Hatillo",
    earlier: "More places to explore",
    about: (name: string) => `About ${name}`,
    navigate: (name: string) => `Directions to ${name}`,
    arrival: "Transport to the entrance",
    management: "Site management",
    remit: "Public authority",
    managerSentence: ["This site is managed by ", "."],
    authoritySentence: ["Public responsibility for this site rests with ", "."],
  },
  es: {
    nearby: "Lugares cercanos",
    oldTown: "Casco histórico y oeste de Caracas",
    center: "Maripérez y centro de Caracas",
    east: "Este de Caracas y El Hatillo",
    earlier: "Más lugares para explorar",
    about: (name: string) => `Acerca de ${name}`,
    navigate: (name: string) => `Cómo llegar a ${name}`,
    arrival: "Transporte hasta la entrada",
    management: "Gestión del lugar",
    remit: "Autoridad competente",
    managerSentence: ["Este lugar está a cargo de ", "."],
    authoritySentence: ["La competencia sobre este espacio corresponde a ", "."],
  },
  zh: {
    nearby: "周边游览",
    oldTown: "加拉加斯老城与西部",
    center: "马里佩雷斯与加拉加斯市中心",
    east: "加拉加斯东部与埃尔阿蒂略",
    earlier: "更多周边景点",
    about: (name: string) => `关于${name}`,
    navigate: (name: string) => `导航到${name}`,
    arrival: "前往景点入口",
    management: "管理主体",
    remit: "主管机构",
    managerSentence: ["这里由", "负责管理。"],
    authoritySentence: ["这个公共空间由", "主管。"],
  },
};

export const sectionCopy = {
  es: {
    intro: "Explora el lugar", feature: "Lo más destacado", discover: "Historia, arquitectura y experiencia",
    type: "Tipo de lugar", entrance: "Entrada y dirección", source: "Horario y acceso del recinto",
    managementQuestion: "¿Quién gestiona este lugar?",
  },
  en: {
    intro: "Discover this place", feature: "Highlights", discover: "History, architecture and experience",
    type: "Type of attraction", entrance: "Entrance and address", source: "Venue hours and access",
    managementQuestion: "Who manages this place?",
  },
  zh: {
    intro: "走进景点", feature: "景点特色", discover: "历史、建筑与现场体验",
    type: "景点类型", entrance: "入口与地址", source: "场馆开放与入场信息",
    managementQuestion: "这里由谁管理？",
  },
};

const kinds: Record<string, [string, string, string]> = {
  church: ["Iglesia", "Church", "教堂"], mosque: ["Mezquita", "Mosque", "清真寺"],
  square: ["Plaza pública", "Public square", "公共广场"], museum: ["Museo", "Museum", "博物馆"],
  monument: ["Monumento", "Monument", "纪念地"], government: ["Edificio institucional", "Government building", "公共机构建筑"],
  theatre: ["Teatro", "Theatre", "剧院"], park: ["Parque", "Park", "公园"],
  garden: ["Jardín", "Garden", "园林"], campus: ["Campus universitario", "University campus", "大学校园"],
  complex: ["Complejo urbano", "Urban complex", "城市综合体"], hotel: ["Hotel", "Hotel", "酒店"],
  village: ["Pueblo de montaña", "Mountain village", "山村"], mountain: ["Parque nacional", "National park", "国家公园"],
  landmark: ["Hito histórico", "Historic landmark", "历史地标"], heritage: ["Edificio patrimonial", "Heritage building", "历史建筑"],
  "pedestrian street": ["Paseo peatonal", "Pedestrian boulevard", "步行大道"],
  "shopping center": ["Centro comercial", "Shopping centre", "购物中心"],
  library: ["Biblioteca", "Library", "图书馆"], stadium: ["Estadio", "Stadium", "体育场"],
};

export function placeType(category: string, locale: keyof typeof sectionCopy) {
  return kinds[category]?.[{ es: 0, en: 1, zh: 2 }[locale]] ?? category;
}
