import { TECH_DATA } from "@/config/tech.data";
import Container from "../shared/container";
import Heading from "../shared/heading";

export default function Technologies() {
  return (
    <section id="technologies" className="py-16">
      <Container>
        <Heading
          title="The tools behind the work."
          subtitle="03 / Technologies"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {TECH_DATA.map((category) => (
            <div key={category.title} className="border-t pt-4">
              <h3 className="font-medium mb-2 tracking-wide">
                {category.title}
              </h3>

              <ul>
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="py-2 text-muted-foreground hover:text-foreground transition-colors cursor-default"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
