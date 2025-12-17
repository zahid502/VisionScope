import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import React from 'react';
import {Platform, Pressable, StyleSheet, Text} from 'react-native';
import {colors, fonts, ScreenEnum, VectorIcons} from '../../constants';
import {DashboardScreen, HistoryScreen} from '../../screens';
import {MainBottomTabsNavParamList} from '../param-list';

const {Navigator, Screen} =
  createBottomTabNavigator<MainBottomTabsNavParamList>();

const MainBottomTabNav: React.FC = () => {
  return (
    <Navigator
      initialRouteName={ScreenEnum.Dashboard}
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.background,
        tabBarInactiveTintColor: colors.white,
        tabBarStyle: styles.tabBarStyle,
        tabBarLabelStyle: styles.label,
        tabBarShowLabel: false,
        tabBarButton: (props: any) => (
          <Pressable {...props} android_ripple={{color: 'transparent'}} />
        ),
        tabBarIcon: ({focused, color, size = 24}) => {
          switch (route.name) {
            case ScreenEnum.Dashboard: {
              return focused ? (
                <>
                  <VectorIcons.MaterialCommunity
                    name="home"
                    color={colors.primary}
                    size={20}
                  />

                  <Text style={styles.labelActive}>{'Dashboard'}</Text>
                </>
              ) : (
                <>
                  <VectorIcons.MaterialCommunity
                    name="home"
                    color={colors.yellowDark}
                    size={20}
                  />
                  <Text style={styles.label}>{'Dashboard'}</Text>
                </>
              );
            }

            case ScreenEnum.History: {
              return focused ? (
                <>
                  <VectorIcons.MaterialCommunity
                    name="home"
                    color={colors.primary}
                    size={20}
                  />
                  <Text style={styles.labelActive}>{'History'}</Text>
                </>
              ) : (
                <>
                  <VectorIcons.MaterialCommunity
                    name="home"
                    color={colors.yellowDark}
                    size={20}
                  />
                  <Text style={styles.label}>{'History'}</Text>
                </>
              );
            }
          }
        },
      })}>
      <Screen name={ScreenEnum.Dashboard} component={DashboardScreen} />
      <Screen name={ScreenEnum.History} component={HistoryScreen} />
    </Navigator>
  );
};

export default MainBottomTabNav;

const styles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: colors.white,
    position: 'absolute',
    borderTopWidth: 0.5,
    borderTopColor: colors.lightBorder,
    // height: 85,
    marginBottom: Platform.OS === 'ios' ? -8 : 0,
    paddingTop: 7,
  },
  label: {
    width: 100,
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.SFPRODISPLAY_REGULAR,
    color: colors.primaryDark,
    marginTop: 3,
    textAlign: 'center',
  },
  labelActive: {
    width: 100,
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.SFPRODISPLAY_REGULAR,
    color: colors.primaryDark,
    marginTop: 3,
    textAlign: 'center',
  },
});
