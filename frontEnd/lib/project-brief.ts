export const briefQuestions = [
  {
    id: "build",
    label: "What do you want to build or change?",
    hint: "One or two sentences about the problem and what a successful first release should let someone do.",
  },
  {
    id: "today",
    label: "How is the work handled today?",
    hint: "Steps, tools, spreadsheets, messages or workarounds — and where it gets slow or error-prone.",
  },
  {
    id: "timeline",
    label: "What is your timeline?",
    hint: "A target date, a rough month or quarter, or “not sure yet”.",
  },
  {
    id: "have",
    label: "What do you already have?",
    hint: "Existing software, data, designs or team — and anything that must carry across.",
  },
] as const;

export type BriefQuestionId = (typeof briefQuestions)[number]["id"];
export type BriefAnswers = Record<BriefQuestionId, string>;

export const emptyBriefAnswers: BriefAnswers = {
  build: "",
  today: "",
  timeline: "",
  have: "",
};

export function buildBriefSummary(answers: BriefAnswers) {
  return briefQuestions
    .filter((question) => answers[question.id].trim())
    .map((question, index) => `${index + 1}. ${question.label}\n${answers[question.id].trim()}`)
    .join("\n\n");
}

export function buildBriefFile(summary: string) {
  return [
    "CLEPSYDRA TECHNOLOGIES",
    "Software project brief",
    "",
    summary.trim(),
    "",
    "Shared from https://www.clepsydratechnologies.com/project-planning",
    "",
  ].join("\n");
}
