import {ScrollView, Text} from 'react-native';
import {CustomHeader} from '../../../components';
import {ScreenEnum} from '../../../constants';
import styles from './styles';

const HistoryScreen = () => {
  return (
    <>
      <CustomHeader title={ScreenEnum.History} />
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <Text style={styles.heading}>History Screen</Text>
      </ScrollView>
    </>
  );
};

export default HistoryScreen;
