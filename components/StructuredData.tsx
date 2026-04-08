import { teamInfo } from "@/data/team-info";

export default function StructuredData() {
    const siteUrl = "https://www.innobotsfll.com";

    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Innobots FLL Team 65637",
        alternateName: "Innobots",
        url: siteUrl,
        logo: `${siteUrl}/images/logo.svg`,
        description: teamInfo.description,
        email: teamInfo.email,
        address: {
            "@type": "PostalAddress",
            addressLocality: "Waukee",
            addressRegion: "IA",
            addressCountry: "US",
        },
        sameAs: teamInfo.socialLinks.map((link) => link.url),
        foundingDate: "2024",
        numberOfEmployees: {
            "@type": "QuantitativeValue",
            value: teamInfo.socialLinks.length,
        },
    };

    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Innobots FLL Team 65637",
        url: siteUrl,
        description: teamInfo.description,
        publisher: {
            "@type": "Organization",
            name: "Innobots FLL Team 65637",
        },
        potentialAction: {
            "@type": "SearchAction",
            target: {
                "@type": "EntryPoint",
                urlTemplate: `${siteUrl}/results?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
        },
    };

    const educationalOrganizationSchema = {
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        name: "Innobots FLL Team 65637",
        description: teamInfo.description,
        url: siteUrl,
        address: {
            "@type": "PostalAddress",
            addressLocality: "Waukee",
            addressRegion: "IA",
            addressCountry: "US",
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(organizationSchema),
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(websiteSchema),
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(educationalOrganizationSchema),
                }}
            />
        </>
    );
}
