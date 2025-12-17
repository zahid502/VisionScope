import React from 'react';
import {ScrollView, Text} from 'react-native';
import {CustomHeader} from '../../../components';
import {ScreenEnum} from '../../../constants';
import styles from './styles';

const DashboardScreen = () => {
  return (
    <>
      <CustomHeader title={ScreenEnum.Dashboard} />
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <Text style={styles.heading}>Dashboard Screen</Text>
      </ScrollView>
    </>
  );
};

export default DashboardScreen;
