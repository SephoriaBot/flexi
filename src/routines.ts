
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
  'Pigeon': '30 seconds each side. Place a pillow under your hip.',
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
  'Knee hugs': 'Bring your knees toward your chest and gently rock side to side.',
  'Ankle circles': 'Make slow circles with each ankle.',
  'Wrist circles': 'Gently circle your wrists in both directions.',
  'Seated side stretch': 'Reach one arm overhead and lean gently to the opposite side.',
  'Supine hamstring stretch': 'Lie on your back and gently extend one leg upward.',
  'Happy baby': 'Hold behind your thighs or feet and relax your hips.',
  'Sphinx pose': 'Rest on your forearms and gently lift your chest.',
  'Standing quad stretch': 'Hold a wall and bring one heel toward your seat.',
  'Seated twist': 'Sit tall and rotate gently without pulling yourself further.',
  'Hip circles': 'Move your hips in slow, comfortable circles.',
  'Knee to chest': 'Bring one knee toward your chest, then switch sides.',
}

const list = (s: string) => s.split(', ')

const warm = list('March in place, Arm and hip circles, Cat cow')
const cool = list('Lying twist, Rest and breathe')

// FLEXIBILITY
// Full-body mobility with a mixture of upper body, back, hips and legs.

const flexBeginner = list(
  'Shoulder opener, Standing side reach, Low lunge, Downward dog, Seated forward fold, Figure four, Puppy pose, Thread the needle, Butterfly, Reclined hamstring stretch, Cobra, Child’s pose, Knee hugs, Ankle circles, Wrist circles, Seated side stretch, Happy baby, Sphinx pose, Standing quad stretch, Seated twist, Hip circles, Knee to chest, Supine hamstring stretch, Standing forward fold, Glute bridge, Side bend, Pigeon, Wide-leg fold',
)

const flexIntermediate = list(
  'Shoulder opener, Standing side reach, Low lunge, Downward dog, Seated forward fold, Figure four, Puppy pose, Thread the needle, Butterfly, Reclined hamstring stretch, Cobra, Child’s pose, Knee hugs, Seated side stretch, Happy baby, Sphinx pose, Standing quad stretch, Seated twist, Hip circles, Supine hamstring stretch, Glute bridge, Side bend, Pigeon, Wide-leg fold, Lizard, Couch stretch, Frog, Half split',
)

const flexAdvanced = list(
  'Shoulder opener, Standing side reach, Low lunge, Downward dog, Seated forward fold, Figure four, Puppy pose, Thread the needle, Butterfly, Reclined hamstring stretch, Cobra, Child’s pose, Happy baby, Sphinx pose, Standing quad stretch, Seated twist, Hip circles, Supine hamstring stretch, Glute bridge, Side bend, Pigeon, Wide-leg fold, Lizard, Couch stretch, Frog, Half split, Supported front split, Supported middle split',
)

// SPLITS BEGINNER
// Foundational hamstring, hip flexor and gentle hip mobility.
// No split positions at this level.

const splitsBeginner = list(
  'Low lunge, Half split, Reclined hamstring stretch, Figure four, Butterfly, Glute bridge, Standing quad stretch, Knee hugs, Hip circles, Supine hamstring stretch, Happy baby, Seated forward fold, Standing forward fold, Ankle circles, Cat cow, Child’s pose, Lying twist, Seated twist, Frog, Wide-leg fold, Knee to chest, Downward dog, Pigeon, Side bend, Leg swings, Sphinx pose, Seated side stretch, Rest and breathe',
)

// SPLITS INTERMEDIATE
// More focused hip flexor, hamstring and inner-thigh work.

const splitsIntermediate = list(
  'Glute bridge, Low lunge, Half split, Couch stretch, Lizard, Reclined hamstring stretch, Butterfly, Frog, Wide-leg fold, Leg swings, Figure four, Pigeon, Downward dog, Seated forward fold, Standing quad stretch, Supine hamstring stretch, Happy baby, Hip circles, Standing forward fold, Seated twist, Child’s pose, Side bend, Supported middle split, Cobra, Knee hugs, Sphinx pose, Thread the needle, Puppy pose',
)

// SPLITS ADVANCED
// Supported front and middle split positions are introduced here.

const splitsAdvanced = list(
  'Leg swings, Glute bridge, Low lunge, Couch stretch, Half split, Lizard, Pigeon, Reclined hamstring stretch, Supported front split, Butterfly, Frog, Wide-leg fold, Supported middle split, Figure four, Downward dog, Supine hamstring stretch, Standing quad stretch, Seated forward fold, Happy baby, Hip circles, Standing forward fold, Seated twist, Side bend, Child’s pose, Cobra, Puppy pose, Thread the needle, Sphinx pose',
)

function buildSession(
  pool: string[],
  minutes: number,
  total: number,
): string[] {
  const room = minutes - warm.length - cool.length

  // Each completed workout advances the rotation.
  // Twelve different starting points create twelve session variations.
  const sessionNumber = ((total % 12) + 12) % 12
  const offset = (sessionNumber * 2) % pool.length

  const selected = Array.from(
    { length: room },
    (_, i) => pool[(offset + i) % pool.length],
  )

  return [...warm, ...selected, ...cool]
}

export function getMoves(
  routine: RoutineName,
  minutes: number,
  total: number,
): Move[] {
  let pool: string[]

  if (routine === 'splits') {
    pool =
      minutes === 10
        ? splitsBeginner
        : minutes === 20
          ? splitsIntermediate
          : splitsAdvanced
  } else {
    pool =
      minutes === 10
        ? flexBeginner
        : minutes === 20
          ? flexIntermediate
          : flexAdvanced
  }

  return buildSession(pool, minutes, total).map(name => ({
    name,
    cue: cues[name],
  }))
}
