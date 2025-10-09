interface TOCProps {
  headings: { id: string; text: string; level: number }[];
}

export function TOC({ headings }: TOCProps) {
  if (headings.length === 0) return null;

  return (
    <nav className="space-y-1" data-testid="toc">
      <h4 className="font-headline font-semibold text-sm mb-3">Table of Contents</h4>
      {headings.map((heading) => (
        <a
          key={heading.id}
          href={`#${heading.id}`}
          data-testid={`toc-link-${heading.id}`}
          className={`block text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate active-elevate-2 rounded-md py-1.5 px-3 ${
            heading.level === 2 ? "pl-3" : heading.level === 3 ? "pl-6" : "pl-9"
          }`}
        >
          {heading.text}
        </a>
      ))}
    </nav>
  );
}
