/**
 * FAQ Structured Data Component
 *
 * TODO: Update the FAQ questions and answers to match your team's most common questions
 * This helps search engines display rich snippets in search results
 */

import { generateFAQSchema } from "@/lib/metadata-utils";

const faqs = [
    {
        question: "What is FLL Team 65637 Innobots?",
        answer: "FLL Team 65637 Innobots is a FIRST LEGO League robotics team based in Waukee, Iowa. We are dedicated to bringing the cutting edge of robotics to student engineers and competing in FLL competitions.",
    },
    {
        question: "Where is FLL Team 65637 Innobots located?",
        answer: "We are based in Waukee, Iowa. We compete in Iowa FLL league and tournament events.",
    },
    {
        question: "What is FIRST LEGO League (FLL)?",
        answer: "FIRST LEGO League is a robotics program for students that combines engineering, coding, and teamwork. Teams design, build, and program LEGO-based robots to complete themed challenges on a game field.",
    },
    {
        question: "How can I join FLL Team 65637 Innobots?",
        answer: "If you're interested in joining our team, please contact us at team@innobotsfll.com. We welcome students passionate about robotics, engineering, programming, and STEM.",
    },
    {
        question: "Does FLL Team 65637 accept sponsors?",
        answer: "Yes! We welcome sponsors who want to support STEM education and robotics. Sponsorships help us with robot parts, competition fees, and team resources. Contact us at team@innobotsfll.com to learn about sponsorship opportunities.",
    },
    {
        question: "What skills do you need for FLL robotics?",
        answer: "FLL teams need a diverse set of skills including mechanical design and building, programming, problem-solving, teamwork, and outreach. At Innobots, prior experience is not required - we teach team members the skills they need!",
    },
    {
        question: "When does the FLL season run?",
        answer: "The FLL season typically runs from late summer through winter, with events and tournaments spread throughout the school year.",
    },
];

export default function FAQSchema() {
    const schema = generateFAQSchema(faqs);

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            suppressHydrationWarning
        />
    );
}
