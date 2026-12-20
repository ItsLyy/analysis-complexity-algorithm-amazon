import { performance } from "node:perf_hooks";
import { countIterative, countRecursive } from "./algorithms.js";

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (sorted[middle - 1] + sorted[middle]) / 2;
  }

  return sorted[middle];
}

function measure(fn) {
  const start = performance.now();
  const result = fn();
  const elapsedMs = performance.now() - start;

  return { result, elapsedMs };
}

export function runBenchmark(titles, brand, inputSizes, trials = 15) {
  const results = [];

  for (const inputSize of inputSizes) {
    const data = titles.slice(0, inputSize);

    countIterative(data, brand);
    countRecursive(data, brand);

    const iterativeTimes = [];
    const recursiveTimes = [];
    let iterativeCount = null;
    let recursiveCount = null;

    for (let trial = 0; trial < trials; trial++) {
      if (trial % 2 === 0) {
        const iterative = measure(() => countIterative(data, brand));
        const recursive = measure(() => countRecursive(data, brand));

        iterativeCount = iterative.result;
        recursiveCount = recursive.result;
        iterativeTimes.push(iterative.elapsedMs);
        recursiveTimes.push(recursive.elapsedMs);
      } else {
        const recursive = measure(() => countRecursive(data, brand));
        const iterative = measure(() => countIterative(data, brand));

        iterativeCount = iterative.result;
        recursiveCount = recursive.result;
        iterativeTimes.push(iterative.elapsedMs);
        recursiveTimes.push(recursive.elapsedMs);
      }
    }

    if (iterativeCount !== recursiveCount) {
      throw new Error(
        `Result mismatch at n=${inputSize}: iterative=${iterativeCount}, recursive=${recursiveCount}`,
      );
    }

    results.push({
      input_size: inputSize,
      iterative_median_ms: median(iterativeTimes),
      recursive_median_ms: median(recursiveTimes),
      iterative_count: iterativeCount,
      recursive_count: recursiveCount,
    });

    console.log(
      `n=${inputSize.toLocaleString()} | iterative=${median(iterativeTimes).toFixed(3)} ms | recursive=${median(recursiveTimes).toFixed(3)} ms | matches=${iterativeCount}`,
    );
  }

  return results;
}

export function saveResultsAsCsv(results, outputPath) {
  const header = [
    "input_size",
    "iterative_median_ms",
    "recursive_median_ms",
    "iterative_count",
    "recursive_count",
  ];

  const lines = results.map((row) =>
    [
      row.input_size,
      row.iterative_median_ms.toFixed(6),
      row.recursive_median_ms.toFixed(6),
      row.iterative_count,
      row.recursive_count,
    ].join(","),
  );

  const content = [header.join(","), ...lines].join("\n") + "\n";
  return import("node:fs").then(({ writeFileSync }) => {
    writeFileSync(outputPath, content, "utf8");
  });
}
