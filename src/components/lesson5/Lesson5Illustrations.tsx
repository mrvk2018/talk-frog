import type { ReactNode } from 'react';
import Svg, { Circle, Ellipse, Path, Rect, Text as SvgText } from 'react-native-svg';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { colors } from '@/theme/theme';

type Props = { name: string; style?: StyleProp<ViewStyle> };

const W = 200;
const H = 240;

function Scene({ children }: { children: ReactNode }) {
  return (
    <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Rect x={0} y={0} width={W} height={H} fill={colors.backgroundAlt} rx={12} />
      {children}
    </Svg>
  );
}

function Person({
  x,
  skin = '#F5D0B5',
  shirt = colors.green,
}: {
  x: number;
  skin?: string;
  shirt?: string;
}) {
  return (
    <>
      <Circle cx={x} cy={72} r={22} fill={skin} />
      <Rect x={x - 26} y={94} width={52} height={70} rx={10} fill={shirt} />
      <Rect x={x - 34} y={100} width={14} height={48} rx={6} fill={shirt} />
      <Rect x={x + 20} y={100} width={14} height={48} rx={6} fill={shirt} />
      <Rect x={x - 18} y={162} width={14} height={52} rx={6} fill="#4A5568" />
      <Rect x={x + 4} y={162} width={14} height={52} rx={6} fill="#4A5568" />
    </>
  );
}

function Girl({ x }: { x: number }) {
  return (
    <>
      <Circle cx={x} cy={70} r={22} fill="#F5D0B5" />
      <Path d={`M${x - 28} ${62} Q${x} ${38} ${x + 28} ${62}`} fill="#5D4037" />
      <Rect x={x - 24} y={94} width={48} height={68} rx={10} fill={colors.blue} />
      <Rect x={x - 32} y={100} width={12} height={44} rx={5} fill="#F5D0B5" />
      <Rect x={x + 20} y={100} width={12} height={44} rx={5} fill="#F5D0B5" />
      <Rect x={x - 14} y={160} width={12} height={54} rx={5} fill="#37474F" />
      <Rect x={x + 2} y={160} width={12} height={54} rx={5} fill="#37474F" />
    </>
  );
}

function Boy({ x }: { x: number }) {
  return (
    <>
      <Circle cx={x} cy={70} r={22} fill="#F5D0B5" />
      <Rect x={x - 20} y={48} width={40} height={12} rx={4} fill="#3E2723" />
      <Rect x={x - 24} y={94} width={48} height={68} rx={10} fill={colors.greenDark} />
      <Rect x={x - 32} y={100} width={12} height={44} rx={5} fill="#F5D0B5" />
      <Rect x={x + 20} y={100} width={12} height={44} rx={5} fill="#F5D0B5" />
      <Rect x={x - 14} y={160} width={12} height={54} rx={5} fill="#37474F" />
      <Rect x={x + 2} y={160} width={12} height={54} rx={5} fill="#37474F" />
    </>
  );
}

export function Lesson5Illustration({ name, style }: Props) {
  let art: ReactNode = null;

  switch (name) {
    case 'girl':
      art = (
        <Scene>
          <Girl x={100} />
        </Scene>
      );
      break;
    case 'boy':
      art = (
        <Scene>
          <Boy x={100} />
        </Scene>
      );
      break;
    case 'kitten':
    case 'dog':
      art = (
        <Scene>
          <Ellipse cx={100} cy={150} rx={50} ry={32} fill="#FFB74D" />
          <Circle cx={78} cy={118} r={16} fill="#FFB74D" />
          <Circle cx={122} cy={118} r={16} fill="#FFB74D" />
          <Circle cx={72} cy={112} r={4} fill="#3E2723" />
          <Circle cx={128} cy={112} r={4} fill="#3E2723" />
          <Path d="M88 130 Q100 138 112 130" stroke="#3E2723" strokeWidth={2} fill="none" />
        </Scene>
      );
      break;
    case 'crowd':
      art = (
        <Scene>
          <Person x={60} shirt={colors.blue} />
          <Person x={100} shirt={colors.green} />
          <Person x={140} shirt="#8D6E63" />
        </Scene>
      );
      break;
    case 'self_point':
      art = (
        <Scene>
          <Person x={100} />
          <Path d="M134 110 L134 75" stroke="#F5D0B5" strokeWidth={10} strokeLinecap="round" />
          <Circle cx={134} cy={68} r={8} fill="#F5D0B5" />
        </Scene>
      );
      break;
    case 'you_point':
      art = (
        <Scene>
          <Person x={80} />
          <Path d="M120 115 L165 100" stroke="#F5D0B5" strokeWidth={10} strokeLinecap="round" />
          <Circle cx={170} cy={98} r={8} fill="#F5D0B5" />
          <Circle cx={170} cy={130} r={28} fill="#E0E0E0" opacity={0.9} />
        </Scene>
      );
      break;
    case 'we_two':
      art = (
        <Scene>
          <Person x={75} shirt={colors.green} />
          <Person x={125} shirt={colors.blue} />
        </Scene>
      );
      break;
    case 'mary_badge':
      art = (
        <Scene>
          <Person x={100} />
          <Rect x={70} y={120} width={60} height={28} rx={6} fill="#FFF" stroke={colors.greenDark} strokeWidth={2} />
          <SvgText x={100} y={139} fontSize={14} fontWeight="700" fill={colors.greenDark} textAnchor="middle">
            Mary
          </SvgText>
        </Scene>
      );
      break;
    case 'you_student':
      art = (
        <Scene>
          <Person x={85} />
          <Path d="M118 112 L158 95" stroke="#F5D0B5" strokeWidth={10} strokeLinecap="round" />
          <Circle cx={165} cy={170} r={35} fill="#E8ECEF" stroke={colors.blueDark} strokeWidth={2} />
        </Scene>
      );
      break;
    case 'point_girl':
      art = (
        <Scene>
          <Person x={70} />
          <Path d="M100 115 L145 100" stroke="#F5D0B5" strokeWidth={10} strokeLinecap="round" />
          <Girl x={155} />
        </Scene>
      );
      break;
    case 'point_boy':
      art = (
        <Scene>
          <Person x={70} />
          <Path d="M100 115 L145 100" stroke="#F5D0B5" strokeWidth={10} strokeLinecap="round" />
          <Boy x={155} />
        </Scene>
      );
      break;
    default:
      art = (
        <Scene>
          <SvgText x={100} y={120} fontSize={16} fill={colors.textSecondary} textAnchor="middle">
            ?
          </SvgText>
        </Scene>
      );
  }

  return <View style={style}>{art}</View>;
}