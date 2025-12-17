import {DrawerItem} from '@react-navigation/drawer';
import {DrawerActions, useNavigation} from '@react-navigation/native';
import React from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import VersionInfo from 'react-native-version-info';
import {colors, VectorIcons} from '../../constants';
import styles from './styles';

//-----------------------------------------------------------------
const Drawer = () => {
  const navigation = useNavigation();

  const logout = () => {
    navigation?.dispatch(DrawerActions.closeDrawer());
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ScrollView>
          <View style={styles.drawerItemContainer}>
            <DrawerItem
              pressColor="transparent"
              inactiveTintColor={colors.primary}
              label={({focused, color}) => {
                return (
                  <View style={styles.drawerItem}>
                    <Text style={styles.itemText}>{'Home'}</Text>
                  </View>
                );
              }}
              icon={({color, size}) => (
                <TouchableOpacity onPress={logout}>
                  <VectorIcons.MaterialCommunity
                    name="home"
                    color={colors.primary}
                    size={size}
                  />
                </TouchableOpacity>
              )}
              onPress={logout}
            />
          </View>
        </ScrollView>
      </View>
      <Text style={styles.caption}>Version {VersionInfo.appVersion}</Text>
    </SafeAreaView>
  );
};

export default Drawer;
