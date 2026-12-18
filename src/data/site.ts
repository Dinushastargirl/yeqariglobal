export const siteConfig = {
  name: "YEQARI GLOBAL",
  tagline: "Built beyond the brief.",
  url: "https://yeqariglobal.world",
  emails: ["yeqariglobal@gmail.com", "yeqariglobal.info@gmail.com"],
  description:
    "YEQARI GLOBAL designs and develops custom software, SaaS platforms, AI-powered applications and intelligent business automation solutions.",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Solutions", href: "/solutions" },
    { label: "Our Work", href: "/work" },
    { label: "Startup Hub", href: "/startup" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  socialLinks: [
    // Only include active, verified social profile links when available.
    // Leaving empty or pointing to contact until verified URLs are provided.
  ] as { label: string; href: string }[],
};
