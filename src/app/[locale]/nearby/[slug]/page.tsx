import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Nav, Footer } from "@/components/SiteChrome";
import { LangProvider } from "@/components/LangProvider";
import { alternatives, domain, labels, locales, places } from "@/nearby/catalog";
import { existingDirections, ratings, visitorLabels } from "@/nearby/visitor";
import { editorialFor } from "@/nearby/editorial";
import { guideCopy, placeType, sectionCopy } from "@/nearby/guide-copy";
import { practicalFor } from "@/nearby/practical";
import { localOperator, visitContacts } from "@/nearby/operators";
import type { Locale } from "@/i18n/translations";

type Params = Promise<{ locale: Locale; slug: string }>;
export const dynamicParams = false;

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

function resolve(locale: Locale, slug: string) {
  const index = places.findIndex(p => p.slug === slug);
  if (!locales.includes(locale) || index < 0) notFound();
  return { p: places[index], index };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const { p } = resolve(locale, slug);
  const copy = p.locales[locale];
  const path = `/nearby/${slug}`;
  const url = `${domain}/${locale}${path}`;
  return {
    title: copy.name,
    description: copy.intro,
    alternates: { canonical: url, ...alternatives(path) },
    openGraph: { title: copy.name, description: copy.intro, url, images: [domain + p.image] },
  };
}

const pairs = [1, 0, 3, 2, 6, 1, 4, 8, 7, 10, 11, 10, 13, 12, 10, 16, 17, 16, 15, 20, 19, 13, 18, 16, 26, 5, 24, 29, 27, 27, 25];

const accessSources: Record<string, string> = {
  "caracas-cathedral": "https://arquidiocesiscaracas.com/parroquia-el-sagrario/",
  "iglesia-de-san-francisco-caracas": "https://arquidiocesiscaracas.com/parroquia-el-sagrario/",
  "birthplace-of-simon-bolivar": "https://cneh.gob.ve/museo-casa-natal-del-libertador/",
  "museum-of-fine-arts-caracas": "https://eldiario.com/2026/10/31/eventos-caracas-noviembre/",
  "science-museum-of-caracas": "https://www.noticias24hrs.com.ve/el-museo-de-ciencias-reabre-sus-puertas-este-viernes-23-de-octubre-con-nuevo-horario-de-visitas/",
  "national-art-gallery-caracas": "https://publiservicios.2001online.com/comunidad/cinco-museos-con-entrada-gratuita-para-visitar-en-caracas-conozca-las-ubicaciones-y-horarios-20261121500",
  "contemporary-art-museum-of-caracas": "https://eldiario.com/2026/10/31/eventos-caracas-noviembre/",
  "caracas-botanical-garden": "https://www.jardinbotanicocaracas.org.ve/vis%C3%ADtanos",
  "parque-del-este": "https://eldiario.com/2026/10/31/eventos-caracas-noviembre/",
  "hacienda-la-trinidad": "https://haciendalatrinidad.org/visitas/",
  "museo-de-los-ninos": "https://maravillosarealidad.com/contacto/",
  "parque-los-chorros": "https://inparques.gob.ve/Parques%20de%20Recreacion/los-chorros.html",
};

export default async function Place({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const { p, index } = resolve(locale, slug);
  const copy = p.locales[locale];
  const tr = labels[locale];
  const ui = visitorLabels[locale];
  const guide = guideCopy[locale];
  const section = sectionCopy[locale];
  const editorial = editorialFor(slug, locale);
  const practical = practicalFor(slug, locale);
  const operator = localOperator(p.operator, locale);
  const contact = visitContacts[slug as keyof typeof visitContacts]?.[locale];
  const managementLabel = p.publicAuthority ? guide.remit : guide.management;
  const [managementLead, managementEnd] = p.publicAuthority ? guide.authoritySentence : guide.managerSentence;
  const navigationLabel = guide.navigate(copy.name);
  const related = places.find(place => place.slug === p.related) ?? places[pairs[index] ?? (index === 31 ? 14 : index - 1)];
  const relatedText = related.locales[locale];
  const relatedURL = `/${locale}/nearby/${related.slug}`;
  const directions = copy.directions ?? existingDirections(slug, locale);
  const hours = practical?.hours ?? copy.hours;
  const fees = practical?.fees ?? copy.fees;
  const about = editorial?.about;
  const extraFaqs = [...(copy.faq ? [copy.faq].flat() : []), ...(editorial?.faq ?? []), ...(practical?.faq ?? [])];
  const rating = ratings[slug];
  const format = new Intl.NumberFormat({ en: "en-US", es: "es-VE", zh: "zh-CN" }[locale]);
  const ratingText = rating && `${format.format(rating.score)}/5 (${format.format(rating.count)})`;
  const placeSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: copy.name,
    description: copy.intro,
    url: `${domain}/${locale}/nearby/${slug}`,
    image: new URL(p.image, domain).href,
    address: p.address,
    hasMap: p.map,
  }).replaceAll("<", "\\u003c");
  const facts = [
    [tr.about, copy.name],
    [section.type, placeType(p.category, locale)],
    [section.entrance, p.address],
    [contact ? tr.contact : managementLabel, contact ?? operator],
    [tr.hours, hours],
    [tr.fees, fees],
    [tr.route, copy.stops.join(" → ")],
  ];

  return <LangProvider initialLocale={locale}>
    <Nav languagePath={`/nearby/${slug}`}/>
    <main className="place-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: placeSchema }}/>
      <header className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url("${p.image}")` }}/>
        <div className="hero-texture"/>
        <div className="hero-content">
          <a className="hero-tagline" href={`/${locale}#nearby`}>{tr.near}</a>
          <h1 className="hero-title">{copy.name}</h1>
          <p className="hero-subtitle">{copy.highlight}</p>
          <a className="hero-cta" href={p.map}>{navigationLabel}</a>
          <p className="guide-hero-links"><a href="#hours">{tr.hours}</a> · <a href={p.map}>{ratingText ?? tr.rating}</a></p>
          <p className="guide-hero-hours">{hours}</p>
        </div>
      </header>

      <section className="section guide-about" aria-labelledby="about-attraction">
        <h2 id="about-attraction" className="section-title">{section.intro}</h2>
        <p>{copy.intro}</p>
        <h3>{ui.visit}</h3>
        {copy.advice && <p>{copy.advice}</p>}
        <p>{editorial?.advice ?? practical?.advice ?? directions}</p>
        <h3>{section.feature}</h3>
        <p>{copy.look}</p>
        <h3>{guide.about(copy.name)}</h3>
        <p className="guide-management">{contact ?? <>{managementLead}<strong>{p.operatorUrl ? <a href={p.operatorUrl}>{operator}</a> : operator}</strong>{managementEnd}</>}</p>
        {about && <p>{about}</p>}
      </section>

      <section className="section" id="basic-information">
        <h2 className="section-title">{tr.practical}</h2>
        <table><tbody>{facts.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table>
        <h3 id="hours">{tr.hours}</h3>
        <p>{hours}</p>
        {hours !== copy.hours && <p>{copy.hours}</p>}
        {accessSources[slug] && <p><a href={accessSources[slug]}>{section.source}</a></p>}
        <h3 id="tickets">{tr.fees}</h3>
        <p>{fees}</p>
        {fees !== copy.fees && <p>{copy.fees}</p>}
        <h3 id="transport">{guide.arrival}</h3>
        <p>{directions}</p>
        <a href={p.map}>{navigationLabel}</a>
      </section>

      <section className="section">
        <h2 className="section-title">{section.discover}</h2>
        <p>{editorial?.observation ?? practical?.about ?? copy.highlight}</p>
        <h3>{tr.walk}</h3>
        <ol>{copy.stops.map((stop, i) => <li key={stop}>
          <strong>{[tr.first, tr.main, tr.return][i]}</strong> · {stop}
          {editorial?.route[i] && <p>{editorial.route[i]}</p>}
        </li>)}</ol>
        <p>{copy.walk}</p>
        <h3>{tr.before}</h3>
        <p>{practical?.before ?? copy.advice ?? copy.hours}</p>
      </section>

      <section className="section">
        <h2 className="section-title">{tr.photo}</h2>
        <figure>
          <img loading="lazy" src={p.image} alt={copy.name}/>
          <figcaption>{copy.name} · <a href={p.photoSource}>{tr.credit}</a></figcaption>
        </figure>
        <p>{copy.photo}</p>
        <h3>{tr.stay}</h3>
        <p>{practical?.stay ?? (index >= 27 && index <= 29 ? tr.hill : tr.city)}</p>
      </section>

      <section className="section">
        <h2 className="section-title">{tr.reviews}</h2>
        {rating && <p><strong>{ratingText}</strong> · <a href={rating.source}>{rating.source.includes("wanderlog.com") ? ui.via : ui.ratingSource}</a></p>}
        <p>{rating?.summary?.[locale] ?? tr.re} <a href={p.map}>{tr.rating}</a></p>
      </section>

      <section className="section">
        <h2 className="section-title">{tr.faqs}</h2>
        <details open><summary>{tr.q1}</summary><p>{copy.stops[0]} → {copy.stops[1]}. {p.address} · <a href={p.map}>{navigationLabel}</a></p></details>
        <details open><summary>{tr.q2}</summary><p>{copy.highlight}</p></details>
        <details open><summary>{tr.q3}</summary><p><a href={relatedURL}>{relatedText.name}</a> · {relatedText.stops[0]}. {tr.next}</p></details>
        <details><summary>{ui.access}</summary><p>{hours}</p></details>
        <details><summary>{ui.tickets}</summary><p>{fees}</p></details>
        <details><summary>{ui.transit}</summary><p>{directions} <a href={p.map}>{navigationLabel}</a></p></details>
        <details><summary>{contact ? tr.contact : section.managementQuestion}</summary><p>{contact ?? `${managementLead}${operator}${managementEnd}`}</p></details>
        {extraFaqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>

      <section className="section">
        <h2 className="section-title">{tr.directions}</h2>
        <p>{p.address}</p>
        <a href={p.map}>{navigationLabel}</a> · <a href={p.source}>{tr.source}</a>
        <h3>{tr.other}</h3>
        <a href={relatedURL}>{relatedText.name}</a>
      </section>
    </main>
    <Footer/>
  </LangProvider>;
}
