import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import type { ZodType } from 'zod';
import { liveSessionFormSchema } from '../src/pages/LiveSessions/schema/liveSession.schema.ts';
import { courseFormSchema } from '../src/pages/Courses/schema/course.schema.ts';
import { loginSchema } from '../src/pages/Login/schema/login.schema.ts';
import { mentorFormSchema } from '../src/pages/Mentors/schema/mentor.schema.ts';
import { organizationFormSchema } from '../src/pages/Organizations/schema/organization.schema.ts';
import {
  inviteStudentSchema,
  updateStatusSchema,
} from '../src/pages/Students/schema/students.schema.ts';
import { loadAppModule } from './appModules.ts';

const { moduleFormSchema, sectionFormSchema } = await loadAppModule(
  '/src/pages/Courses/schema/content.schema.ts'
);

function getInvalidFields(schema: ZodType, value: unknown) {
  const issues = schema.safeParse(value).error?.issues ?? [];
  return [...new Set(issues.map((issue) => issue.path.join('.')))];
}

const course = {
  thumbnailUrl: '',
  mentorId: '1',
  title: 'English Basics',
  description: 'Everyday conversation',
  organizationIds: ['1'],
};

const liveSession = {
  organizationId: '1',
  title: 'Opening class',
  startAt: '2026-08-03T19:00',
  endAt: '2026-08-03T21:00',
  description: 'Meet the mentor',
};

const mentor = {
  avatarUrl: '/avatar.webp',
  firstName: 'Milo',
  lastName: '',
  companyLogoUrl: '/logo.webp',
  title: 'Frontend Engineer',
  expertises: ['React'],
  shortDescription: 'Builds dashboards',
  longDescription: 'A longer story',
};

const video = {
  source: 'youtube_url',
  title: 'Greetings',
  description: 'Say hello',
  assetUrl: 'https://youtu.be/dQw4w9WgXcQ',
};

const invitation = { email: 'mia@example.com', organization: '1', message: '' };
const login = { email: 'admin@example.com', password: 'secret' };

describe('positive: complete forms are accepted', () => {
  const forms: [string, ZodType, unknown][] = [
    ['course', courseFormSchema, course],
    ['live session', liveSessionFormSchema, liveSession],
    ['mentor', mentorFormSchema, mentor],
    ['video lesson', moduleFormSchema, video],
    ['section', sectionFormSchema, { name: 'Week 1' }],
    ['organization', organizationFormSchema, { name: 'Cohort 4' }],
    ['invitation', inviteStudentSchema, invitation],
    ['login', loginSchema, login],
  ];
  for (const [name, schema, value] of forms) {
    test(name, () => assert.deepEqual(schema.parse(value), value));
  }

  test('every student status', () => {
    for (const learningStatus of ['ongoing', 'published', 'unpublished']) {
      assert.equal(updateStatusSchema.safeParse({ learningStatus }).success, true);
    }
  });
});

describe('negative: the field with the problem is reported', () => {
  test('required text that holds only spaces', () => {
    const blank = '   ';
    assert.deepEqual(getInvalidFields(organizationFormSchema, { name: blank }), ['name']);
    assert.deepEqual(getInvalidFields(sectionFormSchema, { name: blank }), ['name']);
    assert.deepEqual(getInvalidFields(courseFormSchema, { ...course, title: blank }), ['title']);
    assert.deepEqual(getInvalidFields(mentorFormSchema, { ...mentor, firstName: blank }), [
      'firstName',
    ]);
  });

  test('a course without a mentor or cohort', () => {
    assert.deepEqual(
      getInvalidFields(courseFormSchema, { ...course, mentorId: '', organizationIds: [] }),
      ['mentorId', 'organizationIds']
    );
  });

  test('a lesson link that is not one YouTube video', () => {
    for (const assetUrl of [
      '',
      'https://example.com/video',
      'https://youtube.com/playlist?list=a',
    ]) {
      assert.deepEqual(getInvalidFields(moduleFormSchema, { ...video, assetUrl }), ['assetUrl']);
    }
  });

  test('a live session that ends before it starts', () => {
    const endAt = '2026-08-03T18:59';
    assert.deepEqual(getInvalidFields(liveSessionFormSchema, { ...liveSession, endAt }), ['endAt']);
  });

  test('an email that cannot receive mail', () => {
    for (const email of ['', 'mia', 'mia@', '@example.com', 'mia @example.com']) {
      assert.deepEqual(getInvalidFields(inviteStudentSchema, { ...invitation, email }), ['email']);
      assert.deepEqual(getInvalidFields(loginSchema, { ...login, email }), ['email']);
    }
  });

  test('an unknown student status', () => {
    assert.deepEqual(getInvalidFields(updateStatusSchema, { learningStatus: 'graduated' }), [
      'learningStatus',
    ]);
  });
});

describe('edge: limits and optional values', () => {
  test('a course accepts 120 and 500 characters, not one more', () => {
    const atLimit = { ...course, title: 'a'.repeat(120), description: 'b'.repeat(500) };
    const overLimit = { ...course, title: 'a'.repeat(121), description: 'b'.repeat(501) };
    assert.deepEqual(getInvalidFields(courseFormSchema, atLimit), []);
    assert.deepEqual(getInvalidFields(courseFormSchema, overLimit), ['title', 'description']);
  });

  test('outer spaces are removed and do not count towards the limit', () => {
    const title = `  ${'a'.repeat(120)}  `;
    assert.equal(courseFormSchema.parse({ ...course, title }).title.length, 120);
  });

  test('a live session cannot end at its start, but can cross midnight', () => {
    const sameTime = { ...liveSession, endAt: liveSession.startAt };
    const overnight = { ...liveSession, startAt: '2026-12-31T23:30', endAt: '2027-01-01T00:30' };
    assert.deepEqual(getInvalidFields(liveSessionFormSchema, sameTime), ['endAt']);
    assert.deepEqual(getInvalidFields(liveSessionFormSchema, overnight), []);
  });

  test('a mentor may have no expertise, but not a blank one', () => {
    assert.deepEqual(getInvalidFields(mentorFormSchema, { ...mentor, expertises: [] }), []);
    assert.deepEqual(
      getInvalidFields(mentorFormSchema, { ...mentor, expertises: ['React', ' '] }),
      ['expertises.1']
    );
  });

  test('a lesson recorded in a live session needs no link', () => {
    const recording = { ...video, source: 'live_session', assetUrl: '' };
    assert.deepEqual(getInvalidFields(moduleFormSchema, recording), []);
  });

  test('a password needs at least six characters', () => {
    assert.deepEqual(getInvalidFields(loginSchema, { ...login, password: '12345' }), ['password']);
    assert.deepEqual(getInvalidFields(loginSchema, { ...login, password: '123456' }), []);
  });
});
