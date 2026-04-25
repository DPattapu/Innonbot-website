import Image from "next/image";
import { Member } from "@/lib/types";
import { EmailIcon, GithubIcon } from "./Icons";

interface MemberCardProps {
    member: Member;
    index: number;
    priority?: boolean;
}

export default function MemberCard({
    member,
    priority = false,
}: MemberCardProps) {
    return (
        <div
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br flex flex-col h-full w-full max-w-[380px] ${member.executive
                ? "from-elite-gold/10 via-[#0a0a0a] to-[#0a0a0a] border border-elite-gold/30"
                : member.isAlumni
                    ? "from-gear-gray/10 via-[#0a0a0a] to-[#0a0a0a] border border-gear-gray/20 opacity-90"
                    : "from-ultimate-red/10 via-[#0a0a0a] to-[#0a0a0a] border border-ultimate-red/30"
                }`}
        >
            {/* Image Section — tall area so portraits read clearly; width follows the card column */}
            <div className="relative h-112 md:h-112 lg:h-112 w-full overflow-hidden">
                <div className="relative w-full h-full">
                    <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        priority={priority}
                        className="object-cover"
                    />
                    {/* Subtle gradient overlay */}
                    <div
                        className={`absolute inset-0 bg-gradient-to-t ${member.executive
                            ? "from-elite-gold/20 via-transparent to-transparent"
                            : member.isAlumni
                                ? "from-gear-gray/20 via-transparent to-transparent"
                                : "from-ultimate-red/20 via-transparent to-transparent"
                            }`}
                    />
                </div>
            </div>

            {/* Content Section */}
            <div className="px-6 pb-6 pt-5 relative z-10 flex flex-col flex-grow">
                {/* Name */}
                <h3
                    className={`text-2xl md:text-3xl font-bold mb-5 font-display text-center ${member.executive
                        ? "text-elite-gold"
                        : member.isAlumni
                            ? "text-gray-300"
                            : "text-white"
                        }`}
                >
                    {member.name}
                </h3>

                {/* Participation years (read-only) */}
                {member.years.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4 justify-center">
                        {[...member.years]
                            .sort((a, b) => a - b)
                            .map((year) => (
                                <span
                                    key={year}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${member.executive
                                        ? "bg-elite-gold/15 text-elite-gold border border-elite-gold/25"
                                        : member.isAlumni
                                            ? "bg-gear-gray/25 text-gray-400 border border-gear-gray/30"
                                            : "bg-ultimate-red/15 text-gray-200 border border-ultimate-red/25"
                                        }`}
                                >
                                    {year}
                                </span>
                            ))}
                    </div>
                )}

                {/* Bio */}
                <p className="text-gray-300 leading-relaxed text-sm md:text-base flex-grow mb-4">
                    {member.bio}
                </p>

                {/* Social Links */}
                {member.socialLinks &&
                    (member.socialLinks.email || member.socialLinks.github) && (
                        <div className="flex gap-3 justify-center mt-auto pt-4 border-t border-gear-gray/20">
                            {member.socialLinks.email && (
                                <a
                                    href={`mailto:${member.socialLinks.email}`}
                                    className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${member.executive
                                        ? "bg-elite-gold text-ash-black hover:bg-elite-gold/90"
                                        : member.isAlumni
                                            ? "bg-gear-gray/20 text-gray-300 hover:bg-gear-gray/30"
                                            : "bg-ultimate-red text-white hover:bg-ultimate-red/90"
                                        }`}
                                    aria-label={`Email ${member.name}`}
                                >
                                    <EmailIcon className="w-5 h-5" />
                                </a>
                            )}
                            {member.socialLinks.github && (
                                <a
                                    href={`https://github.com/${member.socialLinks.github}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${member.executive
                                        ? "bg-elite-gold text-ash-black hover:bg-elite-gold/90"
                                        : member.isAlumni
                                            ? "bg-gear-gray/20 text-gray-300 hover:bg-gear-gray/30"
                                            : "bg-ultimate-red text-white hover:bg-ultimate-red/90"
                                        }`}
                                    aria-label={`${member.name}'s GitHub`}
                                >
                                    <GithubIcon className="w-5 h-5" />
                                </a>
                            )}
                        </div>
                    )}
            </div>
        </div>
    );
}
