/**
 * Centralized SEO Configuration
 *
 * TODO: Update these values to match your team's specific information
 * - Update social media handles (Twitter, Instagram usernames)
 * - Verify site URL matches your production domain
 * - Add location-specific keywords for your region
 * - Update founding date if different
 */

export const seoConfig = {
    // Base Site Information
    siteUrl: "https://www.innobotsfll.com",
    siteName: "65637 Innobots",
    siteTitle: "Innobots FLL Team 65637 | Waukee, Iowa Robotics",

    // Default Descriptions
    siteDescription:
        "FLL Team 65637 Innobots - A best-in-state robotics team from Waukee, Iowa focused on bringing the cutting edge of robotics to student engineers.",

    // Keywords - TODO: Add season-specific game names as they become available
    keywords: [
        // Team Keywords
        "FLL Team 65637",
        "Innobots Robotics",
        "65637 Innobots",
        "Ben Boonstra",
        "bboonstra",

        // Competition Keywords
        "FIRST LEGO League",
        "FLL Robotics",
        "FLL Competition",
        "Robotics Competition",

        // Location Keywords
        "Waukee Robotics",
        "Iowa Robotics",
        "Waukee Northwest Robotics",
        "Iowa FLL Team",
        "Des Moines Robotics",

        // General Keywords
        "STEM Education",
        "High School Robotics",
        "Robotics Team",
        "Engineering Team",
        "Student Engineers",
        "Robotics Club",

        // Technical Keywords
        "Autonomous Programming",
        "TeleOp",
        "Robot Design",
        "CAD Design",
        "Engineering Notebook",

        "Metallum Ultorum",
        "Metallum Ultorem",
    ],

    // Team Information
    team: {
        number: "65637",
        name: "Innobots",
        fullName: "FLL Team 65637 Innobots",
        location: "Waukee, Iowa",
        state: "Iowa",
        country: "United States",
        email: "team@innobotsfll.com",
        foundingYear: "2023",
    },

    // Social Media - TODO: Verify and update all social media handles
    social: {
        twitter: "@innobots_fll65637",
        twitterId: "innobots_fll65637",
        instagram: "https://instagram.com/innobots_fll65637",
        github: "https://github.com/65637-innobots",
    },

    // Open Graph Images - TODO: Create these images if they don't exist
    images: {
        ogImage: {
            url: "/images/og-image.png",
            width: 1200,
            height: 630,
            alt: "65637 Innobots - Waukee Iowa FLL Robotics",
            type: "image/png",
        },
        logo: {
            url: "/images/logo.svg",
            width: 1200,
            height: 1200,
            alt: "Innobots Logo",
        },
        // TODO: Create square version for better social media display
        ogSquare: {
            url: "/images/og-image-square.png",
            width: 1200,
            height: 1200,
            alt: "Innobots FLL Team 65637",
        },
    },

    // Organization Details for Schema.org
    organization: {
        type: "EducationalOrganization" as const,
        legalName: "FLL Team 65637 Innobots",
        foundingDate: "2023",
        address: {
            streetAddress: "295 SE Ashworth Rd",
            addressLocality: "Waukee",
            addressRegion: "Iowa",
            postalCode: "50263",
            addressCountry: "United States",
        },
    },

    // Robots Configuration
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
} as const;

/**
 * Generate page-specific SEO metadata
 * TODO: Use this function in your page.tsx files to ensure consistent metadata
 */
export function generatePageMetadata({
    title,
    description,
    path = "",
    keywords = [],
    image,
}: {
    title: string;
    description: string;
    path?: string;
    keywords?: string[];
    image?: {
        url: string;
        width: number;
        height: number;
        alt: string;
    };
}) {
    const url = `${seoConfig.siteUrl}${path}`;
    const ogImage = image || seoConfig.images.ogImage;

    return {
        title,
        description,
        keywords: [...seoConfig.keywords, ...keywords],
        openGraph: {
            title,
            description,
            url,
            siteName: seoConfig.siteName,
            images: [ogImage],
            locale: "en_US",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            creator: seoConfig.social.twitter,
            images: [ogImage.url],
        },
        alternates: {
            canonical: url,
        },
    };
}
