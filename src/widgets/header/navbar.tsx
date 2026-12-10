import { HEADER_DATA } from "./header.data";
import NavItem from "./nav-item";

export default function Navbar() {
  return (
    <nav>
      <ul className="flex items-center gap-8">
        {HEADER_DATA.map((item) => (
          <li key={item.label}>
            <NavItem item={item} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
