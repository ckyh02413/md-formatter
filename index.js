import { readFile, writeFile } from "node:fs/promises";
import { findTables } from "./parser.js";
import { formatTable } from "./formatter.js";

function printUsage() {
  console.log(`usage: node index.js <input.md>  [output.md]

  <input.md>    path to the markdown file to format
  [output.md]   optional path to write the formatted result
                if omitted, output is printed to stdout`);
}

const [, , inputPath, outputPath] = process.argv;

if (inputPath == null || inputPath.trim() === "") {
  console.log("no input path");
  process.exit(1);
}

let input;
try {
  input = await readFile(inputPath, "utf-8");
} catch (err) {
  if (err.code === "ENOENT") {
    console.error(`file not found: ${inputPath}`);
    process.exit(1);
  }
  throw err;
}

let inputArray = input.split("\n");
const tables = findTables(inputArray);

for (const table of tables) {
  const formattedRows = formatTable(table.rows);
  inputArray.splice(
    table.startIndex,
    table.endIndex - table.startIndex + 1,
    ...formattedRows,
  );
}

const output = inputArray.join("\n");
if (outputPath) {
  await writeFile(outputPath, output);
} else {
  console.log(output);
}
