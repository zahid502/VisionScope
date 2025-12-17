import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../constants';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  userInfoSection: {
    alignItems: 'center',
    paddingBottom: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.gray,
    paddingTop: 10,
  },
  userName: {
    fontSize: 14,
    lineHeight: 18,
    color: colors.black,
    fontFamily: fonts.SFPRODISPLAY_MEDIUM,
    paddingTop: 8,
  },
  userEmail: {
    fontSize: 14,
    lineHeight: 18,
    color: colors.metallicBlack,
    fontFamily: fonts.SFPRODISPLAY_REGULAR,
    paddingTop: 2,
  },
  drawerItemContainer: {
    paddingTop: 20,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemText: {
    color: colors.primaryDark,
    fontSize: 16,
    width: 190,
    fontFamily: fonts.SFPRODISPLAY_MEDIUM,
  },
  caption: {
    fontSize: 12,
    color: colors.metallicBlack,
    textAlign: 'center',
    fontFamily: fonts.SFPRODISPLAY_BOLD,
    paddingVertical: 10,
  },
});

export default styles;
