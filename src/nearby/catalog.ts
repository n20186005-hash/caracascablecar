import data from "./places.json";
import type { Locale } from "@/i18n/translations";

type PlaceText = {
  name: string;
  intro: string;
  walk: string;
  stops: string[];
  hours: string;
  fees: string;
  look: string;
  photo: string;
  highlight: string;
  directions?: string;
  advice?: string;
  faq?: { question: string; answer: string } | { question: string; answer: string }[];
};

type Place = {
  slug: string;
  address: string;
  operator: string;
  category: string;
  image: string;
  source: string;
  photoSource: string;
  map: string;
  locales: Record<Locale, PlaceText>;
  related?: string;
  zone?: string;
  operatorUrl?: string;
  publicAuthority?: boolean;
};

export const places: Place[] = data;
export const locales: Locale[] = ["es","en","zh"];
export const domain = "https://www.caracascablecar.com";
export function alternatives(path: string) {
  return {languages: Object.fromEntries([...locales.map(l => [l, domain + "/" + l + path]), ["x-default", domain + "/en" + path]])};
}
export const labels = {
  en: {near:"Explore Caracas",walk:"Walking route",gallery:"What to look for",practical:"Visitor information",about:"About this place",contact:"Visitor enquiries",hours:"Opening times",fees:"Tickets and entry",address:"Arrival point",route:"Route",before:"Before you go",photo:"Photography",stay:"Where to stay",reviews:"Visitor reviews",rating:"Read current ratings",map:"Open location map",directions:"Getting there",faqs:"Questions about visiting",source:"Place information",credit:"Photograph",other:"Pair this visit with",q1:"Where should I start?",q2:"What makes this a worthwhile stop?",q3:"Where can I continue afterwards?",city:"Use accommodation near a station serving your first visit. For an early cable-car departure, compare the transfer to Maripérez with the trip to this stop before booking.",hill:"Compare lodging in Caracas with a confirmed mountain booking. Arrange the last transfer or cable-car descent before making an evening plan.",re:"Read the latest dated comments on this place’s map listing. When comparing experiences, check whether the writer visited the interior or only the public approach.",next:"Separate the two visits if the second venue requires a timed ticket.",detail:"Caracas travel guide",first:"Find the entrance",main:"On site",return:"Last stop"},
  es: {near:"Explorar Caracas",walk:"Ruta a pie",gallery:"Qué observar",practical:"Datos básicos",about:"Acerca del lugar",contact:"Consulta de acceso",hours:"Horario",fees:"Entradas y precios",address:"Punto de llegada",route:"Recorrido",before:"Antes de ir",photo:"Fotografía",stay:"Dónde alojarse",reviews:"Opiniones de visitantes",rating:"Consultar valoraciones actuales",map:"Abrir ubicación en el mapa",directions:"Cómo llegar",faqs:"Preguntas sobre la visita",source:"Información del lugar",credit:"Fotografía",other:"Combina la visita con",q1:"¿Dónde empiezo?",q2:"¿Qué merece una parada?",q3:"¿Cómo continúo después?",city:"Elige alojamiento cerca de una estación útil para tu primera visita. Si subes temprano en teleférico, compara el traslado a Maripérez con el trayecto a esta parada antes de reservar.",hill:"Compara alojamiento en Caracas con una reserva confirmada en la montaña. Acuerda la última bajada o el traslado antes de planear una noche en la cumbre.",re:"Lee comentarios recientes y fechados en la ficha de este lugar. Distingue la experiencia de quienes entraron al recinto de la de quienes solo recorrieron el exterior.",next:"Separa los horarios si el segundo recinto requiere una entrada con hora.",detail:"Guía de Caracas",first:"Llegada",main:"En el lugar",return:"Última parada"},
  zh: {near:"探索加拉加斯",walk:"编号步行游线",gallery:"现场看点",practical:"基本信息",about:"关于景点",contact:"参观咨询",hours:"开放时间",fees:"门票与入场",address:"抵达位置",route:"步行顺序",before:"游览须知",photo:"拍照机位",stay:"住宿建议",reviews:"游客评价",rating:"查看目前评分",map:"打开地点地图",directions:"交通指南",faqs:"常见问题",source:"景点资料",credit:"实景图片",other:"可搭配游览",q1:"从哪里开始走？",q2:"这里值得专门看什么？",q3:"下一站可去哪里？",city:"可按当天首站选择靠近合适地铁站的住宿。如准备一早乘缆车，预订前比较住处前往马里佩雷斯站与本景点的接驳时间。",hill:"可比较加拉加斯市区住宿与山上已确认的客房。安排夜间活动前，先落实末班下山缆车或返程接送。",re:"在本景点的地图条目中查看近期带日期的评论。比较体验时，留意评论者是进入场馆参观，还是仅走过公共外围。",next:"如果第二处场馆实行分时入场，请分开安排两个地点的参观时间。",detail:"加拉加斯旅行指南",first:"抵达",main:"现场",return:"最后一站"}
};
