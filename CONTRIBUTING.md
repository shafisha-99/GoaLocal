# Contributing to GoaLocal

Thank you for considering a contribution! GoaLocal is an early-stage, community-built marketplace concept for discovering products made by Goan creators and small businesses. Contributions of code, documentation, accessibility improvements, testing, and thoughtful product feedback are welcome.

## Before you start

1. Read the [README](README.md) to understand the current demo and its limitations.
2. Check the open issues to see what is already being discussed.
3. For a substantial change, open an issue first so we can agree on the scope.
4. Be respectful and follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Local setup

The current application is a static website and has no build step.

1. Install a current version of a modern browser.
2. Clone the repository:
   `git clone https://github.com/shafisha-99/GoaLocal.git`
3. Open `index.html` in your browser. You can also use a local static server if you prefer.

For automated checks, install Node.js 20 or newer and run:

`npm test`

## How to contribute

1. Fork the repository.
2. Create a focused branch, for example `fix/mobile-navigation`.
3. Make one logical change at a time.
4. Run `npm test` and manually check the page at desktop and mobile widths.
5. Commit with a clear message, such as `Fix product search empty state`.
6. Push your branch and open a pull request against `main`.
7. In the pull request description, explain the problem, the solution, and how you tested it. Add screenshots for visible UI changes where useful.

## Good first contributions

Look for issues labelled **good first issue** or **help wanted**. Examples include improving keyboard navigation, adding useful tests, fixing responsive layout issues, and improving setup documentation.

## Contribution expectations

- Keep changes focused and explain why they are useful.
- Do not add fake product reviews, seller identities, sales figures, or claims that sample data is real.
- Do not commit passwords, API keys, personal data, or private customer information.
- Do not add third-party images or assets unless their licence permits use; include attribution where required.
- Do not introduce payment processing or collect real user information without prior discussion and a security/privacy plan.
- Be kind and constructive in reviews and discussions.

## Questions

If you are unsure whether an idea fits the project, open an issue before spending time on it. Thank you for helping make local Goan products easier to discover.
