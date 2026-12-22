// Introductory and demonstration wording for client review.
export const containerContent = {
  title: "Container Exercise",
  description: "A space to set things aside for now.",
  introduction: "This container offers a space to temporarily set something aside and return to it when you feel ready.",
  writingLabel: "Write a thought, feeling or memory (optional)",
  writingPlaceholder: "Write a fictional or neutral example, or leave the slip blank…",
  demoNotice: "Demonstration only. Use fictional or neutral example text, or leave a slip blank. Avoid personal or patient information.",
  privacy: "Slips stay temporary unless you explicitly save your jar. Unsaved slips are cleared when you finish, restart, leave or reload.",
  saving: "Your saved jar belongs to your account. The saved envelopes are encrypted and remain available until you delete them. Use fictional or neutral examples only.",
  completionNotice: "Your current exercise has ended. Unsaved slips have been cleared. Your saved jar remains in your account.",
  takeaway: "You can set this aside for now and return to it when you're ready.",
} as const

export const paperColours = [
  { id: "pink", label: "Soft pink", value: "#efccca" },
  { id: "lavender", label: "Lavender", value: "#ddd1e8" },
  { id: "sage", label: "Sage green", value: "#d7e3c2" },
  { id: "blue", label: "Pastel blue", value: "#d0e1e8" },
  { id: "peach", label: "Peach", value: "#efcdb8" },
  { id: "butter", label: "Butter yellow", value: "#f1e2b8" },
] as const

export type PaperColour = (typeof paperColours)[number]["id"]
