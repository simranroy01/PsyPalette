import type { IllustrationTone } from "@/components/ui/illustration"

export type EmotionWord = {
  id: string
  label: string
}

export type RelatedEmotion = EmotionWord & { words: readonly EmotionWord[] }

export type PrimaryEmotion = EmotionWord & {
  tone: IllustrationTone | "peach"
  character: { src: string; width: number; height: number }
  related: readonly RelatedEmotion[]
}

const word = (id: string, label = id[0].toUpperCase() + id.slice(1)): EmotionWord => ({ id, label })
const related = (id: string, ...words: EmotionWord[]): RelatedEmotion => ({ ...word(id), words })

// A replaceable subset of the standalone prototype's vocabulary.
// The hierarchy and labels are demonstration content pending client approval.
export const emotions: readonly PrimaryEmotion[] = [
  {
    ...word("joy"),
    tone: "butter",
    character: { src: "/activity-animation.webp", width: 400, height: 400 },
    related: [
      related("content", word("peaceful"), word("satisfied"), word("relaxed")),
      related("excited", word("eager"), word("playful"), word("energised")),
      related("proud", word("accomplished"), word("capable"), word("confident")),
    ],
  },
  {
    ...word("sadness"),
    tone: "blue",
    character: { src: "/emotion-sadness.webp", width: 360, height: 360 },
    related: [
      related("lonely", word("left-out", "Left out"), word("unseen"), word("isolated")),
      related("grieving", word("bereaved"), word("heartbroken"), word("longing")),
      related("disappointed", word("let-down", "Let down"), word("discouraged"), word("unfulfilled")),
    ],
  },
  {
    ...word("fear"),
    tone: "lavender",
    character: { src: "/emotion-fear.webp", width: 360, height: 360 },
    related: [
      related("anxious", word("worried"), word("overwhelmed"), word("uneasy")),
      related("insecure", word("inadequate"), word("self-conscious", "Self-conscious"), word("uncertain")),
      related("threatened", word("alarmed"), word("exposed"), word("vulnerable")),
    ],
  },
  {
    ...word("anger"),
    tone: "blush",
    character: { src: "/emotion-anger.webp", width: 360, height: 360 },
    related: [
      related("frustrated", word("impatient"), word("irritated"), word("blocked")),
      related("resentful", word("bitter"), word("wronged"), word("unappreciated")),
      related("hurt", word("betrayed"), word("dismissed"), word("rejected")),
    ],
  },
  {
    ...word("disgust"),
    tone: "sage",
    character: { src: "/emotion-disgust.webp", width: 360, height: 360 },
    related: [
      related("repelled", word("averse"), word("repulsed"), word("sickened")),
      related("disapproving", word("offended"), word("disturbed"), word("appalled")),
      related("distaste", word("uninterested"), word("put-off", "Put off"), word("displeased")),
    ],
  },
  {
    ...word("surprise"),
    tone: "peach",
    character: { src: "/emotion-surprise.webp", width: 360, height: 360 },
    related: [
      related("amazed", word("awestruck"), word("delighted"), word("impressed")),
      related("confused", word("puzzled"), word("perplexed"), word("bewildered")),
      related("startled", word("shocked"), word("taken-aback", "Taken aback"), word("alarmed")),
    ],
  },
]
