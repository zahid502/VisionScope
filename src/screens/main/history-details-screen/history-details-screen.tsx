import {ScrollView, Text} from 'react-native';
import {CustomHeader} from '../../../components';
import {ScreenEnum} from '../../../constants';
import styles from './styles';

const HistoryDetailsScreen = () => {
  return (
    <>
      <CustomHeader title={ScreenEnum.HistoryDetails} />
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <Text style={styles.heading}>History Detail Screen</Text>
      </ScrollView>
    </>
  );
};

export default HistoryDetailsScreen;
