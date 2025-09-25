import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import {
  CircleChevronLeft,
  CircleChevronRight,
  Menu,
  LucideProps,
} from 'lucide-react-native';

const icons = {
  'circle-chevron-left': CircleChevronLeft,
  'circle-chevron-right': CircleChevronRight,
  menu: Menu,
};

type IconName = keyof typeof icons;

type Props = TouchableOpacityProps & {
  name: IconName;
};

export function ButtonIcon({ name, ...rest }: Props) {
  const Icon = icons[name];

  return (
    <TouchableOpacity {...rest}>
      <Icon />
    </TouchableOpacity>
  );
}
