export const leavesContent = {
  title: "Leaves on a Stream",
  description: "Observe thoughts as they float downstream.",
  introduction: "Place a thought on a leaf and watch it float along the stream. You can notice the thought without judging it or trying to change it.",
  thoughtLabel: "A thought to place on a leaf",
  editorHint: "Write a thought as it comes to mind. You can leave it in your own words.",
  during: "Notice the thought as the leaf moves downstream. There’s no need to judge, challenge, or get rid of it.",
  beforeWriting: "Choose a leaf to notice a thought and put it into words.",
  onRelease: "Letting the leaf drift represents watching a thought pass at its own pace.",
  releaseLabel: "Release leaf",
  privacy: "Thoughts stay on this screen and clear when you restart, finish, or leave.",
  takeaway: "You can notice your thoughts without getting caught up in them.",
} as const

export const tugContent = {
  title: "Tug of War with a Monster",
  description: "See what changes when you drop the rope.",
  introduction: "The monster represents difficult thoughts, fears or feelings. The rope represents struggling with them. Explore what happens when the character puts the rope down while the monster is still there.",
  during: "As the frog pulls harder, the monster pulls back. You can drop the rope whenever you choose.",
  pulling: "Pulling the rope portrays putting more effort into struggling with a difficult thought or feeling.",
  takeaway: "You don't have to win the struggle to move towards what matters.",
  afterDrop: "The monster is still there, but the struggle has stopped. Difficult thoughts or feelings don’t have to disappear for you to do something that matters to you.",
  demo: {
    id: "water-flower",
    action: "Water the flower",
    feedback: "The character waters the flower while the monster stays nearby.",
    meaning: "Watering the flower represents choosing to do something that matters to you, even while a difficult thought or feeling is still present.",
  },
} as const

export const busContent = {
  title: "Passengers on the Bus",
  description: "Drive with thoughts and feelings on board.",
  introduction: "Imagine a bus travelling in the direction you want to take in life. You are the driver, and the passengers represent difficult thoughts, feelings and fears. Explore how you can respond to the passengers as you travel.",
  passengers: ["What if you fail?", "You're not good enough", "Turn around!"],
  argue: "Argue with the passengers",
  continue: "Continue driving",
  driving: "The driver is paying attention to the road. The passengers are still on the bus.",
  stopped: "The driver's attention has shifted to the passengers and the bus comes to a stop.",
  takeaway: "Difficult thoughts and feelings don't have to determine the direction we take in life.",
} as const

export const anchorContent = {
  title: "Dropping Anchor",
  description: "Explore reconnecting with the present through three ACE steps.",
  // Introductory wording for client review, based on the supplied metaphor.
  introduction: "Imagine sitting in a boat surrounded by waves that represent difficult thoughts and feelings. Explore three guided steps for reconnecting with the present moment while the waves remain.",
  // Opening panel wording for client review, based on the supplied metaphor.
  opening: "The boat represents you, the waves represent thoughts and feelings, and the anchor represents reconnecting with the present moment.",
  drop: "Drop the anchor",
  steps: [
    { id: "acknowledge", letter: "A", title: "Acknowledge", instruction: "Notice the thoughts, feelings and sensations that are present." },
    { id: "connect", letter: "C", title: "Connect", instruction: "Notice your feet, gently move your hands and become aware of your posture." },
    { id: "engage", letter: "E", title: "Engage", instruction: "Notice your surroundings and reconnect with what you are doing." },
  ],
  takeaway: "You can't always control the waves, but you can reconnect with the present moment.",
} as const

export const quicksandContent = {
  title: "Quicksand",
  description: "Explore a different relationship with uncomfortable thoughts and feelings.",
  // Introductory and contextual wording based on the supplied metaphor, for client review.
  introduction: "A fox walking along a peaceful woodland path unexpectedly steps into quicksand. Explore two responses in this symbolic story about uncomfortable thoughts and feelings.",
  context: "Quicksand represents difficult internal experiences. Struggling represents our attempts to escape or control them.",
  observe: "Watch the fox as it walks along the peaceful path.",
  encounter: "Startled by the quicksand, the fox instinctively tries to pull away. Explore either response.",
  struggling: "The fox struggles harder, sinks deeper and grows tired. The effort is adding to the struggle.",
  settled: "The fox settles into a stable resting pose. The struggle has eased, while the quicksand remains present.",
  struggle: "Struggle harder",
  stop: "Stop struggling",
  takeaway: "Constantly fighting uncomfortable thoughts and feelings can sometimes make the struggle worse.",
} as const

export const unwelcomeGuestContent = {
  title: "The Unwelcome Guest",
  description: "Explore making room for uncomfortable feelings while doing what matters.",
  // Introductory and contextual wording based on the supplied metaphor, for client review.
  introduction: "A cat is enjoying a small gathering with friends when an unexpected guest arrives. The guest symbolizes uncomfortable thoughts and feelings. Explore two ways the host responds.",
  context: "The guest symbolizes uncomfortable thoughts and feelings. The party represents meaningful experiences. Personal boundaries with people still matter.",
  opening: "The cat and its friends are enjoying their gathering.",
  knock: "Someone knocks. The cat goes to see who is at the door.",
  arrival: "An unexpected guest is waiting outside. Explore either response.",
  keep: "Keep the guest out",
  allow: "Allow the guest inside",
  doorway: "The scene shifts back to the doorway while the party continues.",
  keeping: "The host stays occupied at the doorway while its friends continue enjoying the party.",
  entering: "The host steps aside and the unexpected guest enters the room.",
  returning: "The guest settles on a cushion, and the host turns back towards its friends.",
  allowing: "The guest settles quietly inside. The host returns to its friends and continues enjoying the gathering.",
  takeaway: "We can continue doing things that matter to us even when uncomfortable feelings are present.",
} as const

export const fingerTrapContent = {
  title: "Chinese Finger Trap",
  description: "Explore how changing our approach can change the struggle.",
  // Introductory and contextual wording based on the supplied metaphor, for client review.
  introduction: "This illustrated finger trap symbolizes how struggling against uncomfortable thoughts and feelings can sometimes intensify the struggle. Explore two different responses in this fully digital metaphor.",
  context: "The weave represents our struggle with uncomfortable thoughts and feelings.",
  neutral: "Choose either response to see how the illustrated weave changes.",
  pull: "Pull apart",
  together: "Move fingers together",
  tighter: "The weave tightens. Fighting discomfort can sometimes intensify the struggle.",
  looser: "The weave loosens. Changing our response can create flexibility while discomfort is still present.",
  released: "The illustrated hands are free. The weave remains present, symbolizing a change in our relationship with discomfort.",
  takeaway: "Trying harder to escape discomfort can sometimes intensify the struggle. Changing our approach can help.",
} as const

export const chessboardContent = {
  title: "The Chessboard",
  description: "Discover a different perspective on your thoughts and feelings.",
  // Introductory and stage-specific wording based on the supplied metaphor, for client review.
  introduction: "Imagine that the light and dark chess pieces represent different thoughts, feelings and internal experiences. Watch how the pieces move and explore a different perspective on the board that holds them.",
  notice: "Notice the pieces",
  observing: "Watch the different pieces move. Each represents a thought, feeling or internal experience.",
  reflect: "Consider a different perspective",
  question: "What if you are not the chess pieces, but the chessboard itself?",
  reveal: "See the bigger picture",
  revealing: "Notice what comes into view as the perspective expands.",
  steady: "Observe the board",
  steadyDescription: "The pieces continue moving, while the board remains steady beneath them. There is room for every experience.",
  takeaway: "You are more than the thoughts and feelings you experience.",
} as const
