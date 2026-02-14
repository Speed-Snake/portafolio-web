"use client";

import Image from "next/image";
import gmailIcon from "../images/gmail.jpg";
import linkedinIcon from "../images/linkedin.jpg";
import whatsappIcon from "../images/whatsapp.jpg";

const socialLinks = [
    {
        name: "Email",
        image: gmailIcon,
        // We'll handle the click manually for Email
        href: "#",
        colorClass: "hover:bg-gray-100",
        isEmail: true,
    },
    {
        name: "LinkedIn",
        image: linkedinIcon,
        href: "https://www.linkedin.com/in/germain-bast%C3%ADas-cartes-504a2b279/",
        colorClass: "hover:bg-blue-50",
        isEmail: false,
    },
    {
        name: "WhatsApp",
        image: whatsappIcon,
        href: "https://wa.me/56936500722",
        colorClass: "hover:bg-green-50",
        isEmail: false,
    },
];

export default function SocialLinks() {
    const handleGmailClick = (e: React.MouseEvent) => {
        e.preventDefault();
        const email = "germainbastias307@gmail.com";

        // Smart Contact Logic:
        // Mobile (< 768px): Open native mail app
        // Desktop (>= 768px): Open floating popup
        if (window.innerWidth < 768) {
            window.location.href = `mailto:${email}`;
            return;
        }

        // Using view=cm&fs=1 is standard for compose windows. 
        // In a popup, fs=1 usually renders the standalone compose view correctly.
        const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

        const width = 600;
        const height = 600;
        const left = (window.screen.width - width) / 2;
        const top = (window.screen.height - height) / 2;

        window.open(
            url,
            'GmailCompose',
            `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes,status=yes`
        );
    };

    return (
        <div className="flex gap-6 mt-6 justify-center items-center">
            {socialLinks.map((link) => {
                const Component = link.isEmail ? "button" : "a";
                const props = link.isEmail
                    ? { onClick: handleGmailClick, type: "button" as const }
                    : { href: link.href, target: "_blank", rel: "noopener noreferrer" };

                return (

                    <Component
                        key={link.name}
                        {...props}
                        className={`
            relative block w-16 h-16 rounded-2xl overflow-hidden shadow-md transition-transform duration-300 ease-out hover:scale-110
            cursor-pointer
            ${link.colorClass}
          `}
                        aria-label={link.name}
                    >
                        <Image
                            src={link.image}
                            alt={link.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 64px, 64px"
                        />
                    </Component>
                );
            })}
        </div>
    );
}
