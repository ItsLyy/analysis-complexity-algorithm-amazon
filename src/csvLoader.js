import fs from "node:fs";
import { parse } from "csv-parse";

export async function loadProductTitles(filePath) {
  const titles = [];

  const parser = fs.createReadStream(filePath).pipe(
    parse({
      columns: true,
      bom: true,
      skip_empty_lines: true,
      relax_quotes: true,
      trim: false,
    }),
  );

  for await (const record of parser) {
    const title = record.title;

    if (typeof title === "string" && title.length > 0) {
      titles.push(title.toLowerCase());
    }
  }

  return titles;
}
