import {DrawerActions, useNavigation} from '@react-navigation/native';
import React, {memo} from 'react';
import {StyleProp, Text, TouchableOpacity, View, ViewStyle} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {goBack} from '../../../root-navigation';
import {colors, VectorIcons} from '../../constants';
import styles from './styles';

//-------------------------------------------------
interface CustomHeaderProps {
  title: string;
  style?: StyleProp<ViewStyle>;
  onBackPress?: () => void;
  isBack?: boolean;
  rightChildren?: React.ReactNode;
}
//-------------------------------------------------

const CustomHeader = memo(
  ({title, style, isBack, onBackPress, rightChildren}: CustomHeaderProps) => {
    const navigation = useNavigation();

    const openDrawer = () => {
      navigation?.dispatch(DrawerActions.openDrawer());
    };

    const onGoBackPress = () => {
      if (onBackPress) {
        onBackPress();
      } else {
        goBack();
      }
    };

    return (
      <>
        <SafeAreaView
          style={{backgroundColor: colors.white}}
          edges={{top: 'additive'}}
        />
        <View style={[styles.container, style]}>
          {isBack ? (
            <TouchableOpacity
              style={styles.iconWrapper}
              onPress={onGoBackPress}>
              <VectorIcons.MaterialCommunity
                name="back"
                color={colors.primaryLight}
                size={20}
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.iconWrapper} onPress={openDrawer}>
              <VectorIcons.MaterialCommunity
                name="menu"
                size={30}
                color={colors.metallicBlack}
              />
            </TouchableOpacity>
          )}
          <View style={styles.titleWrapper}>
            <Text style={styles.title}>{title}</Text>
          </View>
          {rightChildren ? (
            <View>{rightChildren}</View>
          ) : (
            <View style={styles.iconWrapper} />
          )}
        </View>
      </>
    );
  },
);

export default CustomHeader;
