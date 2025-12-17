import {StyleSheet} from 'react-native';
import {colors} from '../../../constants';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 15,
  },
  heading: {
    fontSize: 24,
    color: colors.black,
  },
});

export default styles;
