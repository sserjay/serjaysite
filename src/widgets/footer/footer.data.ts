export type NavigationLink = {
  title: string;
  href: string;
  description: string;
};

export type FooterGroup = {
  label: string;
  items: NavigationLink[];
};

export const FOOTER_CTA: NavigationLink[] = [
  {
    title: "GitHub",
    href: "https://github.com/sserjay",
    description: "Check out my projects and code.",
  },
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/sserjay",
    description: "Connect with me and see my experience.",
  },
];
