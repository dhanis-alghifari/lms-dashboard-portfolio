import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';
import { build } from 'vite';

const API_HOST = 'api.leak-check.example';
const SECRET_VALUES = {
  VITE_API_BASE_URL: `https://${API_HOST}`,
  VITE_FIREBASE_API_KEY: 'leak-check-key',
  VITE_FIREBASE_AUTH_DOMAIN: 'leak-check-auth-domain',
  VITE_FIREBASE_PROJECT_ID: 'leak-check-project',
  VITE_FIREBASE_STORAGE_BUCKET: 'leak-check-bucket',
  VITE_FIREBASE_MESSAGING_SENDER_ID: 'leak-check-sender',
  VITE_FIREBASE_APP_ID: 'leak-check-app',
  VITE_FIREBASE_MEASUREMENT_ID: 'leak-check-measurement',
};

async function findLeaks(dataSource: string) {
  process.env.VITE_DATA_SOURCE = dataSource;
  const result = await build({ logLevel: 'error', build: { write: false, minify: false } });
  assert.ok('output' in result);
  const text = result.output
    .map((file) => (file.type === 'chunk' ? file.code : Buffer.from(file.source).toString()))
    .join('\n');
  return Object.entries(SECRET_VALUES)
    .filter(([, value]) => text.includes(value))
    .map(([name]) => name);
}

describe('values from the env file in the built app', () => {
  before(() => {
    Object.assign(process.env, SECRET_VALUES);
  });

  test('positive: an API build contains the address and Firebase settings', async () => {
    assert.deepEqual(await findLeaks('api'), Object.keys(SECRET_VALUES));
  });

  test('negative: a demo build contains none of them', async () => {
    assert.deepEqual(await findLeaks(''), []);
  });

  test('edge: a mistyped data source builds the demo without them', async () => {
    assert.deepEqual(await findLeaks('API '), []);
  });
});
