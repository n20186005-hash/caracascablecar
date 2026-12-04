import type { Locale } from "@/i18n/translations";

const legacyTransit: Record<string, [string, string, string]> = {};

function transit(slugs: string, en: string, es: string, zh: string) {
  for (const slug of slugs.split(" ")) legacyTransit[slug] = [en, es, zh];
}

transit("caracas-cathedral plaza-bolivar-caracas municipal-palace-of-caracas",
  "Take Line 1 to Capitolio and walk to Plaza Bolívar. The cathedral is on the east side and the municipal palace is on the south.",
  "Toma la línea 1 hasta Capitolio y sigue a pie hasta la plaza Bolívar. La catedral queda al este y el Palacio Municipal al sur.",
  "搭地铁 1 号线至 Capitolio，步行到玻利瓦尔广场。主教座堂在东侧，市政宫在南侧。");
transit("birthplace-of-simon-bolivar",
  "From La Hoyada station on Line 1, walk toward Plaza El Venezolano and look for the house entrance on the San Jacinto side.",
  "Desde La Hoyada, línea 1, camina hacia la plaza El Venezolano y busca la entrada de la casa por San Jacinto.",
  "搭地铁 1 号线至 La Hoyada，走向 El Venezolano 广场，从 San Jacinto 一侧找故居入口。");
transit("national-pantheon-of-venezuela",
  "From Plaza Bolívar, head north toward Foro Libertador. For a shorter walk, set Foro Libertador as the taxi destination.",
  "Desde la plaza Bolívar camina hacia el norte hasta el Foro Libertador. Para acortar el paseo, pide al taxi que te deje en el foro.",
  "从玻利瓦尔广场向北走到解放者广场。想缩短步行距离，可直接打车到 Foro Libertador。");
transit("palacio-federal-legislativo iglesia-de-san-francisco-caracas",
  "Use Capitolio station on Line 1 and follow Avenida Universidad toward the San Francisco corner.",
  "Baja en Capitolio, línea 1, y sigue la avenida Universidad hacia la esquina de San Francisco.",
  "搭地铁 1 号线至 Capitolio，沿 Avenida Universidad 走向 San Francisco 街角。");
transit("teatro-municipal-de-caracas",
  "Use Capitolio as your central metro stop, then walk along Avenida Baralt to the Municipal corner.",
  "Baja en Capitolio y sigue por la avenida Baralt hasta la esquina Municipal.",
  "搭地铁到 Capitolio，沿 Avenida Baralt 步行至 Municipal 街角。");
transit("teatro-nacional-de-venezuela",
  "From Capitolio, follow the map to Esquina de Cipreses in Santa Teresa. Use the theatre name for a taxi drop-off.",
  "Desde Capitolio sigue el mapa hasta la esquina de Cipreses, en Santa Teresa. Si vas en taxi, da el nombre del teatro.",
  "从 Capitolio 站按地图走到 Santa Teresa 的 Cipreses 街角。打车可直接报剧院名称。");
transit("teresa-carreno-cultural-complex museum-of-fine-arts-caracas science-museum-of-caracas los-caobos-park",
  "Get off at Bellas Artes on Line 1 and walk toward Plaza de los Museos. For the theatre, continue toward Paseo Colón.",
  "Baja en Bellas Artes, línea 1, y camina hacia la plaza de los Museos. Para el teatro, sigue hacia el paseo Colón.",
  "搭地铁 1 号线到 Bellas Artes，步行至博物馆广场。去剧院可继续朝 Paseo Colón 走。");
transit("national-art-gallery-caracas",
  "Start at Bellas Artes on Line 1 and follow Avenida México toward La Candelaria to reach the gallery entrance.",
  "Desde Bellas Artes, línea 1, sigue la avenida México hacia La Candelaria hasta la entrada de la galería.",
  "搭地铁 1 号线到 Bellas Artes，沿 Avenida México 朝 La Candelaria 方向走到美术馆入口。");
transit("contemporary-art-museum-of-caracas parque-central-complex",
  "Take Line 4 to Parque Central. At the complex, follow signs to the museum on the cultural side if that is your next stop.",
  "Toma la línea 4 hasta Parque Central. Dentro del complejo, sigue las señales hacia el museo si es tu siguiente parada.",
  "搭地铁 4 号线到 Parque Central。若下一站是当代艺术馆，进入建筑群后沿场馆指示走。");
transit("caracas-botanical-garden plaza-venezuela",
  "Take Line 1 to Plaza Venezuela. Use the garden’s own entrance pin if continuing to the botanical garden.",
  "Toma la línea 1 hasta Plaza Venezuela. Si sigues al jardín botánico, abre el punto de acceso propio del jardín.",
  "搭地铁 1 号线到 Plaza Venezuela。接着去植物园时，导航请选植物园入口。");
transit("university-city-of-caracas aula-magna-central-university-of-venezuela",
  "Take Line 3 to Ciudad Universitaria and head for Plaza Cubierta on the UCV campus.",
  "Toma la línea 3 hasta Ciudad Universitaria y dirígete a la Plaza Cubierta de la UCV.",
  "搭地铁 3 号线到 Ciudad Universitaria，进委内瑞拉中央大学后朝有顶广场 Plaza Cubierta 走。");
transit("parque-del-este",
  "Take Line 1 to Miranda and follow Avenida Francisco de Miranda to the park entrance.",
  "Toma la línea 1 hasta Miranda y sigue la avenida Francisco de Miranda hasta la entrada del parque.",
  "搭地铁 1 号线到 Miranda，沿 Avenida Francisco de Miranda 走到公园入口。");
transit("altamira-square",
  "Take Line 1 to Altamira and look for the obelisk in Plaza Francia when you reach street level.",
  "Toma la línea 1 hasta Altamira y busca el obelisco de la plaza Francia al salir a la calle.",
  "搭地铁 1 号线到 Altamira，出站后认准法国广场的方尖碑。");
transit("ibrahim-al-ibrahim-mosque",
  "Use Colegio de Ingenieros on Line 1 as your transfer point and set the mosque in Quebrada Honda as the destination.",
  "Usa Colegio de Ingenieros, en la línea 1, como punto de enlace y marca la mezquita de Quebrada Honda como destino.",
  "可从 1 号线 Colegio de Ingenieros 站接驳，导航选择 Quebrada Honda 的清真寺。");
transit("paseo-los-proceres",
  "Arrange a drop-off at the public promenade entrance by Los Próceres. Share the map pin so the driver uses the public approach.",
  "Pide que te dejen en el acceso público al paseo Los Próceres. Comparte el punto del mapa para llegar por la entrada del paseo.",
  "打车请把本页地图发给司机，选择洛斯普罗塞雷斯纪念大道的公众入口下车。");
transit("quinta-de-anauco",
  "Set Museo de Arte Colonial, Quinta de Anauco, as the taxi destination in San Bernardino.",
  "Marca Museo de Arte Colonial, Quinta de Anauco, como destino del taxi en San Bernardino.",
  "打车到 San Bernardino 时，目的地选 Quinta de Anauco 殖民艺术博物馆。");
transit("paseo-el-calvario",
  "Start at El Silencio on Line 2, walk toward the El Calvario staircase and use it as your return landmark.",
  "Sal por El Silencio, línea 2, y camina a la escalinata de El Calvario. Úsala también como referencia para volver.",
  "搭地铁 2 号线到 El Silencio，走到 El Calvario 公园的阶梯入口。返程也可沿阶梯回到市区。");
transit("caracas-athenaeum",
  "Set the Ateneo on Avenida La Salle, La Colina, as the taxi destination and use the venue address on your event listing.",
  "Marca el Ateneo de la avenida La Salle, en La Colina, como destino y revisa la dirección que figura en tu entrada.",
  "打车选 La Colina 的 Avenida La Salle 上的 Ateneo，并与活动门票上的场馆地址核对。");
transit("humboldt-hotel",
  "Start at Maripérez and ride to the upper cable-car station. Take the signed approach to the hotel and check in at the entrance.",
  "Sube en teleférico desde Maripérez y sigue el acceso señalizado al hotel desde la estación superior.",
  "从 Maripérez 搭缆车到山顶站，出站后沿酒店指示走到入口。");
transit("galipan",
  "From the upper cable-car station, arrange the onward road transfer to San José de Galipán and agree a return pickup before boarding.",
  "En la estación superior del teleférico, organiza el traslado por carretera a San José de Galipán y acuerda el punto de regreso antes de subir.",
  "到缆车山顶站后，再安排前往 San José de Galipán 的公路接驳。上车前约好返程集合点。");
transit("el-avila-national-park",
  "For the Sabas Nieves trail, transfer from the Altamira area to the trail gate at the northern end of the neighbourhood.",
  "Para el sendero Sabas Nieves, enlaza desde Altamira hasta la entrada al norte de la urbanización.",
  "走 Sabas Nieves 步道可从 Altamira 一带接驳，在街区北侧的登山入口下车。");
transit("parque-del-oeste",
  "Take Line 1 to Gato Negro and follow Avenida Sucre to Parque Alí Primera.",
  "Toma la línea 1 hasta Gato Negro y sigue la avenida Sucre hasta el Parque Alí Primera.",
  "搭地铁 1 号线到 Gato Negro，沿 Avenida Sucre 走到 Parque Alí Primera。");

export function existingDirections(slug: string, locale: Locale) {
  return legacyTransit[slug]?.[{ en: 0, es: 1, zh: 2 }[locale]];
}

export const ratings: Partial<Record<string, { score: number; count: number; source: string; summary?: Record<Locale, string> }>> = {
  "los-caobos-park": {
    score: 4.3,
    count: 6738,
    source: "https://www.google.co.ve/travel/hotels/entity/ChgI-Jf2r4rMsJLEARoLL20vMDExcThrN24QBA",
  },
  "caracas-cathedral": {
    score: 4.7, count: 202, source: "https://wanderlog.com/place/details/3592",
  },
  "birthplace-of-simon-bolivar": {
    score: 4.6, count: 1784, source: "https://wanderlog.com/es/place/details/10043967/casa-natal-del-libertador",
  },
  "palacio-federal-legislativo": {
    score: 4.4, count: 508, source: "https://wanderlog.com/es/place/details/141661/palacio-federal-legislativo-corina-machado",
  },
  "contemporary-art-museum-of-caracas": {
    score: 4.2, count: 742, source: "https://wanderlog.com/es/place/details/3588/museo-de-arte-contempor%C3%A1neo-armando-rever%C3%B3n",
    summary: {
      en: "One visitor highlights how the exhibitions are arranged and the helpful gallery staff. Check the museum’s current programme before choosing which galleries to visit.",
      es: "Una visitante destaca la disposición de las exposiciones y la atención del personal de sala. Revisa el programa del museo para elegir qué salas recorrer.",
      zh: "有游客特别提到展品布置和展厅工作人员的服务。可先看馆方当期展览，再决定重点逛哪些展厅。",
    },
  },
  "quinta-de-anauco": {
    score: 4.5, count: 315, source: "https://wanderlog.com/es/place/details/4400227",
    summary: {
      en: "Visitors describe a quiet house where the preserved rooms help them picture daily life in colonial Caracas.",
      es: "Las reseñas describen una casa tranquila cuyos espacios conservados ayudan a imaginar la vida cotidiana en la Caracas colonial.",
      zh: "游客提到宅院安静，保留下来的房间陈设让人更容易想象殖民时期加拉加斯的日常生活。",
    },
  },
  "humboldt-hotel": {
    score: 4.5, count: 928, source: "https://wanderlog.com/es/place/details/5065113",
    summary: {
      en: "Guest reviews highlight the views from inside the hotel. If you are coming only for a meal, check the restaurant reservation and return transport separately.",
      es: "Entre las opiniones de huéspedes destacan las vistas desde el interior. Si solo vienes a comer, confirma por separado la reserva y el transporte de regreso.",
      zh: "住客评论常提到酒店室内看出去的景色。专程来用餐的话，记得分别安排餐厅预订和返程交通。",
    },
  },
};

export const visitorLabels = {
  en: { operator: "Management", visit: "Plan your visit", access: "Can I enter when I arrive?", tickets: "Do tickets or entry conditions apply?", transit: "How do I reach the entrance?", ratingSource: "Google reviews · consulted 4 Dec 2026", via: "Google reviews via Wanderlog · consulted 4 Dec 2026" },
  es: { operator: "Entidad responsable", visit: "Planifica la visita", access: "¿Puedo entrar al llegar?", tickets: "¿Hay entradas o condiciones de acceso?", transit: "¿Cómo llego a la entrada?", ratingSource: "Reseñas de Google · consultadas el 4 dic. 2026", via: "Reseñas de Google en Wanderlog · consultadas el 4 dic. 2026" },
  zh: { operator: "管理主体", visit: "游览建议", access: "到现场就能进去吗？", tickets: "需要门票或满足哪些入场条件？", transit: "怎样到达入口？", ratingSource: "Google 评价 · 2026 年 12 月 4 日查询", via: "Wanderlog 展示的 Google 评价 · 2026 年 12 月 4 日查询" },
};
