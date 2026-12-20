# Brand Frequency Benchmark (JavaScript)

This project compares two ways to count how many Amazon product titles contain a selected brand:

1. Iterative algorithm
2. Recursive divide-and-conquer algorithm

It uses JavaScript's built-in `String.prototype.includes()` for the title substring check. The focus is the traversal/counting strategy, not implementing a substring-search algorithm.

## Requirements

- Node.js 18 or newer
- The provided `amazon_products.csv` dataset

## Setup

```bash
npm install
```

## Run

Place `amazon_products.csv` in the project directory, then run:

```bash
npm start -- amazon_products.csv Apple benchmark_results.csv
```

Replace `Apple` with the brand you want to search for.

The program writes `benchmark_results.csv`.

## CSV handling

The project uses the `csv-parse` package. This is important because product titles can contain commas and escaped quotation marks. Splitting CSV lines manually on commas would parse some titles incorrectly.

Only the `title` column is loaded. Titles are converted to lowercase once before benchmarking, and the brand is also converted to lowercase. This makes matching case-insensitive without including normalization time in the benchmark.

## Benchmark methodology

- CSV reading and parsing happen before the timed section.
- Both algorithms receive the same title array prefix for each input size.
- Both algorithms use the same brand string and matching rule.
- Each algorithm is warmed up once for each input size.
- Each input size is measured 15 times.
- The median execution time is reported.
- The execution order alternates between iterative-first and recursive-first.
- The two algorithms' counts are checked for equality.

## Complexity analysis

Let:
- `n` = number of product titles
- `S` = cost of one `includes()` call, depending on the title and brand string lengths

The iterative version performs one `includes()` call per title:

`T(n) = O(nS)`

The recursive version divides the range into two halves and performs one `includes()` call at each leaf:

`T(n) = 2T(n/2) + O(S)`

By the Master Theorem:

`T(n) = O(nS)`

If the assignment treats each `includes()` call as one high-level operation, then `S = O(1)` for the simplified model, and both algorithms are `O(n)`.

The recursive version uses `O(log n)` call-stack space because it splits the range in half. The iterative version uses `O(1)` auxiliary space, excluding the already-loaded input array.

Important: JavaScript does not specify the exact internal substring-search algorithm used by `includes()`. Do not claim that every `includes()` call is literally constant time at the character level. State clearly which complexity model you use.

## Matching rule

A title is counted once if it contains the brand as a substring. For example, searching for `Apple` also matches `Pineapple`. If whole-word matching is required, the matching rule should be changed consistently in both algorithms.
