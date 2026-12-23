import { defineWheel } from "./model"

const mode = (label: string, belief: string, section: string, detail: string) => ({ label, children: [{ label: "Core Belief", detail: belief, children: [{ label: section, detail }] }] })

const healthyBelief = "“My needs matter, and I can respond to challenges effectively.”"
export const schemaWheel = defineWheel({ id: "schema-modes-wheel", title: "Schema Modes Wheel", centre: ["Schema", "Modes Wheel"], sourcePage: 4,
  startAngle: -135, radii: [87, 190, 285, 382, 480], curvedCategories: true }, [
  { label: "Healthy Modes", colours: ["#f1e3bc", "#f6ebd0", "#f7efdb", "#fbf3e4"], weight: 2, children: [
    mode("Healthy Adult", healthyBelief, "Adaptive Characteristics", "Emotional regulation, self-compassion, realistic thinking, healthy boundaries, balanced decisions, nurturing vulnerable parts, meeting emotional needs appropriately."),
    mode("Happy Child", healthyBelief, "Adaptive Characteristics", "Joy, playfulness, curiosity, spontaneity, creativity, emotional security, authentic self-expression, meaningful connection, enjoyment of life."),
  ] },
  { label: "Child Modes", colours: ["#d8cce2", "#e3daea", "#eae2ec", "#f1e9f0"], weight: 3, children: [
    mode("Vulnerable Child", "“I'm unsafe, alone, and unworthy of love.”", "Emotional Response / Needs", "Fear, sadness, shame, helplessness; seeks safety, reassurance, protection, and connection."),
    mode("Angry Child", "“My needs are ignored, and I'm being treated unfairly.”", "Emotional Experiences & Needs", "Anger, frustration, resentment, protesting unmet needs, emotional outbursts, blaming others, expressing underlying hurt."),
    mode("Impulsive Child", "“I should get what I want immediately.”", "Emotional Experiences & Needs", "Acting on urges, seeking instant gratification, impatience, difficulty delaying rewards, disregarding consequences, low frustration tolerance."),
  ] },
  { label: "Maladaptive Coping Modes", colours: ["#b9d5d2", "#d1e2df", "#e1ece8", "#ecf2ee"], weight: 5, children: [
    mode("Bully and Attack", "“I must overpower others before they can hurt me.”", "Protective Strategies", "Intimidation, threats, hostility, aggressive control, dominating others, attacking perceived threats, concealing vulnerability through aggression."),
    mode("Self-Aggrandizer", "“I must be superior to avoid feeling inferior.”", "Protective Strategies", "Seeking admiration, asserting superiority, entitlement, competitiveness, exaggerating achievements, dismissing others' needs, concealing underlying insecurity."),
    mode("Detached Self-Soother", "“I need to escape these painful feelings.”", "Protective Strategies", "Excessive distraction, repetitive self-soothing, escapist activities, emotional avoidance, seeking comfort through pleasurable or stimulating experiences."),
    mode("Detached Protector", "“If I disconnect emotionally, I cannot be hurt.”", "Protective Strategies", "Emotional numbing, withdrawal, suppressing feelings, avoiding intimacy, maintaining emotional distance, disconnecting from distressing experiences."),
    mode("Compliant Surrenderer", "“If I assert my needs, I will be rejected or punished.”", "Protective Strategies", "People-pleasing, excessive compliance, suppressing personal needs, avoiding confrontation, difficulty setting boundaries, submitting to others' demands."),
  ] },
  { label: "Dysfunctional Parent Mode", colours: ["#ebd5c3", "#f2dfcf", "#f6e7da", "#faeee5"], weight: 2, children: [
    mode("Punitive Parent", "“I'm bad and deserve punishment for my mistakes.”", "Internalized Messages & Demands", "Harsh self-criticism, self-condemnation, blame, shame-inducing judgments, rigid punishment for mistakes, rejection of self-compassion."),
    mode("Demanding Parent", "“I must meet extremely high standards to be acceptable.”", "Internalized Messages & Demands", "Relentless expectations, rigid rules, perfectionistic demands, excessive responsibility, pressure to achieve, criticism of rest and perceived failure."),
  ] },
])
