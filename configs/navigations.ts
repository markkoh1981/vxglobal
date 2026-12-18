export type Navigation = {
  name: string;
  link: { hash?: string; path: string };
  icon?: string;
};

export const layoutNavigations: Navigation[] = [
  {
    name: "Home",
    link: { path: "/", hash: "" },
    icon: "i-octicon:home-24",
  },
  {
    name: "About us",
    link: { path: "/about-us", hash: "" },
    icon: "i-octicon:info-24",
  },
  {
    name: "What we source",
    link: { path: "/", hash: "#sourcing" },
  },
  {
    name: "How we work",
    link: { path: "/", hash: "#how-we-work" },
  },
  {
    name: "Contact",
    link: { path: "/", hash: "#contact" },
  },
];
