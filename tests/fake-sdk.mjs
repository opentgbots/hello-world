/**
 * A stand-in for `sdk`, so that the bot can be tested on your computer without Telegram.
 *
 * `api` writes down every call instead of making it, and `kv` keeps its values in memory. It has only the
 * functions this bot uses. If your bot uses more, add them here.
 */

/** Every call to Telegram, for example { method: 'sendMessage', parameters: { chat_id: 1, text: 'hi' } }. */
export const calls = [];

const values = new Map();

/** Forget everything. Call this before each test. */
export function reset() {
  calls.length = 0;
  values.clear();
}

// A Proxy makes up its properties on request, so api.anything(…) works and is written down.
export const api = new Proxy({}, {
  get: (_, method) => async (parameters) => {
    calls.push({ method, parameters });
    return {};
  },
});

export const kv = {
  async get(key) {
    return values.get(key) ?? null;
  },
  async set(key, value) {
    values.set(key, value);
  },
  async incr(key, delta = 1) {
    values.set(key, (values.get(key) ?? 0) + delta);
    return values.get(key);
  },
};
