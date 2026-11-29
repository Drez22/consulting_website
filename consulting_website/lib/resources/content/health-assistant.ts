import "server-only";

// ── PROTECTED TOOLKIT CONTENT ────────────────────────────────────────────────
// This file is server-only and is imported only by the protected toolkit page,
// so none of it is ever part of a public page, static file or JS bundle.
// Replace every PLACEHOLDER value with your final content.

export const sheetCopyUrl =
  // Google Sheets force-copy link: replace TEMPLATE_ID with your blank, view-only template's id.
  "https://docs.google.com/spreadsheets/d/PLACEHOLDER_TEMPLATE_ID/copy";

export const trackerTabs: { name: string; description: string }[] = [
  { name: "Daily Health", description: "Daily weight, steps, calorie and protein goals vs. actuals, workout goal and completion, and notes." },
  { name: "Nutrition", description: "Each food you eat: calories, protein, and the meal prep batch it came from." },
  { name: "Recipes", description: "Your reusable recipe library with ingredients, servings, calories and protein." },
  { name: "Workouts", description: "Completed workout sessions: date, session ID, workout type and notes." },
  { name: "Goals", description: "Your goals, baseline measurements, targets and target dates." },
  { name: "Food Prepped", description: "Batch-level meal prep inventory: portions prepared, eaten and remaining, plus calories and protein per portion." },
  { name: "Weekly Summary", description: "Automatic weekly reporting and progress against your goals." },
];

export const setupSteps: { title: string; body: string }[] = [
  { title: "Make your own copy of the tracker", body: "Open the template link above, choose Make a copy, and save it to your own Google Drive. Keep your copy private." },
  { title: "Connect your Google Drive to ChatGPT", body: "PLACEHOLDER: add your step-by-step instructions (and screenshots) for connecting Google Drive to ChatGPT." },
  { title: "Build your health context file", body: "PLACEHOLDER: explain how to run the Personal Health Context Builder prompt and where to save the result." },
  { title: "Add the Master Health Assistant instructions", body: "PLACEHOLDER: explain where to paste the Master Health Assistant Instructions." },
  { title: "Set your goals", body: "PLACEHOLDER: explain how to use the Goal Setting prompt and what ends up on the Goals tab." },
  { title: "Plan your first week", body: "PLACEHOLDER: explain how to use the Weekly Planning prompt." },
];

export const prompts: { id: string; title: string; when: string; text: string }[] = [
  { id: "context-builder", title: "Personal Health Context Builder", when: "Use this first. It builds the background file your assistant relies on.", text: "PLACEHOLDER: Personal Health Context Builder prompt goes here." },
  { id: "master-instructions", title: "Master Health Assistant Instructions", when: "Paste this once to set up how your assistant behaves.", text: "PLACEHOLDER: Master Health Assistant Instructions go here." },
  { id: "goal-setting", title: "Goal Setting", when: "Use this to turn what you want into clear, measurable goals.", text: "PLACEHOLDER: Goal Setting prompt goes here." },
  { id: "weekly-planning", title: "Weekly Planning", when: "Use this at the start of each week to plan workouts and nutrition.", text: "PLACEHOLDER: Weekly Planning prompt goes here." },
  { id: "recipe-library", title: "Recipe Library Builder", when: "Use this to build up a library of recipes you actually cook.", text: "PLACEHOLDER: Recipe Library Builder prompt goes here." },
  { id: "weekly-review", title: "Weekly Review", when: "Use this at the end of each week to review progress and adjust.", text: "PLACEHOLDER: Weekly Review prompt goes here." },
];

export const examples: { you: string; assistant: string }[] = [
  { you: "PLACEHOLDER: an example of something you'd say to log a meal.", assistant: "PLACEHOLDER: what the assistant does with it." },
  { you: "PLACEHOLDER: an example of logging a workout.", assistant: "PLACEHOLDER: what the assistant does with it." },
  { you: "PLACEHOLDER: an example of asking what's left to eat or hit today.", assistant: "PLACEHOLDER: what the assistant answers." },
  { you: "PLACEHOLDER: an example of asking how the week is going.", assistant: "PLACEHOLDER: what the assistant answers." },
];

// Set `youtubeId` (the part after v= in a YouTube link) to show a video.
export const videos: { title: string; youtubeId: string | null }[] = [
  { title: "Walkthrough 1: PLACEHOLDER", youtubeId: null },
  { title: "Walkthrough 2: PLACEHOLDER", youtubeId: null },
];
