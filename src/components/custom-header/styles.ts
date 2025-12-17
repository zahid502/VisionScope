import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../constants';

const styles = StyleSheet.create({
  container: {
    height: 57,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.lightBorder,
  },
  iconWrapper: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    borderRadius: 5,
  },
  titleWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    lineHeight: 22,
    color: colors.black,
    fontFamily: fonts.SFPRODISPLAY_SEMIBOLD,
    textAlign: 'center',
  },
});

export default styles;
