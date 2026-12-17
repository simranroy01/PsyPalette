// Original reflections for the workspace, grouped for review and editing.
export const welcomeQuotes = [
  // Compassion and kindness
  "Understanding often begins with leaving room for what we do not yet know.",
  "Gentleness can make an honest conversation easier to begin.",
  "Care sometimes sounds like a question asked without hurry.",
  "A person can feel heard before they feel fully understood.",
  "There is kindness in making room for an unfinished sentence.",
  "Some of the most considerate things we do are easy to miss.",
  "An honest limit can be part of a caring relationship.",
  "Compassion can hold a difficult moment without rushing to explain it.",

  // Patience and growth
  "Growth can be quiet and still change what becomes possible.",
  "Some changes are easier to notice afterward than in the moment.",
  "An idea may need time before it becomes something we can use.",
  "What feels familiar now may once have taken considerable effort.",
  "A slower pace can leave more room for noticing what matters.",
  "Learning can look like returning to the same question with a little more understanding.",
  "There is room for uncertainty in a day that still goes somewhere.",
  "Sometimes progress is a familiar task that asks a little less of us.",

  // Acceptance
  "A feeling can tell part of the story without telling all of it.",
  "Two different feelings can belong to the same moment.",
  "Being unsure can be an honest place to begin.",
  "Some experiences take a while to find their words.",
  "A difficult moment deserves the same careful attention as an easy one.",
  "There can be relief in describing something plainly.",
  "An ordinary day can contain both ease and effort.",
  "Clarity can arrive in pieces, with gaps still in between.",

  // Attention and mindfulness
  "A quiet pause can make the details of a moment easier to notice.",
  "An ordinary detail can become memorable when we have time to notice it.",
  "What we notice often changes when we have room to look again.",
  "A familiar place can feel different when we arrive with time to spare.",
  "An afternoon can feel different after a few minutes away from a screen.",
  "A small observation can give a conversation somewhere new to go.",
  "Even a busy day can hold a moment that feels unhurried.",
  "A little quiet can give an unfinished thought room to take shape.",

  // Meaningful connection
  "Shared understanding often grows through ordinary conversations.",
  "A thoughtful question can make space for a more honest answer.",
  "Someone remembering a small detail can make us feel less alone.",
  "Listening closely can change what a conversation has room for.",
  "Connection can begin with something as simple as being expected.",
  "A conversation can feel generous when both people have time to think.",
  "Warmth can come through in the way a goodbye is said.",
  "People sometimes find their words in the company of someone willing to wait.",

  // Self-awareness
  "Naming what feels important can make a complicated day a little clearer.",
  "What takes effort can be as informative as what comes easily.",
  "A familiar reaction can still have something new to tell us.",
  "A change in perspective can begin with a detail we nearly overlooked.",
  "There is value in noticing which moments leave us feeling more like ourselves.",
  "We can become more familiar with a feeling before we know how to respond to it.",
  "The words we choose can reveal what we have been trying to make sense of.",
  "Getting to know ourselves includes noticing what changes from day to day.",

  // Small steps
  "A small beginning can be worthwhile before anyone knows where it leads.",
  "One manageable piece can make a large task feel more tangible.",
  "An ordinary effort can matter even when there is little to show for it yet.",
  "Some days, making space for the next step is meaningful work.",
  "A modest change can make the familiar feel a little more workable.",
  "Small efforts can be easier to recognize when we remember where we began.",
  "A first attempt can give us information we could not get by planning alone.",
  "An unfinished task can still hold evidence of care and attention.",

  // Caring for oneself while supporting others
  "The care we offer others can make room for our own needs too.",
  "A little space between commitments can change how the day feels.",
  "Supporting someone can be meaningful and tiring at the same time.",
  "There is value in remembering what helps us feel settled after a demanding day.",
  "Time for our own thoughts is part of having a life alongside our work.",
  "A quiet end to the day can leave room to reflect on what took effort.",
  "Care can take different forms when energy is limited.",
  "An afternoon can feel more manageable when it leaves space for ordinary needs.",
] as const

export function quoteForLocalDate(date: Date): string {
  // Count local calendar days in UTC to keep daylight saving time out of the index.
  const calendarDay = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000
  const index = ((calendarDay % welcomeQuotes.length) + welcomeQuotes.length) % welcomeQuotes.length
  return welcomeQuotes[index]
}
