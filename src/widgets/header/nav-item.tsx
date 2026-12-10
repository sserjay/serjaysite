import Link from "next/link";
import { NavigationLink } from "./header.data";

interface Props {
  item: NavigationLink;
}

export default function NavItem({ item }: Props) {
  return (
    <Link
      href={item.href}
      className="text-sm text-muted-foreground font-medium hover:text-foreground transition-colors"
    >
      {item.label}
    </Link>
  );
}
