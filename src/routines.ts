
export type Move = { name: string; cue: string }
export type RoutineName = 'flexibility' | 'splits'

const cues: Record<string, string> = {
  'March in place': 'Warm up gently and swing your arms.',
  'Arm and hip circles': 'Make slow, comfortable circles in both directions.',
  'Cat cow': 'Round and arch your back slowly with your breath.',
  'Glute bridge': 'Lift your hips, squeeze gently, and lower with control.',
  'Leg swings': 'Hold a wall. Swing gently for 30 seconds each leg.',
  'Standing side reach': 'Reach one arm overhead and lean gently to the opposite side.',
  'Shoulder opener': 'Clasp your hands behind you or hold a towel. Open your chest.',
  'Child’s pose': 'Sink your hips back and reach your arms forward.',
  'Downward dog': 'Press your hips up. Bend your knees as much as you like.',
  'Cobra': 'Lift your chest gently. Keep your elbows soft.',
  'Puppy pose': 'Keep your hips over your knees and let your chest soften down.',
  'Thread the needle': '30 seconds each side. Slide one arm underneath you.',
  'Side bend': '30 seconds each side. Reach up and over without forcing.',
  'Standing forward fold': 'Soften your knees and let your upper body hang.',
  'Low lunge': '30 seconds each side. Keep your front knee comfortable.',
  'Half split': '30 seconds each side. Shift your hips back and straighten your front leg gently.',
  'Lizard': '30 seconds each side. Keep your hands on the floor or use blocks.',
  'Pigeon': '30 seconds each side. Place a pillow under your hip for support.',
  'Couch stretch': '30 seconds each side. Rest your back foot on a couch or cushion.',
  'Reclined hamstring stretch': '30 seconds each side. Loop a towel around your foot.',
  'Figure four': '30 seconds each side. Cross your ankle over your knee while lying down.',
  'Seated forward fold': 'Sit tall and hinge forward from your hips.',
  'Butterfly': 'Bring your feet together and let your knees relax outward.',
  'Frog': 'Ease your knees apart only as far as comfortable.',
  'Wide-leg fold': 'Sit with your legs apart and lean forward gently.',
  'Supported front split': 'Use pillows or blocks under your hips. Never force the position.',
  'Supported middle split': 'Support yourself with your hands or blocks. Stay within a comfortable range.',
  'Lying twist': '30 seconds each side. Let your shoulders stay relaxed.',
  'Rest and breathe': 'Lie on your back and allow your whole body to soften.',
}

const list = (s: string) => s.split(', ')

const warm = list('March in place, Arm and hip circles, Cat cow')
const cool = list('Lying twist, Rest and breathe')

// General flexibility: full-body mobility and balanced stretching.
const flexA = list(
  'Shoulder opener, Standing side reach, Low lunge, Downward dog, Seated forward fold, Figure four',
)

const flexB = list(
  'Puppy pose, Thread the needle, Side bend, Standing forward fold, Butterfly, Reclined hamstring stretch',
)

const flexExtra = list(
  'Cobra, Glute bridge, Child’s pose, Wide-leg fold, Lizard, Pigeon',
)

// Splits: build hip flexor, hamstring, and inner-thigh flexibility.
// No split positions until Advanced.
const splitsBeginner = list(
  'Low lunge, Half split, Reclined hamstring stretch, Figure four, Butterfly',
)

const splitsIntermediate = list(
  'Glute bridge, Low lunge, Half split, Couch stretch, Lizard, Reclined hamstring stretch, Butterfly, Frog, Wide-leg fold',
)

const splitsAdvanced = list(
  'Leg swings, Glute bridge, Low lunge, Couch stretch, Half split, Lizard, Pigeon, Reclined hamstring stretch, Supported front split, Butterfly, Frog, Wide-leg fold, Supported middle split',
)

function fillMoves(main: string[], minutes: number): string[] {
  const room = minutes - warm.length - cool.length
  const selected: string[] = []

  // Cycle through the routine while avoiding back-to-back repeats.
  while (selected.length < room) {
    for (const move of main) {
      if (selected.length >= room) break
      if (selected[selected.length - 1] !== move) {
        selected.push(move)
      }
    }
  }

  return [...warm, ...selected, ...cool]
}

export function getMoves(
  routine: RoutineName,
  minutes: number,
  total: number,
): Move[] {
  let main: string[]

  if (routine === 'splits') {
    main =
      minutes === 10
        ? splitsBeginner
        : minutes === 20
          ? splitsIntermediate
          : splitsAdvanced
  } else {
    const [today, other] =
      total % 2 === 0 ? [flexA, flexB] : [flexB, flexA]

    main =
      minutes === 10
        ? today
        : [...today, ...flexExtra, ...other]
  }

  return fillMoves(main, minutes).map(name => ({
    name,
    cue: cues[name],
  }))
}
