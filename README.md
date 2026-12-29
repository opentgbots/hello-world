# Hello World

[![Tests](https://github.com/opentgbots/hello-world/actions/workflows/tests.yml/badge.svg)](https://github.com/opentgbots/hello-world/actions/workflows/tests.yml)

The smallest useful [OpenTgBots](https://github.com/opentgbots) bot. It greets its owner by name, counts their
messages, and refuses everyone else. Use it as the template for your own bot.

OpenTgBots is in development, and its phone app doesn't exist yet. Until then, a command installs this bot from a
computer: see [the steps](https://github.com/opentgbots/app/blob/main/docs/INSTALL.md).

## What is in here

| File | What it does |
| --- | --- |
| `bot.json` | Describes the bot: what it stores, which websites it contacts, who can use it |
| `tgcloud/handlers/message.js` | Runs for every message |
| `tgcloud/lib/texts.js` | Everything the bot says |
| `tgcloud/lib/texts-it.js` | The same in Italian |
| `tgcloud/lib/language.js` | Picks the language of the person's Telegram app. Here you add another one |
| `tests/` | Tests that run without Telegram |

It answers in Italian if your Telegram app is set to Italian, and otherwise in English.

The bot never checks who is writing. OpenTgBots does that for every bot, before the bot's own code runs.

## Make your own bot

1. Copy this repo and change `id`, `name` and `description` in `bot.json`.
2. Change the code. The functions in `sdk` are described in
   [Telegram's documentation](https://core.telegram.org/bots/serverless); [the bot
   contract](https://github.com/opentgbots/app/blob/main/shared/contract/CONTRACT.md) says which of them work so far.
3. Run the tests. You need [Node.js](https://nodejs.org) 22.15 or newer, and nothing else:

       npm test

4. Check that the bot follows the contract. With the
   [`app`](https://github.com/opentgbots/app) repo next to this one:

       node ../app/shared/contract/check.mjs .

5. Increase `version` in `bot.json` with every release.

## Licence

MIT. You can do what you like with it, including starting your own bot under another licence.
