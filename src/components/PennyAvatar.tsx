import Svg, { Circle, Path, Ellipse, G } from 'react-native-svg';

import { Colors } from '@/constants/theme';

export type PennyMood =
  | 'happy' // warm default
  | 'wink' // playful / encouraging
  | 'thinking' // untangling a decision
  | 'celebrate' // success moments
  | 'roast'; // eyebrow-raised, blunt mode (BR-6)

interface PennyAvatarProps {
  size?: number;
  mood?: PennyMood;
}

/**
 * Penny — placeholder brand character: a friendly coin with a face.
 * A simple, warm SVG so the demo has personality without external art assets.
 */
export function PennyAvatar({ size = 64, mood = 'happy' }: PennyAvatarProps) {
  // viewBox is 100x100; everything is drawn in that space and scaled.
  const eyeY = 44;
  const leftEyeX = 38;
  const rightEyeX = 62;

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {/* coin body */}
      <Circle cx="50" cy="50" r="46" fill={Colors.butter} />
      <Circle cx="50" cy="50" r="46" fill="none" stroke={Colors.primary} strokeWidth="4" />
      <Circle cx="50" cy="50" r="38" fill="none" stroke={Colors.primary} strokeWidth="2" opacity={0.5} />

      {/* blush */}
      <Ellipse cx="28" cy="58" rx="7" ry="4.5" fill={Colors.primarySoft} opacity={0.9} />
      <Ellipse cx="72" cy="58" rx="7" ry="4.5" fill={Colors.primarySoft} opacity={0.9} />

      {/* eyes */}
      {mood === 'wink' ? (
        <>
          <Path
            d={`M${leftEyeX - 6} ${eyeY} q6 6 12 0`}
            stroke={Colors.text}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <Circle cx={rightEyeX} cy={eyeY} r="5" fill={Colors.text} />
        </>
      ) : mood === 'celebrate' ? (
        <>
          {/* happy closed upward arcs ^ ^ */}
          <Path d={`M${leftEyeX - 6} ${eyeY + 2} q6 -8 12 0`} stroke={Colors.text} strokeWidth="4" strokeLinecap="round" fill="none" />
          <Path d={`M${rightEyeX - 6} ${eyeY + 2} q6 -8 12 0`} stroke={Colors.text} strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <Circle cx={leftEyeX} cy={eyeY} r="5" fill={Colors.text} />
          <Circle cx={rightEyeX} cy={eyeY} r="5" fill={Colors.text} />
          {/* eye sparkle */}
          <Circle cx={leftEyeX + 1.6} cy={eyeY - 1.6} r="1.4" fill={Colors.white} />
          <Circle cx={rightEyeX + 1.6} cy={eyeY - 1.6} r="1.4" fill={Colors.white} />
        </>
      )}

      {/* eyebrow for roast mode (one raised) */}
      {mood === 'roast' && (
        <Path
          d={`M${rightEyeX - 8} ${eyeY - 14} q8 -5 16 -1`}
          stroke={Colors.text}
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      )}

      {/* mouth */}
      <G>
        {mood === 'thinking' ? (
          // small flat/curious mouth, off to one side
          <Path d="M44 70 q6 3 12 0" stroke={Colors.text} strokeWidth="4" strokeLinecap="round" fill="none" />
        ) : mood === 'roast' ? (
          // smirk
          <Path d="M40 70 q12 6 20 -2" stroke={Colors.text} strokeWidth="4" strokeLinecap="round" fill="none" />
        ) : mood === 'celebrate' ? (
          // open happy mouth
          <Path d="M38 66 q12 16 24 0 q-12 6 -24 0 Z" fill={Colors.primaryDark} />
        ) : (
          // warm smile
          <Path d="M38 68 q12 12 24 0" stroke={Colors.text} strokeWidth="4" strokeLinecap="round" fill="none" />
        )}
      </G>
    </Svg>
  );
}
