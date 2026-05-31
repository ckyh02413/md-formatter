export function findTables(lines) {
  const isTableSeparator = /^\s*\|?(?:\s*-+\s*\|)+\s*$/;
  const tables = [];
  for (let i = 0; i < lines.length - 1; i++) {
    const header = lines[i].trim();
    if (
      header.startsWith("|") &&
      header.endsWith("|") &&
      isTableSeparator.test(lines[i + 1])
    ) {
      const startIndex = i;
      let endIndex = i + 1;
      let j = i + 2;
      while (
        j < lines.length &&
        lines[j].trim().startsWith("|") &&
        lines[j].trim().endsWith("|")
      ) {
        endIndex = j;
        j++;
      }
      tables.push({
        startIndex: startIndex,
        endIndex: endIndex,
        rows: lines.slice(startIndex, endIndex + 1),
      });
    }
  }

  return tables;
}
