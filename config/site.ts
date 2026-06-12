export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Brillance",
  description: "AWESOME HOODIES",
  navItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Responses",
      href: "/docs",
    },

    {
      label: "Best sellers",
      href: "/about",
    },
  ],
  navMenuItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Docs",
      href: "/docs",
    },
    {
      label: "Pricing",
      href: "/pricing",
    },
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: "About",
      href: "/about",
    },
  ],
  links: {
    instagram: "#",
    facebook: "#",
    twitter: "#",
  },
};
