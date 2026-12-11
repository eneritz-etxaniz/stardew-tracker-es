# Roadmap

Tasks in order. Each one should fit in one pull request.

## Setup

- [ ] Set up the project with Vite, React, TypeScript, ESLint, Prettier and Vitest
- [ ] Run lint and unit tests on every pull request with GitHub Actions
- [ ] Add translations with react-i18next, Spanish by default and English as second language
- [ ] Add the basic layout: header, footer with credits, main area
- [ ] Write the README: what it is, how to run it, credits to Stardew Checkup and the wiki

## Reading the save file

- [ ] Document the save file format for game version 1.6 in `docs/save-format.md`
- [ ] Add the save file upload page with drag and drop
- [ ] Read the save file in the browser and show farm name, farmer name, money and play time
- [ ] Show a clear message when the file is not a valid save file
- [ ] Create a small made-up save file for tests, with no real player data
- [ ] Set up Playwright with a first E2E test that uploads the sample save file

## How the results look

- [ ] Each section shows a short summary and the goals still missing, with details that can be shown or hidden
- [ ] Choose for all sections at once: summary and details, summary only, or hide
- [ ] Multiplayer saves: show each farmer separately and let the user turn each one on or off
- [ ] Link every item, villager and achievement to the wiki in the user's language

## Progress sections

Each section shows the related achievements and how much is missing for each one.

- [ ] Summary: farm and farm type, farmer, date in the game, play time and game version
- [ ] Money: total earned
- [ ] Skills: level of each skill and farmer level
- [ ] Skill mastery: mastery points and perks
- [ ] Quests: Help Wanted quests completed
- [ ] Special orders: town orders and Qi's orders
- [ ] Monster hunting: mines and Skull Cavern levels, and Monster Eradication goals
- [ ] Stardrops: which ones were found and max energy
- [ ] Home and family: spouse, children and house upgrades
- [ ] Social: hearts with each villager, heart events and the Introductions quest
- [ ] Cooking: recipes known and cooked
- [ ] Crafting: recipes known and crafted
- [ ] Fishing: total catches, fish caught and bobber styles
- [ ] Basic shipping: items shipped
- [ ] Crop shipping: Monoculture and Polyculture
- [ ] Books, special items and powers
- [ ] Museum: artifacts and minerals donated, and the Rusty Key
- [ ] Secret notes: notes read and rewards found
- [ ] Journal scraps: scraps read and rewards found
- [ ] Community Center bundles, or Joja Community Development for Joja members
- [ ] Forest neighbors: help given to Mr. Raccoon's family
- [ ] Grandpa's evaluation: points and candles
- [ ] Golden walnuts
- [ ] Island upgrades
- [ ] Arcade games: Journey of the Prairie King and Junimo Kart
- [ ] Animals: pets, coops and barns
- [ ] Perfection tracker: total percentage and what is missing in each part
- [ ] Achievements: a list of all the game's achievements with the ones done and the ones missing

## Quality and release

- [ ] Run E2E tests in GitHub Actions before merging `pre` into `main`
- [ ] Deploy `main` to GitHub Pages
- [ ] Add a language switcher
- [ ] Accessibility pass: keyboard navigation, contrast and readable font sizes
