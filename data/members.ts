/**
 * Team Members Data
 *
 * HOW TO ADD/EDIT MEMBERS:
 * 1. Add member photos to /public/images/members/ folder
 * 2. Add a new member object to the array below
 * 3. Set executive: true for captains and leadership
 * 4. Set isAlumni: true for past members
 *
 * EXAMPLE:
 * {
 *   id: "unique-id",
 *   name: "John Doe",
 *   image: "/images/members/john.png",
 *   bio: "Brief description...",
 *   years: [2024, 2025],
 *   executive: true,
 * }
 */

import { Member } from "@/lib/types";

export const members: Member[] = [
    // ELITE MEMBERS (Leadership)
    {
        id: "shraddha-pattapu",
        name: "Shraddha Pattapu",
        image: "/images/members/Shraddha.jpeg",
        bio: "Shraddha is a student at Timberline Middle School and an active member of the Innobots team. She is excited to be part of the team and brings dedication, hard work, and a positive attitude to everything she does. In addition to robotics, she is also involved in track, volleyball, and Mock Trial, each of which has helped shape her into a well-rounded student and leader. Through track, she has developed discipline, perseverance, and the ability to stay focused under pressure. Volleyball has strengthened her teamwork, communication, and leadership skills, while Mock Trial has helped her build confidence in public speaking, critical thinking, and problem-solving. She is always willing to help others and contributes greatly to her team and school community.",
        years: [2024, 2025],
        executive: false,
    },
    {
        id: "ananya-nalamachu",
        name: "Ananya Nalamachu",
        image: "/images/members/Ananya.jpeg",
        bio: "Ananya is an energetic and outgoing 8th grader from Waukee with a strong passion for creativity. She enjoys expressing herself through painting and works on creative projects every week. She values time with her family and friends, bringing enthusiasm and positivity to every interaction. Known for her strong work ethic and social nature, Ananya takes pride in her team’s achievements and always gives her best effort.",
        years: [2024, 2025],
        executive: false,
    },
    {
        id: "akshitha-dharanendiran",
        name: "Akshita Dharanendiran",
        image: "/images/members/Akshita.jpeg",
        bio: "Akshita is an 8th grader from Waukee, Iowa. She enjoys swimming and baking in her free time. She has also earned a bachelor’s degree in Indian classical dance, showing her dedication and years of hard work. Akshita also participates in Mock Trial, where she builds confidence, teamwork, and communication skills. She is known for being kind, creative, and a strong problem solver. She works well with others, supports her teammates, and helps create a positive environment wherever she goes. She is a hardworking and thoughtful student who is always willing to learn and contribute.",
        years: [2024, 2025],
        executive: false,
    },
    {
        id: "varsha-rajesh",
        name: "Varsha Rajesh",
        image: "/images/members/Varsha.jpeg",
        bio: "Varshaa is an 8th grader at Waukee Iowa! She is very kind and helpful to others around her. She makes the environment around her very positive and cheers everyone up! She is optimistic and incredibly resilient. She loves STEM and FLL and this year has been amazing for her!",
        years: [2024, 2025],
        executive: false,
    },
    {
        id: "mishka-bhojwani",
        name: "Mishka Bhojwani",
        image: "/images/members/Mishka.jpeg",
        bio: "Mishka is an 8th grader in Waukee, Iowa, who is a confident and articulate speaker with a strong ability to collaborate. She enjoys mathematics, swimming, reading, archery, art, singing, and playing the clarinet, and brings that creativity and curiosity into everything she does. A natural team player, she thrives in group settings and is a valuable contributor, known for making a positive impact on her team. Mishka especially enjoys participating in FIRST LEGO League (FLL), where she applies her teamwork, creativity, and problem-solving skills to make meaningful contributions. Her diverse talents and collaborative mindset make her a well-rounded and impactful member of her FLL team.",
        years: [2024, 2025],
        executive: false,
    }
];

// ALUMNI MEMBERS
export const alumni: Member[] = [
    {
        id: "Coach-Rajesh",
        name: "Coach Rajesh",
        image: "/images/members/Rajesh.jpeg",
        bio: "Coach Rajesh is a coach at Timberline Middle  School. He is a coach of the Innobots team and is excited to be a part of the team. He is a hard worker and is always willing to help out.",
        years: [2024, 2025],
        isAlumni: false,
    },
    {
        id: "Coach-Dharanendiran",
        name: "Coach Dharanendiran",
        image: "/images/members/Dharan.jpeg",
        bio: "Coach Dharanendiran is a coach at Timberline Middle  School. He is a coach of the Innobots team and is excited to be a part of the team. He is a hard worker and is always willing to help out.",
        years: [2024, 2025],
        isAlumni: false,
    }
];
