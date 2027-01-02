import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import * as z from 'zod';
import { loadAppModule } from './appModules.ts';

const { demoClient } = await loadAppModule('/src/services/demo/demoClient.ts');

const listSchema = z.object({
  data: z.array(z.looseObject({ id: z.string() })),
  meta: z.object({ total: z.number() }),
});

async function list(path: string) {
  return listSchema.parse(await demoClient.get(path));
}

function send(method: 'post' | 'patch', path: string, body: unknown): Promise<void> {
  return demoClient[method](path, JSON.stringify(body));
}

const organizations = '/v1/organizations';

describe('positive: a visitor can change the demo data', () => {
  test('a new organization can be found, renamed and deleted', async () => {
    await send('post', organizations, { name: 'Evening class' });
    const [created] = (await list(`${organizations}?query=evening`)).data;
    assert.equal(created.name, 'Evening class');

    await send('patch', `${organizations}/${created.id}`, { name: 'Night class' });
    assert.equal((await list(`${organizations}?query=night`)).data[0].id, created.id);

    await demoClient.delete(`${organizations}/${created.id}`);
    assert.equal((await list(`${organizations}?query=night`)).meta.total, 0);
  });

  test('a student status is saved', async () => {
    const [student] = (await list('/v1/students')).data;
    await send('patch', `/v1/students/${student.id}`, { learningStatus: 'unpublished' });
    const saved = (await list('/v1/students')).data.find(({ id }) => id === student.id);
    assert.equal(saved?.learningStatus, 'unpublished');
  });

  test('an invitation is listed and can be revoked', async () => {
    const path = '/v1/student-invitations';
    await send('post', path, { email: 'New.Student@example.com', organizationId: 1 });
    const [invitation] = (await list(`${path}?query=new.student`)).data;
    assert.equal(invitation.email, 'new.student@example.com');

    await demoClient.post(`${path}/${invitation.id}/revoke`);
    assert.equal((await list(`${path}?query=new.student`)).meta.total, 0);
  });
});

describe('negative: a wrong request fails like the API', () => {
  test('an unknown record or address is not found', async () => {
    await assert.rejects(demoClient.get('/v1/courses/999999'), { statusCode: 404 });
    await assert.rejects(demoClient.get('/v1/unknown'), { statusCode: 404 });
    await assert.rejects(demoClient.delete(`${organizations}/999999`), { statusCode: 404 });
  });

  test('a taken name or email is a conflict', async () => {
    const [organization] = (await list(organizations)).data;
    const [student] = (await list('/v1/students')).data;
    const name = String(organization.name).toUpperCase();
    await assert.rejects(send('post', organizations, { name }), { statusCode: 409 });
    await assert.rejects(
      send('post', '/v1/student-invitations', { email: student.email, organizationId: 1 }),
      { statusCode: 409 }
    );
  });

  test('a missing field is named and nothing is saved', async () => {
    const before = (await list(organizations)).meta.total;
    await assert.rejects(send('post', organizations, { name: '  ' }), {
      statusCode: 400,
      fieldErrors: { name: ['Organization name is required'] },
    });
    assert.equal((await list(organizations)).meta.total, before);
  });

  test('assignments cannot be listed without a cohort', async () => {
    await assert.rejects(demoClient.get('/v1/assignments'), { statusCode: 400 });
  });
});

describe('edge: limits of the demo data', () => {
  test('pages do not overlap and a page past the end is empty', async () => {
    const first = await list('/v1/students?offset=0&limit=10');
    const second = await list('/v1/students?offset=10&limit=10');
    const firstIds = new Set(first.data.map(({ id }) => id));
    assert.equal(firstIds.size, 10);
    assert.ok(second.data.every(({ id }) => !firstIds.has(id)));

    const past = await list(`/v1/students?offset=${first.meta.total}&limit=10`);
    assert.deepEqual(past, { data: [], meta: { total: first.meta.total } });
  });

  test('a search ignores capitals and outer spaces', async () => {
    const plain = await list(`${organizations}?query=cohort`);
    const spaced = await list(`${organizations}?query=%20COHORT%20`);
    assert.ok(plain.meta.total > 0);
    assert.deepEqual(spaced, plain);
  });

  test('an organization can keep its own name when it is saved again', async () => {
    const [organization] = (await list(organizations)).data;
    await send('patch', `${organizations}/${organization.id}`, { name: organization.name });
  });

  test('changing a response does not change the stored data', async () => {
    const response = await list(organizations);
    const name = response.data[0].name;
    response.data[0].name = 'Changed outside';
    assert.equal((await list(organizations)).data[0].name, name);
  });

  test('a section can move to the last position, not past it', async () => {
    const path = '/v1/courses/4/sections';
    const sectionsSchema = z.object({ data: z.array(z.object({ name: z.string() })) });
    const getNames = async () =>
      sectionsSchema.parse(await demoClient.get(path)).data.map(({ name }) => name);

    const [first, second] = await getNames();
    await send('post', `${path}/1/move`, { position: 2 });
    assert.deepEqual(await getNames(), [second, first]);
    for (const position of [0, 3, 1.5]) {
      await assert.rejects(send('post', `${path}/1/move`, { position }), { statusCode: 400 });
    }
    assert.deepEqual(await getNames(), [second, first]);
  });
});
