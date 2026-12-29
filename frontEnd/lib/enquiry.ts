export const enquiryIntents = {
  build: "Build something new",
  improve: "Improve existing software",
  demo: "Explore an ORVOPS demo",
  unsure: "Help me choose",
} as const;

export type EnquiryIntent = keyof typeof enquiryIntents;

export const orvopsDemoUrl = "https://www.orvops.com/demo";
