export interface SplitCoverTitleResult {
  lines: string[];
  fontSizePx: number;
}

/**
 * Splits a cover title into 2–3 balanced uppercase lines (~18–22 chars each)
 * at word boundaries, scaling font size by total length and ellipsising
 * beyond 3 lines so text never overflows or collides with the right motif.
 */
export function splitCoverTitle(
  title: string,
  coverTitle?: string
): SplitCoverTitleResult {
  const raw = (coverTitle && coverTitle.trim() ? coverTitle.trim() : title.trim())
    .replace(/\s+/g, " ")
    .toUpperCase();

  const maxCharsPerLine = 20;
  const maxLines = 3;
  const words = raw.split(" ");
  const lines: string[] = [];
  let current = "";

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;

    if (candidate.length <= maxCharsPerLine || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) {
        // Collect remaining words for the 3rd line and truncate cleanly if needed
        const rest = [current, ...words.slice(i + 1)].join(" ");
        if (rest.length > maxCharsPerLine + 2) {
          const clipped = rest.slice(0, maxCharsPerLine).trimEnd();
          const lastSpace = clipped.lastIndexOf(" ");
          const safe = lastSpace > 8 ? clipped.slice(0, lastSpace) : clipped;
          lines.push(`${safe}…`);
        } else {
          lines.push(rest);
        }
        current = "";
        break;
      }
    }
  }

  if (current && lines.length < maxLines) {
    if (current.length > maxCharsPerLine + 4 && lines.length === maxLines - 1) {
      lines.push(`${current.slice(0, maxCharsPerLine).trimEnd()}…`);
    } else {
      lines.push(current);
    }
  }

  const totalLen = lines.join(" ").length;
  const fontSizePx =
    lines.length <= 2 && totalLen <= 28
      ? 92
      : lines.length <= 2 && totalLen <= 40
        ? 82
        : lines.length === 3 && totalLen <= 52
          ? 74
          : 66;

  return { lines, fontSizePx };
}
