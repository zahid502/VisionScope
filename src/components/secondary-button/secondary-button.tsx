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
  hideButton?: boolean;
}
//-------------------------------------------------

const SecondaryButton = memo(
  ({
    onPress,
    title,
    style,
    textStyle,
    disabled,
    childrenLeft,
    hideButton,
  }: IButtonProps) => {
    return (
      <>
        {hideButton ? null : (
          <TouchableOpacity
            disabled={disabled}
            activeOpacity={0.9}
            onPress={() => onPress && onPress()}
            style={[
              styles.container,
              disabled && {backgroundColor: colors.lightBorder},
              style,
            ]}>
            <View style={styles.titleWrapper}>
              {childrenLeft && <View style={styles.icon}>{childrenLeft}</View>}
              <Text style={[styles.title, textStyle]}>{title}</Text>
            </View>
          </TouchableOpacity>
        )}
      </>
    );
  },
);

export default SecondaryButton;
