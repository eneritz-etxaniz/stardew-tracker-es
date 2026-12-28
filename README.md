# stardew-tracker-es

A web app that reads your Stardew Valley save file and shows how far you are in the game. It is in Spanish from day one, with English as the second language.

The project is in an early stage. The planned work is in [docs/ROADMAP.md](docs/ROADMAP.md).

## Your save file stays with you

Everything runs in your browser. The save file is never sent anywhere.

## How to run it

You need [Node.js](https://nodejs.org/) 24 or newer.

```sh
npm install
npm start
```

Then open the address that shows up in the terminal, usually http://localhost:5173.

Other useful commands:

| Command          | What it does                        |
| ---------------- | ----------------------------------- |
| `npm test`       | Runs the unit tests                 |
| `npm run lint`   | Checks the code for common mistakes |
| `npm run format` | Formats the code with Prettier      |
| `npm run build`  | Builds the app for production       |

## Credits

- [Stardew Checkup](https://github.com/MouseyPounds/stardew-checkup) by MouseyPounds (MIT), the original idea for this app. No code was copied from it.
- [Stardew Valley Wiki in Spanish](https://es.stardewvalleywiki.com/), the source for item and character names, under the [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/) license.
- [Stardew Valley](https://www.stardewvalley.net/) is made by ConcernedApe. This is a fan project and is not linked to the game or its makers.

## License

[MIT](LICENSE)
