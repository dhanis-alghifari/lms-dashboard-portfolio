// Above every seeded id. The API contract only allows numeric ids, so UUIDs would be rejected.
let nextId = 1000;

export function createDemoId() {
  nextId += 1;
  return String(nextId);
}
