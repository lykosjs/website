import type { ReactNode } from "react";
import CopyButton from "./CopyButton";

const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\b(import|from|export|default|const|let|var|function|return|new|class|extends|implements|interface|type|enum|namespace|declare|abstract|static|readonly|private|protected|public|override|constructor|async|await|if|else|for|while|switch|case|break|continue|throw|try|catch|finally|typeof|instanceof|in|of|as|satisfies|this|void|null|undefined|true|false|string|number|boolean|unknown|never|any)\b|\b(\d+)\b/g;

const TOKEN_CLASS = [
  "",
  "tok-comment",
  "tok-string",
  "tok-keyword",
  "tok-number",
];
function highlight(line: string): ReactNode[] {
  const output: ReactNode[] = [];
  let last = 0;

  for (const match of line.matchAll(TOKEN)) {
    const index = match.index ?? 0;

    if (index > last) output.push(line.slice(last, index));

    const group = match.findIndex((value, i) => i > 0 && value !== undefined);

    output.push(
      <span key={index} className={TOKEN_CLASS[group]}>
        {match[0]}
      </span>,
    );

    last = index + match[0].length;
  }

  if (last < line.length) output.push(line.slice(last));

  return output;
}

const Code = ({
  children,
  lang = "ts",
}: {
  children: string;
  lang?: string;
}) => {
  const code = children.trim();
  const lines = code.split("\n");

  return (
    <div className="docs-code">
      <div className="docs-code-head">
        <span>{lang}</span>

        <CopyButton code={code} />
      </div>

      <pre>
        <code>
          {lines.map((line, index) => (
            <span key={index} className="docs-code-line">
              <span className="docs-code-ln">{index + 1}</span>
              <span className="docs-code-text">
                {line ? highlight(line) : " "}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
};

export default Code;