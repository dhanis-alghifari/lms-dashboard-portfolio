import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { loadAppModule } from './appModules.ts';

const { ApiError, isNotFound } = await loadAppModule('/src/services/apiError.ts');
const { applyFieldErrors } = await loadAppModule('/src/utils/applyFieldErrors.ts');
const { getLoginErrorMessage } = await loadAppModule(
  '/src/pages/Login/utils/getLoginErrorMessage.ts'
);

function collectFieldErrors(error: unknown, fieldNames: string[]) {
  const shown: Record<string, string> = {};
  const isHandled = applyFieldErrors(
    error,
    fieldNames,
    (name: string, issue: { message: string }) => {
      shown[name] = issue.message;
    }
  );
  return { isHandled, shown };
}

describe('ApiError', () => {
  test('positive: a known status has its own message', () => {
    assert.match(new ApiError(401).message, /sign in again/);
    assert.equal(isNotFound(new ApiError(404)), true);
  });

  test('negative: other failures are not treated as not found', () => {
    assert.equal(isNotFound(new ApiError(403)), false);
    assert.equal(isNotFound(new Error('404')), false);
    assert.equal(isNotFound(null), false);
  });

  test('edge: no connection and an unknown status use the general message', () => {
    for (const status of [0, 418, 500]) {
      assert.match(new ApiError(status).message, /Check your connection/);
    }
  });
});

describe('applyFieldErrors', () => {
  test('positive: the first message is shown under its field', () => {
    const error = new ApiError(400, { title: ['Too long', 'Not unique'], name: ['Required'] });
    assert.deepEqual(collectFieldErrors(error, ['title', 'name']), {
      isHandled: true,
      shown: { title: 'Too long', name: 'Required' },
    });
  });

  test('negative: an error that is not from the API is not handled', () => {
    assert.deepEqual(collectFieldErrors(new Error('Broken'), ['title']), {
      isHandled: false,
      shown: {},
    });
  });

  test('edge: unknown fields and empty lists are not handled', () => {
    const error = new ApiError(400, { secret: ['Hidden'], title: [] });
    assert.deepEqual(collectFieldErrors(error, ['title']), { isHandled: false, shown: {} });
  });
});

describe('getLoginErrorMessage', () => {
  test('positive: each known Firebase error has a clear message', () => {
    const cases = {
      'auth/too-many-requests': /Too many attempts/,
      'auth/network-request-failed': /Check your connection/,
    };
    for (const [code, message] of Object.entries(cases)) {
      assert.match(getLoginErrorMessage(new Error(`Firebase: Error (${code}).`)), message);
    }
  });

  test('negative: the message never says whether the email or the password was wrong', () => {
    const messages = ['auth/wrong-password', 'auth/user-not-found', 'auth/invalid-email'].map(
      (code) => getLoginErrorMessage(new Error(code))
    );
    assert.deepEqual(new Set(messages), new Set(['Incorrect email or password.']));
  });

  test('edge: an unknown error shows no technical details', () => {
    assert.equal(
      getLoginErrorMessage(new Error('internal: key abc')),
      'Sign-in failed. Please try again.'
    );
    assert.equal(getLoginErrorMessage(new Error('')), 'Sign-in failed. Please try again.');
  });
});
