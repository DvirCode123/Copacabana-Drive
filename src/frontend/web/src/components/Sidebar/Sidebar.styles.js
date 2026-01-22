import { StyleSheet, Dimensions } from 'react-native';
import { COLORS, SPACING, FONT_SIZES } from '../../theme';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor:'rgba(0,0,0,0.3)',
  },

  sidebar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: width*0.7,
    backgroundColor: COLORS.background,
    paddingTop:SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },

  brandContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },

  logo: {
    width: 140,
    height: 50,
  },

  newBtnWrapper:{
    marginBottom: SPACING.lg,
  },

  newBtn: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: SPACING.sm,
    alignItems:'center',
  },

  newBtnText:{
    fontWeight: FONT_SIZES.semiBold,
    color: COLORS.title,
  },

  dropdown: {
    marginTop: SPACING.sm,
    backgroundColor: COLORS.accent,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  dropdownItem: {
    padding: SPACING.md,
  },

  dropdownText: {
    color: COLORS.title,
    fontSize: FONT_SIZES.standard,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
  },

  nav:{
    flex: 1,
    marginTop: SPACING.md,
  },

  navItem: {
    padding: SPACING.md,
    borderRadius: 10,
    marginBottom: SPACING.xs,
  },

  navItemActive: {
    backgroundColor: COLORS.cardBg,
  },

  navText: {
    color: COLORS.secondary,
    fontSize: FONT_SIZES.standard,
  },

  navTextActive:{
    color: COLORS.title,
    fontWeight: FONT_SIZES.semiBold,
  },

  themeBtn: {
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },

  themeText: {
    color: COLORS.title,
    fontWeight: FONT_SIZES.lightBold,
  },

  input: {
    backgroundColor: COLORS.input,
    borderRadius: 8,
    padding:SPACING.md,
    fontSize: FONT_SIZES.standard,
  },
});
