import path from "node:path";
import { loadProductTitles } from "./csvLoader.js";
import { runBenchmark, saveResultsAsCsv } from "./benchmark.js";

function parseArguments() {
  const [, , csvPath, brandArgument, outputPath = "benchmark_results.csv"] =
    process.argv;

  if (!csvPath || !brandArgument) {
    console.error(
      "Usage: npm start -- <csv-file> <brand-name> [output-csv]"
    );
    process.exit(1);
  }

  return {
    csvPath: path.resolve(csvPath),
    brand: brandArgument.toLowerCase(),
    outputPath: path.resolve(outputPath)
  };
}

function createInputSizes(total) {
  const suggested = [
    1_000,
    10_000,
    20_000,
    50_000,
    100_000,
    250_000,
    500_000,
    750_000,
    1_000_000,
    total
  ];

  return [...new Set(suggested.filter((size) => size > 0 && size <= total))]
    .sort((a, b) => a - b);
}

async function main() {
  const { csvPath, brand, outputPath } = parseArguments();

  console.log(`Loading CSV: ${csvPath}`);
  const titles = await loadProductTitles(csvPath);

  if (titles.length === 0) {
    throw new Error("No product titles were found in the CSV.");
  }

  console.log(`Loaded ${titles.length.toLocaleString()} product titles.`);
  console.log(`Searching for brand: "${brand}"`);
  console.log("CSV loading and lowercase normalization are excluded from timing.");
  console.log("");

  const inputSizes = createInputSizes(titles.length);
  const results = runBenchmark(titles, brand, inputSizes, 15);

  await saveResultsAsCsv(results, outputPath);
  console.log(`\nBenchmark results saved to: ${outputPath}`);
}

main().catch((error) => {
  console.error("Error:", error.message);
  process.exit(1);
});
