import type { ReactNode } from "react";
import CopyButton from "./CopyButton";

const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\b(import|from|export|default|const|let|var|function|return|new|class|extends|implements|interface|type|enum|namespace|declare|abstract|static|readonly|private|protected|public|override|constructor|async|await|if|else|for|while|switch|case|break|continue|throw|try|catch|finally|typeof|instanceof|in|of|as|satisfies|this|void|null|undefined|true|false|string|number|boolean|unknown|never|any)\b|(\b\d+(?:\.\d+)?\b)|([a-zA-Z_$][\w$]*)(?=\s*\()|([{}[\]().,:;])|([=+\-*/%!<>?&|]+)/g;

function getTokenClass(match: RegExpMatchArray): string {
  if (match[1]) return "tok-comment";
  if (match[2]) return "tok-string";
  if (match[3]) return "tok-keyword";
  if (match[4]) return "tok-number";
  if (match[5]) return "tok-fn";
  if (match[6]) return "tok-punct";
  if (match[7]) return "tok-op";

  return "";
}


function highlight(line: string): ReactNode[] {
  const output: ReactNode[] = [];
  let last = 0;

  for (const match of line.matchAll(TOKEN)) {
    const index = match.index ?? 0;

    if (index > last) {
      output.push(line.slice(last, index));
    }

    output.push(
      <span key={index} className={getTokenClass(match)}>
        {match[0]}
      </span>,
    );

    last = index + match[0].length;
  }

  if (last < line.length) {
    output.push(line.slice(last));
  }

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
