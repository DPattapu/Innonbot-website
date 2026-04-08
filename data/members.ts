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
        bio: "Shraddha is a student at Timberline Middle  School. She is a member of the Innobots team and is excited to be a part of the team. She is a hard worker and is always willing to help out.",
        years: [2024, 2025],
        executive: false,
    },
    {
        id: "ananya-nalamachu",
        name: "Ananya Nalamachu",
        image: "/images/members/Ananya.jpeg",
        bio: "Ananya is a student at Timberline Middle  School. She is a member of the Innobots team and is excited to be a part of the team. She is a hard worker and is always willing to help out.",
        years: [2024, 2025],
        executive: false,
    },
    {
        id: "akshitha-dharanendiran",
        name: "Akshitha Dharanendiran",
        image: "/images/members/Akshita.jpeg",
        bio: "Akshitha is a student at Timberline Middle  School. She is a member of the Innobots team and is excited to be a part of the team. She is a hard worker and is always willing to help out.",
        years: [2024, 2025],
        executive: false,
    },
    {
        id: "varsha-rajesh",
        name: "Varsha Rajesh",
        image: "/images/members/Varsha.jpeg",
        bio: "Varsha is a student at Timberline Middle  School. She is a member of the Innobots team and is excited to be a part of the team. She is a hard worker and is always willing to help out.",
        years: [2024, 2025],
        executive: false,
    },
    {
        id: "mishka-bhojwani",
        name: "Mishka Bhojwan",
        image: "/images/members/Mishka.jpeg",
        bio: "Mishka is a student at Timberline Middle  School. She is a member of the Innobots team and is excited to be a part of the team. She is a hard worker and is always willing to help out.",
        years: [2024, 2025],
        executive: false,
    }
];

// ALUMNI MEMBERS
export const alumni: Member[] = [
    {
        id: "mishka-bhojwani",
        name: "Mishka Bhojwan",
        image: "/images/members/Mishka.jpeg",
        bio: "Mishka is a student at Timberline Middle  School. She is a member of the Innobots team and is excited to be a part of the team. She is a hard worker and is always willing to help out.",
        years: [2024, 2025],
        isAlumni: false,
    },
];
