/** Everything the bot says. Keeping the texts in one file makes them easy to change or translate. */

/** The first message, after pressing Start. */
export const greeting = (name) => `Hello, ${name}! 👋 I'm your own bot, and I answer only you. Write me something!`;

/** The answer to every other message. `count` is how many messages the owner has sent so far. */
export const reply = (name, count) =>
  (count === 1 ? `Hello, ${name}! This is your first message.` : `Hello again, ${name}! This is message number ${count}.`);
