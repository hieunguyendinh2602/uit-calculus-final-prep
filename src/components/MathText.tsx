import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { type: 'text'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'code'; value: string }
  | { type: 'inline-math'; value: string }
  | { type: 'display-math'; value: string };

function tokenizeMathAndCode(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let buffer = '';

  const flushText = () => {
    if (buffer) {
      segments.push({ type: 'text', value: buffer });
      buffer = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      buffer += '$';
      i += 2;
      continue;
    }

    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flushText();
        segments.push({ type: 'display-math', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    if (input[i] === '$') {
      let end = i + 1;
      while (end < input.length) {
        if (input[end] === '\\') {
          end += 2;
          continue;
        }
        if (input[end] === '$') break;
        end++;
      }
      if (end < input.length && input[end] === '$' && end > i + 1) {
        flushText();
        segments.push({ type: 'inline-math', value: input.slice(i + 1, end).trim() });
        i = end + 1;
        continue;
      }
    }

    if (input[i] === '`') {
      const end = input.indexOf('`', i + 1);
      if (end !== -1 && end > i + 1) {
        flushText();
        segments.push({ type: 'code', value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    buffer += input[i];
    i++;
  }

  flushText();
  return segments;
}

function splitBoldOutsideMath(input: string): { bold: boolean; text: string }[] {
  const out: { bold: boolean; text: string }[] = [];
  let i = 0;
  let buf = '';
  let inInlineMath = false;
  let inDisplayMath = false;

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      buf += '\\$';
      i += 2;
      continue;
    }
    if (!inInlineMath && input[i] === '$' && input[i + 1] === '$') {
      inDisplayMath = !inDisplayMath;
      buf += '$$';
      i += 2;
      continue;
    }
    if (!inDisplayMath && input[i] === '$') {
      inInlineMath = !inInlineMath;
      buf += '$';
      i++;
      continue;
    }
    if (!inInlineMath && !inDisplayMath && input[i] === '*' && input[i + 1] === '*') {
      // Find matching closing ** outside math
      let j = i + 2;
      let jInline = false;
      let found = -1;
      while (j < input.length) {
        if (input[j] === '\\' && input[j + 1] === '$') {
          j += 2;
          continue;
        }
        if (input[j] === '$') {
          jInline = !jInline;
          j++;
          continue;
        }
        if (!jInline && input[j] === '*' && input[j + 1] === '*') {
          found = j;
          break;
        }
        j++;
      }
      if (found !== -1) {
        if (buf) out.push({ bold: false, text: buf });
        out.push({ bold: true, text: input.slice(i + 2, found) });
        buf = '';
        i = found + 2;
        continue;
      }
    }
    buf += input[i];
    i++;
  }
  if (buf) out.push({ bold: false, text: buf });
  return out;
}

export const MathBlock: React.FC<{ tex: string; display?: boolean }> = React.memo(
  ({ tex, display = false }) => {
    const html = useMemo(() => {
      try {
        return katex.renderToString(tex, {
          displayMode: display,
          throwOnError: false,
          strict: false,
        });
      } catch {
        return tex;
      }
    }, [tex, display]);

    if (display) {
      return (
        <div
          className="katex-display my-2 overflow-x-auto rounded-lg bg-[var(--bg-surface)] px-3 py-2 border border-[var(--border-hairline)]"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  },
);
MathBlock.displayName = 'MathBlock';

export const MathText: React.FC<MathTextProps> = React.memo(({ text, className = '' }) => {
  const lines = useMemo(() => text.split('\n'), [text]);

  const renderSegments = (segs: Segment[]) =>
    segs.map((seg, segIdx) => {
      if (seg.type === 'display-math') {
        return <MathBlock key={segIdx} tex={seg.value} display />;
      }
      if (seg.type === 'inline-math') {
        return <MathBlock key={segIdx} tex={seg.value} display={false} />;
      }
      if (seg.type === 'code') {
        return (
          <code
            key={segIdx}
            className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[0.86em] border border-[var(--border-hairline)]"
          >
            {seg.value}
          </code>
        );
      }
      return <React.Fragment key={segIdx}>{seg.value}</React.Fragment>;
    });

  return (
    <div className={`space-y-1.5 ${className}`}>
      {lines.map((line, lineIdx) => {
        if (!line.trim()) {
          return <div key={lineIdx} className="h-1" />;
        }
        const chunks = splitBoldOutsideMath(line);
        return (
          <div key={lineIdx} className="leading-relaxed">
            {chunks.map((chunk, cIdx) => {
              const segs = tokenizeMathAndCode(chunk.text);
              if (chunk.bold) {
                return (
                  <strong key={cIdx} className="font-semibold text-[var(--ink-primary)]">
                    {renderSegments(segs)}
                  </strong>
                );
              }
              return <React.Fragment key={cIdx}>{renderSegments(segs)}</React.Fragment>;
            })}
          </div>
        );
      })}
    </div>
  );
});
MathText.displayName = 'MathText';
