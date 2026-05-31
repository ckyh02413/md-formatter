export function formatTable(rows) {
  let cells = [];
  rows.forEach((line) =>
    cells.push(
      line
        .split("|")
        .slice(1, -1)
        .map((s) => s.trim()),
    ),
  );

  const columnCount = cells[0].length;
  const rowCount = cells.length;
  for (let c = 0; c < columnCount; c++) {
    const maxWidth = Math.max(...cells.map((row) => row[c].length));
    for (let r = 0; r < rowCount; r++) {
      if (r === 1) {
        cells[r][c] = "-".repeat(maxWidth);
      } else {
        cells[r][c] = cells[r][c].padEnd(maxWidth);
      }
    }
  }
  return cells.map((row) => `| ${row.join(" | ")} |`);
}
