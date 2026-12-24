export type Move = { name: string; cue: string }
export type RoutineName = 'flexibility' | 'splits'

const cues: Record<string, string> = {
  'March in place': 'Warm up gently and swing your arms.',
  'Arm and hip circles': 'Big, slow circles in both directions.',
  'Leg swings': 'Hold a wall. 30 seconds each leg.',
  'Glute bridge': 'Lift and lower your hips slowly.',
  'Cat cow': 'Round and arch your back with your breath.',
  'Child’s pose': 'Sink your hips back and reach forward.',
  'Downward dog': 'Bend your knees as much as you like.',
  'Cobra': 'Lift your chest gently. Elbows can stay bent.',
  'Puppy pose': 'Hips over knees, chest melting down.',
  'Thread the needle': '30 seconds each side. Slide one arm under.',
  'Side bend': '30 seconds each side. Reach up and over.',
  'Standing forward fold': 'Soft knees. Let your head hang.',
  'Low lunge': '30 seconds each side. Tuck your hips under.',
  'Half split': '30 seconds each side. Only go as far as is comfy.',
  'Lizard': '30 seconds each side. Rest on hands or elbows.',
  'Pigeon': '30 seconds each side. Put a pillow under your hip.',
  'Couch stretch': '30 seconds each side. Back foot up on a couch.',
  'Reclined hamstring stretch': '30 seconds each side. Loop a towel round your foot.',
  'Figure four': '30 seconds each side. Ankle over knee, lying down.',
  'Seated forward fold': 'Hinge from your hips, not your back.',
  'Butterfly': 'Sit tall and let your knees relax down.',
  'Frog': 'Ease your knees apart only as far as is comfy.',
  'Wide-leg fold': 'Sit tall, then tip forward a little.',
  'Supported front split': '30 seconds each side. Pillows under your hips.',
  'Supported middle split': 'Hands in front take your weight.',
  'Lying twist': '30 seconds each side. Shoulders stay heavy.',
  'Rest and breathe': 'Lie on your back and soften everything.',
}

const list = (s: string) => s.split(', ')
const warm = list('March in place, Arm and hip circles, Cat cow')
const cool = list('Lying twist, Rest and breathe')

// One minute per move. Flexibility alternates between day A and day B.
const flexA = list('Child’s pose, Low lunge, Downward dog, Seated forward fold, Butterfly')
const flexB = list('Puppy pose, Thread the needle, Side bend, Standing forward fold, Figure four')
const flexMore = list('Cobra, Lizard, Couch stretch, Pigeon, Wide-leg fold')

// Splits build up by tier. No split positions until Advanced.
const beginner = list('Low lunge, Half split, Reclined hamstring stretch, Butterfly, Figure four')
const middle = list('Leg swings, Glute bridge, Low lunge, Half split, Couch stretch, Lizard, Pigeon, Frog, Wide-leg fold')
const advanced = list('Leg swings, Glute bridge, Low lunge, Couch stretch, Half split, Lizard, Pigeon, Supported front split, Butterfly, Frog, Wide-leg fold, Supported middle split')

export function getMoves(routine: RoutineName, minutes: number, total: number): Move[] {
  let main: string[]
  if (routine === 'splits') {
    main = minutes === 10 ? beginner : minutes === 20 ? middle : advanced
  } else {
    const [today, other] = total % 2 === 0 ? [flexA, flexB] : [flexB, flexA]
    main = minutes === 10 ? today : [...today, ...flexMore, ...other]
  }
  // Repeat the main block until the session is full.
  const room = minutes - warm.length - cool.length
  const middleMoves = Array.from({ length: room }, (_, i) => main[i % main.length])
  return [...warm, ...middleMoves, ...cool].map(name => ({ name, cue: cues[name] }))
}