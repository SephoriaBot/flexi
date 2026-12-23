export type Move = { name: string; cue: string }
const m = (name: string, cue: string): Move => ({ name, cue })

// Each list is 10 one-minute moves. Longer tiers repeat the list.
export const routines = {
  flexibility: [
    m('March in place', 'Warm up gently and swing your arms.'),
    m('Arm and hip circles', 'Big, slow circles in both directions.'),
    m('Cat cow', 'Round and arch your back with your breath.'),
    m('Child’s pose', 'Sink your hips back and reach forward.'),
    m('Low lunge', '30 seconds each side. Tuck your hips under.'),
    m('Downward dog', 'Bend your knees as much as you like.'),
    m('Seated forward fold', 'Hinge from your hips, not your back.'),
    m('Butterfly', 'Sit tall and let your knees relax down.'),
    m('Lying twist', '30 seconds each side. Shoulders stay heavy.'),
    m('Rest and breathe', 'Lie on your back and soften everything.'),
  ],
  splits: [
    m('March in place', 'Warm up gently until you feel warm.'),
    m('Leg swings', 'Hold a wall. 30 seconds each leg.'),
    m('Low lunge', '30 seconds each side. Tuck your hips under.'),
    m('Half split', '30 seconds each side. Flat back, hips over knee.'),
    m('Lizard', '30 seconds each side. Rest on hands or elbows.'),
    m('Supported front split', '30 seconds each side. Use pillows under your hips.'),
    m('Frog', 'Ease your knees apart only as far as is comfy.'),
    m('Wide-leg fold', 'Sit tall, then tip forward a little.'),
    m('Supported middle split', 'Hands in front take your weight.'),
    m('Butterfly', 'Unwind and breathe slowly.'),
  ],
}
export type RoutineName = keyof typeof routines
