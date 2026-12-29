/** Everything the bot says, in Italian. The names are the same as in texts.js, and language.js picks the right file. */

/** The first message, after pressing Start. */
export const greeting = (name) => `Ciao, ${name}! 👋 Sono il tuo bot personale e rispondo solo a te. Scrivimi qualcosa!`;

/** The answer to every other message. `count` is how many messages the owner has sent so far. */
export const reply = (name, count) =>
  (count === 1 ? `Ciao, ${name}! Questo è il tuo primo messaggio.` : `Ciao di nuovo, ${name}! Questo è il messaggio numero ${count}.`);
