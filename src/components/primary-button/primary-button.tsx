import React, {memo} from 'react';
import {
  StyleProp,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {colors} from '../../constants';
import styles from './styles';

//-------------------------------------------------
interface IButtonProps {
  onPress?: () => void;
  title: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  textStyle?: StyleProp<TextStyle>;
  childrenLeft?: React.ReactNode;
}
//-------------------------------------------------

const PrimaryButton = memo(
  ({
    onPress,
    title,
    style,
    textStyle,
    disabled,
    childrenLeft,
  }: IButtonProps) => {
    return (
      <TouchableOpacity
        disabled={disabled}
        activeOpacity={0.9}
        style={[
          styles.container,
          disabled && {backgroundColor: colors.lightestGray},
          style,
        ]}
        onPress={onPress}>
        <View style={styles.titleWrapper}>
          {childrenLeft && <View style={styles.icon}>{childrenLeft}</View>}
          <Text
            style={[
              styles.title,
              disabled && {color: colors.lightGray},
              textStyle,
            ]}>
            {' '}
            {title}
          </Text>
        </View>
      </TouchableOpacity>
    );
  },
);

export default PrimaryButton;
