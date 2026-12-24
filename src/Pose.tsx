
import { useEffect, useState } from 'react'

const pictures: Record<string, string> = {
  // Existing illustrations
  'March in place': 'march',
  'Glute bridge': 'glutebridge',
  'Cobra': 'cobra',
  'Puppy pose': 'puppy',
  'Thread the needle': 'threadneedle',
  'Side bend': 'sidebend',
  'Standing forward fold': 'standingfold',
  'Pigeon': 'pigeon',
  'Couch stretch': 'couch',
  'Reclined hamstring stretch': 'hamstring',
  'Figure four': 'figurefour',
  'Arm and hip circles': 'circles',
  'Cat cow': 'catcow',
  'Child’s pose': 'childspose',
  'Low lunge': 'lowlunge',
  'Downward dog': 'downwarddog',
  'Seated forward fold': 'forwardfold',
  'Butterfly': 'butterfly',
  'Lying twist': 'lyingtwist',
  'Rest and breathe': 'rest',
  'Half split': 'half split',
  'Lizard': 'lizard',
  'Leg swings': 'legswings',
  'Frog': 'frog',
  'Wide-leg fold': 'widelegfold',
  'Supported front split': 'frontsplitsupported',
  'Supported middle split': 'middlesplitsupported',

  // New illustrations
  'Standing side reach': 'standingsidereach',
  'Shoulder opener': 'shoulderopener',
  'Ankle circles': 'anklecircles',
  'Wrist circles': 'wristcircles',
  'Seated side stretch': 'seatedsidestretch',
  'Happy baby': 'happybaby',
  'Sphinx pose': 'sphinx',
  'Standing quad stretch': 'standingquad',
  'Seated twist': 'seatedtwist',
  'Hip circles': 'hipcircles',
  'Knee to chest': 'kneetochest',
  'Supine hamstring stretch': 'supinehamstring',
}

export default function Pose({ name }: { name: string }) {
  const file = pictures[name]
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [name])

  if (!file || failed) return null

  return (
    <img
      key={file}
      src={`/${encodeURIComponent(file)}.PNG`}
      alt={`${name} pose`}
      onError={() => setFailed(true)}
      style={{
        display: 'block',
        margin: '0 auto',
        maxWidth: '100%',
        maxHeight: 260,
        borderRadius: '1rem',
      }}
    />
  )
}
