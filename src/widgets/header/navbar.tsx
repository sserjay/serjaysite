import { HEADER_DATA } from "./header.data";
import NavItem from "./nav-item";

export default function Navbar() {
  return (
    <ul className="flex items-center justify-around w-full gap-8 px-4">
      {HEADER_DATA.map((item) => (
        <li key={item.label}>
          <NavItem item={item} />
        </li>
      ))}
    </ul>
  );
}
