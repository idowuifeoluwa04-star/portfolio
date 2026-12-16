// Contact details shown on the site. Change them here and the page updates.
export const contactIntro = "Have a project or an idea? Let's talk.";

export const email = "Idowuifeoluwa04@gmail.com";
export const whatsappDisplay = "+234 901 847 9958";
export const whatsappLink = "https://wa.me/2349018479958";

export const contactCards = [
  {
    key: "email",
    title: "Email Me",
    detail: email,
    action: "Send email →",
    href: `mailto:${email}`,
    external: false,
  },
  {
    key: "whatsapp",
    title: "WhatsApp",
    detail: whatsappDisplay,
    action: "Chat now →",
    href: whatsappLink,
    external: true,
  },
];
