# GoaLocal 🌴

**Discover Goa. Support local.**

GoaLocal is an open-source, mobile-friendly marketplace concept for discovering products made by Goan creators, artisans, food businesses, and small sellers.

The goal is to make local products easier to discover while giving small makers a simple place to showcase what they create.

> **Project status: early-stage frontend demo.** The catalogue contains illustrative sample products, seller names, and prices. There are no real seller accounts, backend, inventory, checkout, payments, shipping, or order tracking yet. Do not use this demo for real transactions or submit personal or payment information.

## Current features

- Responsive homepage for desktop and mobile.
- Browse four demo categories: food, handicrafts, fashion, and home.
- Search the sample catalogue.
- Sort sample products by price.
- Add products to a temporary, in-browser demo cart.
- Seller-interest section.
- No external runtime dependencies.

## Preview locally

### Requirements
- A modern web browser.
- Node.js 20 or newer only if you want to run the automated smoke tests.

### Run
1. Clone this repository:
   ```bash
   git clone https://github.com/shafisha-99/GoaLocal.git
   cd GoaLocal
   ```
2. Open `index.html` in your browser.

### Run tests
```bash
npm test
```

A GitHub Actions workflow runs the smoke tests for pushes to `main` and pull requests targeting `main`.

## Repository structure

```text
.
├── .github/workflows/tests.yml
├── tests/smoke.test.js
├── index.html
├── style.css
├── script.js
├── package.json
├── LICENSE
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── SECURITY.md
```

## Roadmap

The roadmap is intentionally incremental. Ideas are not promises or completed features.

- [ ] Improve keyboard navigation and screen-reader accessibility.
- [ ] Add product detail views using clearly identified sample data.
- [ ] Improve empty states and mobile browsing.
- [ ] Add a documented data format for product listings.
- [ ] Explore a seller submission workflow after privacy and moderation requirements are defined.
- [ ] Design a secure backend architecture before introducing accounts, orders, or payments.

See the repository's [open issues](https://github.com/shafisha-99/GoaLocal/issues) for specific tasks.

## Contributing

Contributions are welcome, including code, tests, documentation, accessibility fixes, and carefully researched product feedback.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Start with an issue so changes can be discussed and coordinated. All contributors are expected to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Please see [SECURITY.md](SECURITY.md) for reporting guidance. Do not include secrets, private user information, or payment details in issues or pull requests.

## Licence

This project is licensed under the [MIT License](LICENSE).
