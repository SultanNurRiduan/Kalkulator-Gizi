function parseBlocks(raw) {
  const chunks = raw.trim().split(/\n\s*\n/);
  const blocks = [];

  for (const chunk of chunks) {
    const lines = chunk.split("\n").map((l) => l.trim());

    if (lines[0].startsWith("## ")) {
      blocks.push({ type: "heading", text: lines[0].slice(3) });
      continue;
    }

    if (lines[0].startsWith("- ")) {
      blocks.push({
        type: "list",
        items: lines.map((l) => l.replace(/^- /, "")),
      });
      continue;
    }

    if (lines[0].startsWith("> ")) {
      blocks.push({ type: "quote", text: lines.join(" ").replace(/^> /, "") });
      continue;
    }

    blocks.push({ type: "paragraph", text: lines.join(" ") });
  }

  return blocks;
}

const ArticleContent = ({ content }) => {
  const blocks = parseBlocks(content);

  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          return (
            <h2
              key={index}
              className="text-xl md:text-2xl font-bold text-primary-dark mt-8"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={index} className="list-disc pl-5 space-y-2 text-foreground/90">
              {block.items.map((item, i) => (
                <li key={i} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "quote") {
          return (
            <blockquote
              key={index}
              className="border-l-4 border-primary bg-accent/15 rounded-r-md px-5 py-4 italic text-foreground/90"
            >
              {block.text}
            </blockquote>
          );
        }

        return (
          <p key={index} className="text-foreground/90 leading-relaxed">
            {block.text}
          </p>
        );
      })}
    </div>
  );
};

export default ArticleContent;