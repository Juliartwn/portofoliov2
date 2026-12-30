import monkeyAngry from '../../assets/monkey-angry.png'
import monkeyChill from '../../assets/monkey-chill.png'
import monkeyJump from '../../assets/monkey-jump.png'
import monkeyLaptop from '../../assets/monkey-laptop.png'
import monkeyPeek from '../../assets/monkey-peek.png'
import monkeyPeekUp from '../../assets/monkey-peek-up.png'
import monkeyProud from '../../assets/monkey-proud.png'
import monkeyShield from '../../assets/monkey-shield.png'
import monkeyThink from '../../assets/monkey-think.png'

export type MonkeyPose =
  | 'proud'
  | 'laptop'
  | 'chill'
  | 'jump'
  | 'peek'
  | 'peekUp'
  | 'think'
  | 'angry'
  | 'shield'

const POSE_SRC: Record<MonkeyPose, string> = {
  proud: monkeyProud,
  laptop: monkeyLaptop,
  chill: monkeyChill,
  jump: monkeyJump,
  peek: monkeyPeek,
  peekUp: monkeyPeekUp,
  think: monkeyThink,
  angry: monkeyAngry,
  shield: monkeyShield,
}

interface MonkeyMascotProps {
  pose?: MonkeyPose
  className?: string
  title?: string
}

/**
 * Official monkey mascot supplied by the portfolio owner.
 * Replaces the previous coral bug mascot across all sections.
 */
export function MonkeyMascot({
  pose = 'proud',
  className = 'h-20 w-20',
  title = 'Maskot monyet Julltwn berkacamata hitam dan headphone hijau',
}: MonkeyMascotProps) {
  return (
    <img
      src={POSE_SRC[pose]}
      alt={title}
      draggable={false}
      className={`object-contain select-none ${className}`.trim()}
    />
  )
}
