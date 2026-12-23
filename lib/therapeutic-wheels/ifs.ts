import { defineWheel } from "./model"

const part = (label: string, detail: string) => ({ label, children: [{ label: "Inner dialogue", detail }] })

export const ifsWheel = defineWheel({ id: "ifs-parts-mapping-wheel", title: "IFS Parts Mapping Wheel", centre: ["IFS", "Parts Mapping"], sourcePage: 1,
  startAngle: -120, radii: [90, 175, 280, 480], curvedCategories: true }, [
  { label: "Managers", colours: ["#b7ccda", "#d3e2eb", "#e0eaf0"], children: [
    part("Perfectionist", "If everything is perfect, nobody can criticize me."),
    part("Inner Critic", "If I criticize myself first, I can avoid mistakes."),
    part("People Pleaser", "If I keep everyone happy, they won't reject me."),
    part("Controller", "If I stay in control, nothing unexpected can hurt me."),
    part("Overachiever", "If I keep achieving, I'll finally feel worthy."),
    part("Caretaker", "If I care for everyone, I'll remain needed."),
    part("Planner", "If I prepare for everything, I won't be caught off guard."),
    part("Hypervigilant", "If I stay alert, I can notice danger early."),
    part("Intellectualizer", "If I analyze my feelings, I won't have to feel them."),
    part("Avoidant Protector", "If I don't take risks, I can avoid rejection."),
  ] },
  { label: "Firefighters", colours: ["#b5d6d3", "#cce3df", "#dcece9"], children: [
    part("Numbing Part", "These feelings are too painful. I need to shut them off."),
    part("Distractor", "If I stay busy, I won't have to face what's hurting."),
    part("Impulsive Part", "I need relief right now, even if I regret it later."),
    part("Escapist", "If I get away, maybe the pain will stop."),
    part("Angry Defender", "If I push people away, they can't hurt me."),
    part("Compulsive Part", "If I repeat this behavior, the discomfort might go away."),
    part("Shutdown Part", "Everything is overwhelming. I need to disconnect."),
    part("Reassurance Seeker", "I need someone to tell me I'm safe before I can relax."),
    part("Comfort Seeker", "I need something soothing to get through this feeling."),
    part("Risk Taker", "I need something intense to escape what I'm feeling."),
  ] },
  { label: "Exiles", colours: ["#ded8ad", "#e9e3c6", "#f1edda"], children: [
    part("Rejected Part", "Nobody really wants me. I always end up excluded."),
    part("Abandoned Part", "People I love eventually leave. I'll be alone again."),
    part("Ashamed Part", "There is something fundamentally wrong with me."),
    part("Lonely Part", "Nobody truly understands what I'm going through."),
    part("Frightened Part", "The world feels unsafe. Who will protect me?"),
    part("Unloveable Part", "If people knew the real me, they wouldn't love me."),
    part("Wounded Child", "I needed protection, but nobody was there."),
    part("Powerless Part", "Nothing I do makes a difference. I have no control."),
    part("Grieving Part", "I still carry the sadness of what I've lost."),
    part("Invisible Part", "My feelings and needs don't matter to anyone."),
  ] },
])
