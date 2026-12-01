// Turns an approved content topic from the Noa backend into the brief shape
// scripts/generate-blog-post.js drafts from.

const MONTHS = /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/;
// "term" as a whole word: a leading hyphen counts too, so "long-term" isn't seasonal.
const SEASONAL = /half-term|christmas|easter|(?<![\w-])term\b|holiday/i;

function briefFromTopic(topic) {
  const whyNow = topic.why_now ?? "";
  return {
    id: "topic-" + topic.id.slice(0, 8),
    format: MONTHS.test(whyNow) || SEASONAL.test(whyNow) ? "seasonal" : "from-sam",
    title: topic.title,
    angle: topic.angle,
    keyword: topic.keyword,
    sources: (topic.sources ?? []).map((s) => s.url),
    notes: `Why now: ${whyNow}. Blog angle: ${topic.channel_notes?.blog ?? ""}`,
    status: "todo",
  };
}

module.exports = { briefFromTopic };
