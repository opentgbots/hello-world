/** Tests for the bot. Run them with: npm test */

import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { beforeEach, test } from 'node:test';
import { calls, reset } from './fake-sdk.mjs';

// The bot imports 'sdk', which doesn't exist on this computer. This tells Node to use our stand-in instead.
registerHooks({
  resolve: (name, context, next) => next(name === 'sdk' ? new URL('./fake-sdk.mjs', import.meta.url).href : name, context),
});
// The bot has to be loaded after that, so this can't be a normal import line at the top.
const { default: onMessage } = await import('../tgcloud/handlers/message.js');

beforeEach(reset);

/** Send the bot a message from Ann, and return what it answers. */
async function write(message) {
  await onMessage({ from: { id: 1, first_name: 'Ann' }, chat: { id: 1, type: 'private' }, ...message });
  const { method, parameters } = calls.at(-1);
  assert.equal(method, 'sendMessage');
  assert.equal(parameters.chat_id, 1);
  return parameters.text;
}

test('greets the owner by name', async () => {
  assert.match(await write({ text: '/start' }), /^Hello, Ann!/);
});

test('counts messages, but not /start', async () => {
  await write({ text: '/start' });
  assert.match(await write({ text: 'hi' }), /first message/);
  assert.match(await write({ text: 'hi' }), /number 2/);
});

test('answers messages without text, such as photos and stickers', async () => {
  assert.match(await write({ sticker: {} }), /first message/);
});

test('answers every message exactly once', async () => {
  await write({ text: '/start' });
  await write({ text: 'hi' });
  assert.equal(calls.length, 2);
});
