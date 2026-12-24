// File names in /public. They must match exactly, including capital .PNG
const pictures: Record<string, string> = {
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
  'Leg swings': 'legswings',
  'Half split': 'half split',
  'Lizard': 'lizard',
  'Supported front split': 'frontsplitsupported',
  'Frog': 'frog',
  'Wide-leg fold': 'widelegfold',
  'Supported middle split': 'middlesplitsupported',
}

// Download every picture up front so each one is ready when its move starts.
Object.values(pictures).forEach(f => { new Image().src = `/${encodeURIComponent(f)}.PNG` })

export default function Pose({ name }: { name: string }) {
  const file = pictures[name]
  if (!file) return null
  return (
    <img key={file} onError={e => { e.currentTarget.style.display = 'none' }} src={`/${encodeURIComponent(file)}.PNG`} alt={`${name} pose`}
      style={{ display: 'block', margin: '0 auto', maxWidth: '100%', maxHeight: 260, borderRadius: '1rem' }} />
  )
}