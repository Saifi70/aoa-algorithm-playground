# AOA Algorithm Playground

A small, browser-based educational tool for visualizing searching and sorting algorithms and reviewing their common time complexities.

## Features

- Step-by-step linear and binary search visualizations.
- Step-by-step bubble, selection, insertion, merge, and quick sort visualizations.
- Previous, next, and autoplay controls.
- Editable input arrays and random array generation.
- A compact best/average/worst-case complexity reference.
- No framework, build step, account, or backend required.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Choose an algorithm and press **Run algorithm**.

## Important notes

- Binary search sorts a copy of the input before searching because binary search requires sorted data. Its reported index is therefore the index in that sorted copy.
- Complexity values are asymptotic theoretical bounds, not measured execution times.
- Bubble sort's best-case `O(n)` assumes early termination when a pass makes no swaps.
- The project is an educational visualization, not a production benchmarking tool.

## Project status

This is an initial educational project. Contributions, bug reports, accessibility improvements, and clearer explanations are welcome. Please test changes before submitting a pull request.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).
