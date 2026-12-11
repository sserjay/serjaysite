import {
  BriefcasePlus,
  House,
  Lightbulb,
  LucideIcon,
  MessageSquare,
  User,
} from "lucide-react";

export type NavigationLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const HEADER_DATA: NavigationLink[] = [
  {
    label: "Home",
    href: "/",
    icon: House,
  },
  {
    label: "About",
    href: "#about",
    icon: User,
  },
  {
    label: "Case Studies",
    href: "#cases",
    icon: BriefcasePlus,
  },
  {
    label: "Experience",
    href: "#experience",
    icon: Lightbulb,
  },
  {
    label: "Contact",
    href: "#contact",
    icon: MessageSquare,
  },
];
