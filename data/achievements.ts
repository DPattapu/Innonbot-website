/**
 * Team Achievements
 *
 * HOW TO ADD/EDIT ACHIEVEMENTS:
 * 1. Add a new achievement object to the array
 * 2. Set icon to "gold", "silver", or "bronze" for trophy styling
 * 3. Achievements are displayed in the order listed (newest first recommended)
 *
 * EXAMPLE:
 * {
 *   id: "unique-id",
 *   title: "2025 State Championship",
 *   award: "Inspire Award",
 *   place: "1st Place",
 *   icon: "gold",
 *   year: 2025
 * }
 */

import { Achievement } from "@/lib/types";

export const achievements: Achievement[] = [
    {
        id: "2026-iowa-state-champions-award",
        title: "2026 Iowa State Championship Award",
        award: "Iowa State Championship Award",
        place: "1st Place",
        icon: "gold",
        year: 2026,
        eventName: "Iowa State Championship",
    }
];
