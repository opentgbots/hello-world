/**
 * Runs for every message the owner sends to the bot.
 *
 * The app has already checked who is writing, so only the owner's messages arrive here. When someone becomes
 * the owner, the first message is "/start".
 */

// `sdk` is provided by the place where the bot runs. `api` talks to Telegram, `kv` remembers things.
import { api, kv } from 'sdk';
import { textsFor } from '../lib/language.js';

/**
 * @param {object} message what Telegram sent: https://core.telegram.org/bots/api#message
 */
export default async function (message) {
  const name = message.from.first_name;
  const { greeting, reply } = textsFor(message.from); // in the language of the person's Telegram app

  // Telegram sends "/start" when someone presses the Start button. It isn't counted as a message.
  if (message.text === '/start') {
    await api.sendMessage({ chat_id: message.chat.id, text: greeting(name) });
    return;
  }

  // Add one to the number stored under "messages", and get the new number back. The bot forgets everything
  // else between two messages, so whatever it should remember has to be stored like this.
  const count = await kv.incr('messages');
  await api.sendMessage({ chat_id: message.chat.id, text: reply(name, count) });
}
