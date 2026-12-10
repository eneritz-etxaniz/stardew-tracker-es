# Roadmap

Tasks in order. Each one should fit in one pull request.

## Setup

- [ ] Set up the project with Next.js (static export), TypeScript, ESLint, Prettier and Vitest
- [ ] Run lint and unit tests on every pull request with GitHub Actions
- [ ] Add translations with next-intl, Spanish by default and English as second language
- [ ] Add the basic layout: header, footer with credits, main area
- [ ] Write the README: what it is, how to run it, credits to Stardew Checkup and the wiki

## Reading the save file

- [ ] Document the save file format for game version 1.6 in `docs/save-format.md`
- [ ] Add the save file upload page with drag and drop
- [ ] Read the save file in the browser and show farm name, farmer name, money and play time
- [ ] Show a clear message when the file is not a valid save file
- [ ] Create a small made-up save file for tests, with no real player data
- [ ] Set up Playwright with a first E2E test that uploads the sample save file

## Progress sections

- [ ] Skills and levels
- [ ] Friendship with each villager
- [ ] Museum collection
- [ ] Community Center bundles
- [ ] Cooking recipes
- [ ] Crafting recipes
- [ ] Fish caught
- [ ] Items shipped
- [ ] Link every item and villager to the wiki in the user's language

## Quality and release

- [ ] Run E2E tests in GitHub Actions before merging `pre` into `main`
- [ ] Deploy `main` to GitHub Pages
- [ ] Add a language switcher
- [ ] Accessibility pass: keyboard navigation, contrast and readable font sizes
