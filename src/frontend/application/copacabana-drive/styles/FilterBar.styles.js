import { StyleSheet } from "react-native";
import { COLORS, SPACING, FONT_SIZES } from "../styles/Theme.js";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: SPACING.sm,
    alignItems:"center",
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "transparent",
  },

  activeButton:{
    backgroundColor: COLORS.cardBg,
    borderColor: COLORS.primary,
  },

  buttonText: {
    fontSize:FONT_SIZES.small,
    fontWeight:FONT_SIZES.lightBold,
    color: COLORS.title,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },

  dropdown: {
    width: 220,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.sm,
    elevation: 6,
  },

  dropdownItem:{
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius:8,
  },

  dropdownItemActive: {
    backgroundColor: COLORS.cardBg,
  },

  dropdownText: {
    fontSize:FONT_SIZES.small,
    color: COLORS.title,
  },

  activeText: {
    fontWeight:FONT_SIZES.semiBold,
  },

  header: {
    fontSize: FONT_SIZES.small,
    color:COLORS.secondary,
    marginVertical:SPACING.xs,
    fontWeight: FONT_SIZES.lightBold,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: SPACING.sm,
  },
});

export default styles;
