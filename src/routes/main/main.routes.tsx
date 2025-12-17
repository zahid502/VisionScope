import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React, {memo} from 'react';
import {ScreenEnum} from '../../constants';
import {HistoryDetailsScreen} from '../../screens';
import {MainNavParamList} from '../param-list';
import MainBottomTabNav from './main-bottom-tabs.routes';

const AdminNav = memo(() => {
  const {Navigator, Screen} = createNativeStackNavigator<MainNavParamList>();

  return (
    <Navigator
      initialRouteName={'MainBottomTabNav'}
      screenOptions={{headerShown: false}}>
      <Screen name="MainBottomTabNav" component={MainBottomTabNav} />

      <Screen
        name={ScreenEnum.HistoryDetails}
        component={HistoryDetailsScreen}
      />
    </Navigator>
  );
});

export default AdminNav;
