let nextId = 1000;

export function createDemoId() {
  nextId += 1;
  return String(nextId);
}
