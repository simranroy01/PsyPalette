import { defineWheel } from "./model"

const skill = (label: string, detail: string) => ({ label, children: [{ label: "Explanation", detail }] })

export const dbtWheel = defineWheel({ id: "dbt-skills-wheel", title: "DBT Skills Wheel", centre: ["DBT", "Skills Wheel"], sourcePage: 3,
  startAngle: -90, radii: [100, 244, 350, 480], curvedCategories: true }, [
  { label: "Distress Tolerance", colours: ["#e5b095", "#f0c2a7", "#f5d1ba"], children: [
    skill("TIPP", "Temperature\nIntense Exercise\nPaced Breathing\nProgressive Muscle Relaxation."),
    skill("STOP", "Stop\nTake a step back\nObserve\nProceed mindfully."),
    skill("ACCEPTS", "Activities\nContributing\nComparisons\nEmotions\nPushing away\nThoughts\nSensations"),
    skill("Self-Soothe", "Use your five senses to soothe and calm distress."),
    skill("Radical Acceptance", "Fully accept reality as it is (without fighting it)."),
    skill("IMPROVE", "Imagery\nMeaning\nPrayer\nRelaxation\nOne thing at a time\nVacation\nEncouragement"),
    skill("Turning the Mind", "Repeatedly choose acceptance (over rejection of reality)."),
    skill("Willingness", "Doing what works in the moment without resisting."),
  ] },
  { label: "Emotion Regulation", colours: ["#a8bcb6", "#bdcec9", "#d1dfdb"], children: [
    skill("Managing Extreme Emotions", "Use appropriate crisis-survival strategies when emotions become too intense for regular regulation."),
    skill("Mindfulness of Current Emotions", "Observe, experience, and allow emotions without judgment or avoidance."),
    skill("Problem Solving", "Identify and address situations contributing to unwanted emotions."),
    skill("Check the Facts", "Examine evidence and interpretations to determine whether emotional reactions fit the situation."),
    skill("Opposite Action", "Changing an unhelpful, painful emotion by acting completely opposite to your emotional urge"),
    skill("PLEASE", "Treat Physical iLlness, sleep,\nBalanced Eating,\nAvoid alcohol/substances,\nSleep,\nRegular Exercise"),
    skill("ABC", "Accumulate Positive Emotions\nBuild Mastery\nCope Ahead"),
  ] },
  { label: "Interpersonal Effectiveness", colours: ["#c9a9b0", "#d9bfc5", "#e8d3d6"], children: [
    skill("THINK", "Think from their perspective\nHave empathy\nInterpret kindly\nNotice their efforts\nKindness"),
    skill("Dime Game", "Determining how intensely to ask or say no."),
    skill("Validation", "Communicate that the other person's feelings and experiences make sense."),
    skill("FAST", "Fair\n(No) Apologies\nStick to values\nTruthful"),
    skill("GIVE", "Gentle\nInterested\nValidate\nEasy manner"),
    skill("DEAR MAN", "Describe\nExpress\nAssert\nReinforce\nMindful\nAppear confident\nNegotiate"),
  ] },
  { label: "Mindfulness", colours: ["#c7bba7", "#d7ccbb", "#e8dfd1"], children: [
    skill("Observe", "Notice what is happening (internal & external)."),
    skill("Describe", "Put words to what you observe (facts only)."),
    skill("Participate", "Fully engage in the present moment."),
    skill("One-Mindfully", "Do one thing at a time with full attention."),
    skill("Non-judgmentally", "Notice experiences without judging them."),
    skill("Effectively", "Focus on what works and let go of what doesn't."),
    skill("Wise Mind", "Balance logic (Reasonable Mind) and emotion (Emotional Mind)."),
  ] },
])
