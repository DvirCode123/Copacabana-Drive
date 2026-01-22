import { StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES } from '../../theme';

export default StyleSheet.create({
  topbarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.background,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    height: 70,
  },

  hamburgerBtn:{
    padding: SPACING.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hamburgerLine:{
    width:25,
    height: 3,
    backgroundColor: COLORS.title,
    marginVertical: 2,
    borderRadius: 2,
  },

  searchContainer: {
    flex: 1,
    marginHorizontal:SPACING.md,
    justifyContent: 'center',
  },
  searchPill: {
    flexDirection:'row',
    alignItems:'center',
    backgroundColor: COLORS.input,
    borderRadius: 50,
    paddingHorizontal: SPACING.md,
    height: FONT_SIZES.inputHeight,
  },
  searchInput: {
    flex: 1,
    fontSize: FONT_SIZES.standard,
    color:COLORS.title,
  },
  searchIcon: {
    fontSize: FONT_SIZES.standard,
    color: COLORS.title + '66',
    marginLeft: SPACING.sm,
  },

  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePill:{
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.input,
    borderRadius: 50,
    paddingHorizontal: SPACING.md,
    height: FONT_SIZES.inputHeight,
    maxWidth: 250,
    overflow: 'hidden',
  },
  userName: {
    fontSize: FONT_SIZES.standard,
    fontWeight: FONT_SIZES.lightBold,
    color: COLORS.title,
    marginRight:SPACING.sm,
  },
  profileImg: {
    width: FONT_SIZES.inputHeight - 4,
    height:FONT_SIZES.inputHeight - 4,
    borderRadius: 50,
  },
  logoutBtn:{
    backgroundColor: 'transparent',
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: SPACING.lg,
    height: FONT_SIZES.inputHeight,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  logoutText: {
    fontWeight: FONT_SIZES.semiBold,
    color: COLORS.secondary,
  },
});
