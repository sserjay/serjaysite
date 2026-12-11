import Link from "next/link";
import { NavigationLink } from "./header.data";

interface Props {
  item: NavigationLink;
}

export default function NavItem({ item }: Props) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className="text-sm text-muted-foreground font-medium hover:text-foreground transition-colors"
    >
      <Icon size={24} className="sm:hidden" />
      <span className="hidden sm:block">{item.label}</span>
    </Link>
  );
}
