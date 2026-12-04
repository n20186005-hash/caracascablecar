import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Nav, Footer } from "@/components/SiteChrome";
import { LangProvider } from "@/components/LangProvider";
import { alternatives, domain, labels, locales, places } from "@/nearby/catalog";
import { existingDirections, ratings, visitorLabels } from "@/nearby/visitor";
import { editorialFor } from "@/nearby/editorial";
import { guideCopy } from "@/nearby/guide-copy";
import type { Locale } from "@/i18n/translations";

type Params = Promise<{ locale: Locale; slug: string }>;
export const dynamicParams = false;
export function generateStaticParams() { return places.map(({slug}) => ({slug})); }
function resolve(locale: Locale, slug: string) {
  const index = places.findIndex(p => p.slug === slug);
  if (!locales.includes(locale) || index < 0) notFound();
  return { p:places[index], index };
}
export async function generateMetadata({params}: {params:Params}): Promise<Metadata> {
  const {locale,slug}=await params;
  const {p}=resolve(locale,slug); const t=p.locales[locale]; const path="/nearby/"+slug;
  return {title:t.name,description:t.intro,alternates:{canonical:domain+"/"+locale+path,...alternatives(path)},openGraph:{title:t.name,description:t.intro,url:domain+"/"+locale+path,images:[domain+p.image]}};
}
const pairs=[1,0,3,2,6,1,4,8,7,10,11,10,13,12,10,16,17,16,15,20,19,13,18,16,26,5,24,29,27,27,25];
export default async function Place({params}: {params:Params}) {
  const {locale,slug}=await params;const {p,index}=resolve(locale,slug);
  const copy=p.locales[locale], tr=labels[locale], ui=visitorLabels[locale], guide=guideCopy[locale];
  const editorial=editorialFor(slug,locale);
  const managementLabel=p.publicAuthority ? guide.remit : guide.management;
  const [managementLead, managementEnd]=p.publicAuthority ? guide.authoritySentence : guide.managerSentence;
  const navigationLabel=editorial ? guide.navigate(copy.name) : tr.map;
  const related=places.find(place => place.slug === p.related) ?? places[pairs[index] ?? (index === 31 ? 14 : index - 1)];
  const relatedText=related.locales[locale];
  const directions=copy.directions ?? existingDirections(slug, locale);
  const extraFaqs=[...(copy.faq ? [copy.faq].flat() : []), ...(editorial?.faq ?? [])];
  const rating=ratings[slug];
  const numberLocale={ en:"en-US", es:"es-VE", zh:"zh-CN" }[locale];
  const format=new Intl.NumberFormat(numberLocale);
  const ratingText=rating && `${format.format(rating.score)}/5 (${format.format(rating.count)})`;
  const placeSchema=JSON.stringify({
    "@context":"https://schema.org",
    "@type":"TouristAttraction",
    name:copy.name,
    description:copy.intro,
    url:`${domain}/${locale}/nearby/${slug}`,
    image:new URL(p.image,domain).href,
    address:p.address,
    hasMap:p.map,
  }).replaceAll("<","\\u003c");
  const relatedURL=`/${locale}/nearby/${related.slug}`;
  return <LangProvider initialLocale={locale}><Nav languagePath={`/nearby/${slug}`}/><main className="place-guide">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:placeSchema}}/>
    <header className="hero"><div className="hero-bg" style={{backgroundImage:`url("${p.image}")`}}/><div className="hero-texture"/><div className="hero-content">
      <a className="hero-tagline" href={`/${locale}#nearby`}>{tr.near}</a><h1 className="hero-title">{copy.name}</h1>
      <p className="hero-subtitle">{copy.intro}</p><a className="hero-cta" href={p.map}>{navigationLabel}</a>
      <p className="guide-hero-links"><a href="#hours">{tr.hours}</a> · <a href={p.map}>{ratingText ?? tr.rating}</a></p>
    </div></header>
    {editorial ? (
      <section className="section guide-about" aria-labelledby="about-attraction">
        <h2 id="about-attraction" className="section-title">{guide.about(copy.name)}</h2>
        {p.operator && <p className="guide-management">{managementLead}<strong>{p.operatorUrl ? <a href={p.operatorUrl}>{p.operator}</a> : p.operator}</strong>{managementEnd}</p>}
        <p>{editorial.about}</p>
        <h3>{tr.gallery}</h3>
        <p>{copy.look}</p>
        <p>{editorial.observation}</p>
      </section>
    ) : (
      <section className="section"><h2 className="section-title">{tr.gallery}</h2><p>{copy.look}</p>{p.operator && p.operator !== copy.name && <p><strong>{ui.operator}</strong> · {p.operator}</p>}</section>
    )}
    <section className="section"><h2 className="section-title">{tr.practical}</h2><table><tbody>
      {[[tr.about,copy.name],[tr.address,p.address],[editorial ? managementLabel : ui.operator,p.operator],[tr.route,copy.stops.join(" → ")]].filter(([, value]) => value).map(([key,value])=><tr key={key}><th scope="row">{key}</th><td>{value}</td></tr>)}
    </tbody></table><h3 id="hours">{tr.hours}</h3><p>{copy.hours}</p><h3>{tr.fees}</h3><p>{copy.fees}</p></section>
    {(directions || editorial) && <section className="section">
      <h2 className="section-title">{ui.visit}</h2>
      {copy.advice && <p>{copy.advice}</p>}
      {editorial ? <p>{editorial.advice}</p> : !copy.advice && <p>{directions}</p>}
    </section>}
    <section className="section"><h2 className="section-title">{tr.walk}</h2><ol>{copy.stops.map((stop,i)=><li key={stop}><strong>{[tr.first,tr.main,tr.return][i]}</strong> · {stop}{editorial?.route[i] && <p>{editorial.route[i]}</p>}</li>)}</ol><p>{copy.walk}</p></section>
    <section className="section"><h2 className="section-title">{tr.photo}</h2><figure><img loading="lazy" src={p.image} alt={copy.name}/><figcaption>{copy.name} · <a href={p.photoSource}>{tr.credit}</a></figcaption></figure><p>{copy.photo}</p>
      <h3>{tr.stay}</h3><p>{index>=27 && index<=29?tr.hill:tr.city}</p></section>
    <section className="section"><h2 className="section-title">{tr.reviews}</h2>{rating && <p><strong>{ratingText}</strong> · <a href={rating.source}>{rating.source.includes("wanderlog.com") ? ui.via : ui.ratingSource}</a></p>}<p>{rating?.summary?.[locale] ?? tr.re} <a href={p.map}>{tr.rating}</a></p></section>
    <section className="section"><h2 className="section-title">{tr.faqs}</h2>
      <details open><summary>{tr.q1}</summary><p>{copy.stops[0]} → {copy.stops[1]}. {p.address} · <a href={p.map}>{navigationLabel}</a></p></details>
      <details open><summary>{tr.q2}</summary><p>{copy.highlight}</p></details>
      <details open><summary>{tr.q3}</summary><p><a href={relatedURL}>{relatedText.name}</a> · {relatedText.stops[0]}. {tr.next}</p></details>
      <details><summary>{ui.access}</summary><p>{copy.hours}</p></details>
      <details><summary>{ui.tickets}</summary><p>{copy.fees}</p></details>
      {directions && <details><summary>{ui.transit}</summary><p>{directions} <a href={p.map}>{navigationLabel}</a></p></details>}
      {extraFaqs.map(({question, answer}) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    </section><section className="section"><h2 className="section-title">{tr.directions}</h2><p>{p.address}</p>{editorial && <h3>{guide.arrival}</h3>}{directions && <p>{directions}</p>}<a href={p.map}>{navigationLabel}</a> · <a href={p.source}>{tr.source}</a><h3>{tr.other}</h3><a href={relatedURL}>{relatedText.name}</a></section>
  </main><Footer/></LangProvider>;
}
