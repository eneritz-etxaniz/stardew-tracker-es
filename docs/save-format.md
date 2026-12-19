# Save file format (game version 1.6)

This page explains how a Stardew Valley save file is built, so the app can read it in the browser.
It only lists the parts the app needs. Field names are written exactly as they appear in the file.

Always check a field against a real save file before using it, and keep real save files out of the repository.

## Where the files are

Each farm has its own folder, named `FarmerName_123456789` (the farmer name plus a game ID).

- Windows: `%AppData%\StardewValley\Saves\`
- macOS and Linux: `~/.config/StardewValley/Saves/`

Inside the folder there are a few files:

| File                   | What it is                                                          |
| ---------------------- | ------------------------------------------------------------------- |
| `FarmerName_123456789` | The main save file. No extension. This is the one the user uploads. |
| `SaveGameInfo`         | A short copy of the main farmer, used by the game's load menu.      |
| Files ending in `_old` | The save from the day before, kept as a backup.                     |

## General shape

- The main file is plain XML in UTF-8. It usually comes in one very long line.
- It can be several megabytes, so read it once and keep only what the app needs.
- The root element is `<SaveGame>`.
- Some elements carry an `xsi:type` attribute that says which kind of object they are, for example `xsi:type="Farm"` on a location.
- Lists look like `<achievements><int>1</int><int>5</int></achievements>`.
- Dictionaries look like this:

```xml
<friendshipData>
  <item>
    <key><string>Abigail</string></key>
    <value><Friendship><Points>750</Points></Friendship></value>
  </item>
</friendshipData>
```

## Changes in 1.6 that matter

- Item IDs are strings now, not numbers. Many lists use qualified IDs with the item type in brackets, like `(O)128` for an object.
- Farmhands in a multiplayer save are stored in `<farmhands>` under the root, not inside the cabins.
- Many counters moved into `<stats><Values>`, a dictionary of names and numbers.

A file from an older version can look different. The app should read `gameVersion` first and say so when the version is older than 1.6.

## Root fields

All of these are direct children of `<SaveGame>`.

| Field                 | Meaning                                                          |
| --------------------- | ---------------------------------------------------------------- |
| `player`              | The main farmer. See the farmer fields below.                    |
| `farmhands`           | The other farmers in a multiplayer save. Same shape as `player`. |
| `locations`           | Every place in the world, each one a `GameLocation`.             |
| `gameVersion`         | The game version that wrote the file, like `1.6.15`.             |
| `currentSeason`       | `spring`, `summer`, `fall` or `winter`.                          |
| `dayOfMonth`          | Day of the season, from 1 to 28.                                 |
| `year`                | Year in the game, starting at 1.                                 |
| `whichFarm`           | Farm type as a number. See the table below.                      |
| `uniqueIDForThisGame` | The game ID also used in the folder name.                        |
| `bundleData`          | The Community Center bundles for this save.                      |
| `goldenWalnutsFound`  | Golden walnuts found on Ginger Island.                           |

Farm types in `whichFarm`:

| Value | Farm         |
| ----- | ------------ |
| 0     | Standard     |
| 1     | Riverland    |
| 2     | Forest       |
| 3     | Hill-top     |
| 4     | Wilderness   |
| 5     | Four Corners |
| 6     | Beach        |
| 7     | Meadowlands  |

The Meadowlands farm is added through the game's data, so for value 7 the file also has `whichModFarm` with the farm's ID.

## Farmer fields

These live inside `player` and inside each farmer in `farmhands`.

### Basic data

| Field                 | Meaning                                     |
| --------------------- | ------------------------------------------- |
| `name`                | Farmer name.                                |
| `farmName`            | Farm name, without the word "Farm".         |
| `money`               | Money the farmer has right now.             |
| `totalMoneyEarned`    | Money earned in the whole game.             |
| `millisecondsPlayed`  | Play time in milliseconds.                  |
| `UniqueMultiplayerID` | ID that tells farmers apart in multiplayer. |

### Skills

| Field                                                                                      | Meaning                                                                      |
| ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| `farmingLevel`, `fishingLevel`, `foragingLevel`, `miningLevel`, `combatLevel`, `luckLevel` | Level of each skill, from 0 to 10.                                           |
| `experiencePoints`                                                                         | Six numbers in this order: farming, fishing, foraging, mining, combat, luck. |
| `professions`                                                                              | IDs of the professions the farmer chose.                                     |

Farmer level is `(farming + fishing + foraging + mining + combat + luck) / 2`, using the skill levels.

### Progress

| Field               | Meaning                                                               |
| ------------------- | --------------------------------------------------------------------- |
| `achievements`      | IDs of the achievements already earned.                               |
| `mailReceived`      | Letters and flags. The game uses it to remember many one-time events. |
| `eventsSeen`        | IDs of the events the farmer has seen, including heart events.        |
| `friendshipData`    | Friendship points with each villager. 250 points make one heart.      |
| `cookingRecipes`    | Cooking recipes known.                                                |
| `recipesCooked`     | How many times each dish was cooked.                                  |
| `craftingRecipes`   | Crafting recipes known, with how many times each one was crafted.     |
| `fishCaught`        | Each fish caught, with how many and the biggest size.                 |
| `basicShipped`      | Each item shipped, with how many.                                     |
| `archaeologyFound`  | Artifacts found.                                                      |
| `mineralsFound`     | Minerals found.                                                       |
| `secretNotesSeen`   | IDs of the secret notes and journal scraps read.                      |
| `deepestMineLevel`  | Deepest level reached. Above 120 it counts Skull Cavern levels too.   |
| `maxStamina`        | Max energy. It starts at 270 and each stardrop adds 34.               |
| `houseUpgradeLevel` | House upgrades, from 0 to 3.                                          |
| `spouse`            | Name of the spouse, if there is one.                                  |
| `stats`             | Counters for the whole game, most of them in `<stats><Values>`.       |

## Locations

`locations` holds one `GameLocation` per place. The `name` field says which one it is.

| Location           | What the app can read there                         |
| ------------------ | --------------------------------------------------- |
| `Farm`             | Buildings, animals and the pet.                     |
| `FarmHouse`        | Children, as characters with `xsi:type="Child"`.    |
| `CommunityCenter`  | Bundles done and rooms finished.                    |
| `ArchaeologyHouse` | The museum. `museumPieces` lists the items donated. |

## Credits

Item and character names shown in the app come from the official Spanish wiki, es.stardewvalleywiki.com (CC BY-NC-SA 3.0).
The general layout of the save file is also described on the Stardew Valley Wiki page about saves.
