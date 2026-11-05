import ReferenceHome from "@/components/reference/home";
import { person, siteUrl, siteTitle, siteDescription, serializeJsonLd } from "@/lib/site";

export default function Home() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteTitle,
        alternateName: "just_grassy",
        description: siteDescription,
        publisher: { "@id": person["@id"] },
        inLanguage: "en",
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: siteTitle,
        description: siteDescription,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": person["@id"] },
      },
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} /><ReferenceHome /></>;
}
