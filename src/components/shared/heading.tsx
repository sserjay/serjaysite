interface Props {
  title: string;
  subtitle: string;
  description?: string;
}

export default function Heading({ title, subtitle, description }: Props) {
  return (
    <div className="mb-8">
      <span className="text-muted-foreground uppercase font-mono text-sm tracking-widest block mb-2">
        {subtitle}
      </span>
      <h2 className="text-4xl font-semibold tracking-wide leading-snug mb-4">
        {title}
      </h2>
      {description && <p className="text-muted-foreground">{description}</p>}
    </div>
  );
}
