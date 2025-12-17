import {DrawerNavigationProp} from '@react-navigation/drawer';
import {RouteProp} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

//-------------------------------------------------------------------
export type MainNavParamList = {
  MainBottomTabNav: undefined;

  HistoryDetails: undefined;
};

export type MainRouteProp<T extends keyof MainNavParamList> = RouteProp<
  MainNavParamList,
  T
>;

export type MainNavigationProp<T extends keyof MainNavParamList> =
  NativeStackNavigationProp<MainNavParamList, T>;

export type MainBottomTabsNavParamList = {
  Dashboard: undefined;
  History: undefined;
};

export type MainBottomTabsRouteProp<
  T extends keyof MainBottomTabsNavParamList,
> = RouteProp<MainBottomTabsNavParamList, T>;

export type MainBottomTabsNavigationProp<
  T extends keyof MainBottomTabsNavParamList,
> = NativeStackNavigationProp<MainBottomTabsNavParamList, T>;

//common
//-------------------------------------------------------------------
export type DrawerNavParamList = {
  Drawer: undefined;
  MainHome: undefined;
};

export type NavigationProps = DrawerNavigationProp<DrawerNavParamList>;
