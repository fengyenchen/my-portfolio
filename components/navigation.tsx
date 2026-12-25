import { AiOutlineGithub, AiOutlineInstagram, AiOutlineLinkedin, AiOutlineMail } from "react-icons/ai";
import type { Info } from "@prisma/client";

export const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Design Projects", path: "/design-projects" },
  { name: "Programming Projects", path: "/programming-projects" },
  { name: "Exhibitions", path: "/exhibitions" },
  { name: "Photography", path: "/photography" },
];

export function SocialLinks({ info }: { info: Info | null }) {
  const socials = [
    { name: "Email", url: info?.email, Icon: AiOutlineMail },
    { name: "GitHub", url: info?.github, Icon: AiOutlineGithub },
    { name: "LinkedIn", url: info?.linkedin, Icon: AiOutlineLinkedin },
    { name: "Instagram", url: info?.instagram, Icon: AiOutlineInstagram },
  ];

  return (
    <div className="flex items-center justify-center gap-4 w-full">
      {socials.map(({ name, url, Icon }) =>
        url ? (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            title={name}
            className="p-2 text-primary/80 hover:text-primary hover:bg-primary/10 transition-colors rounded-full"
          >
            <Icon className="w-6 h-6" />
          </a>
        ) : null
      )}
    </div>
  );
}
