const test = require("node:test");
const assert = require("node:assert");
const { briefFromTopic } = require("./topic-brief");

const topic = (over = {}) => ({
  id: "1a2b3c4d-aaaa-bbbb-cccc-111122223333",
  title: "Half-term without the scramble",
  angle: "Plan the week in ten minutes",
  why_now: "Christmas is three weeks away",
  keyword: "family planner",
  sources: [
    { title: "Study", url: "https://example.com/a" },
    { title: "Other", url: "https://example.com/b" },
  ],
  channel_notes: { email: "e", blog: "Lead with the checklist", social: "s" },
  ...over,
});

test("format is seasonal when why_now names a season or holiday", () => {
  assert.strictEqual(briefFromTopic(topic()).format, "seasonal");
  assert.strictEqual(briefFromTopic(topic({ why_now: "Due in March" })).format, "seasonal");
});

test("format is from-sam otherwise", () => {
  assert.strictEqual(briefFromTopic(topic({ why_now: "A study out this week" })).format, "from-sam");
});

test("term matches only as a whole word", () => {
  assert.strictEqual(briefFromTopic(topic({ why_now: "Building a long-term habit" })).format, "from-sam");
  assert.strictEqual(briefFromTopic(topic({ why_now: "Hard to determine what works" })).format, "from-sam");
  assert.strictEqual(briefFromTopic(topic({ why_now: "the new term starts" })).format, "seasonal");
});

test("sources are URLs only", () => {
  assert.deepStrictEqual(briefFromTopic(topic()).sources, ["https://example.com/a", "https://example.com/b"]);
});

test("notes carry why-now and the blog angle", () => {
  const { notes } = briefFromTopic(topic());
  assert.strictEqual(notes, "Why now: Christmas is three weeks away. Blog angle: Lead with the checklist");
});

test("id is topic- plus the first 8 characters, and status is todo", () => {
  const b = briefFromTopic(topic());
  assert.strictEqual(b.id, "topic-1a2b3c4d");
  assert.strictEqual(b.status, "todo");
  assert.strictEqual(b.title, "Half-term without the scramble");
  assert.strictEqual(b.angle, "Plan the week in ten minutes");
  assert.strictEqual(b.keyword, "family planner");
});
