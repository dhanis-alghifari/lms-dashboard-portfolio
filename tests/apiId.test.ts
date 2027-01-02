import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { apiIdSchema, buildApiBody } from '../src/services/apiId.ts';

const LARGE_ID = '9007199254740993';

describe('apiIdSchema', () => {
  test('positive: a whole number written as text is an id', () => {
    assert.equal(apiIdSchema.safeParse('42').success, true);
  });

  for (const value of ['', '0', '-1', '01', '1.5', '1e3', ' 1', 'abc', '1}', 7, null]) {
    test(`negative: refuses ${JSON.stringify(value)}`, () => {
      assert.equal(apiIdSchema.safeParse(value).success, false);
    });
  }

  test('edge: accepts 19 digits and refuses 20', () => {
    assert.equal(apiIdSchema.safeParse('9'.repeat(19)).success, true);
    assert.equal(apiIdSchema.safeParse('9'.repeat(20)).success, false);
  });
});

describe('buildApiBody', () => {
  test('positive: ids are sent as numbers and fields as JSON', () => {
    const body = buildApiBody(
      { title: 'Say "hi"', published: false },
      { mentorId: '3', organizationIds: ['1', '2'] }
    );
    assert.deepEqual(JSON.parse(body), {
      mentorId: 3,
      organizationIds: [1, 2],
      title: 'Say "hi"',
      published: false,
    });
  });

  test('negative: an id that could change the body is refused', () => {
    assert.throws(() => buildApiBody({}, { mentorId: '1,"published":true' }));
    assert.throws(() => buildApiBody({}, { organizationIds: ['1', ''] }));
  });

  test('edge: an id larger than a JavaScript number keeps every digit', () => {
    assert.equal(buildApiBody({}, { mentorId: LARGE_ID }), `{"mentorId":${LARGE_ID}}`);
  });

  test('edge: undefined is left out while null and empty values stay', () => {
    assert.equal(
      buildApiBody({ title: undefined, lastName: null, message: '' }, { organizationIds: [] }),
      '{"organizationIds":[],"lastName":null,"message":""}'
    );
    assert.equal(buildApiBody({}), '{}');
  });
});
