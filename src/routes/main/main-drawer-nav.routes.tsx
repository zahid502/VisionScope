import {createDrawerNavigator} from '@react-navigation/drawer';
import React from 'react';
import {Drawer} from '../../components';
import {DrawerNavParamList} from '../param-list';
import MainNav from './main.routes';

const {Navigator, Screen} = createDrawerNavigator<DrawerNavParamList>();
const MainDrawerNav = () => {
  return (
    <Navigator
      drawerContent={() => <Drawer />}
      screenOptions={{
        headerShown: false,
        drawerType: 'back',
        swipeEnabled: false,

        drawerStyle: {
          width: 280, // Set your fixed drawer width here
        },
      }}>
      <Screen name={'MainHome'} component={MainNav} />
    </Navigator>
  );
};

export default MainDrawerNav;
