import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {StatusBar} from 'react-native';
import {isReadyRef, navigationRef, routeNameRef} from '../../navigation-helper';
import {ToastView} from '../components';
import MainDrawerNav from './main/main-drawer-nav.routes';

//-----------------------------------------------

const Routes = () => {
  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => {
        routeNameRef.current = navigationRef?.current?.getCurrentRoute()?.name;
        isReadyRef.current = true;
      }}>
      <ToastView />

      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={'dark-content'}
      />

      <MainDrawerNav />
    </NavigationContainer>
  );
};

export default Routes;
