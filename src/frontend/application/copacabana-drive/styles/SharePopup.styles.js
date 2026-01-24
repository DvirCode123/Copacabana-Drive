import { StyleSheet } from "react-native";
import { COLORS, SPACING, FONT_SIZES } from "./Theme.js";

export const styles = StyleSheet.create({
  inputGroup: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom:SPACING.lg,
    backgroundColor: COLORS.accent,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xs,
  },

  input: {
    flex:1,
    height:FONT_SIZES.inputHeight,
    paddingHorizontal: SPACING.md,
    fontSize: FONT_SIZES.standard,
    color: COLORS.title,
    backgroundColor: COLORS.input,
    borderRadius: 6,
  },

  shareButton: {
    marginLeft: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    height: FONT_SIZES.inputHeight,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  shareButtonText: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.standard,
    fontWeight:  FONT_SIZES.lightBold,
  },

  container: {
    marginTop: SPACING.md,
  },

  label: {
    fontSize: FONT_SIZES.small,
    fontWeight: FONT_SIZES.semiBold,
    color: COLORS.border,
    marginBottom: SPACING.sm,
  },

  scroll: {
    maxHeight: 250,
  },

  scrollContent: {
    paddingRight: SPACING.sm,
    paddingBottom: 60,
  },

  emptyContainer: {
    marginVertical:SPACING.lg,
    alignItems: "center",
  },

  emptyText: {
    fontSize: FONT_SIZES.small,
    color: COLORS.border,
  },

  row: {
    flexDirection: "row",
    alignItems:"center",
    justifyContent:"space-between",
    padding: SPACING.sm,
    borderRadius: 8,
  },

  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: SPACING.sm,
  },

  avatar:{
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: SPACING.sm,
  },

  textContainer: {
    flexShrink: 1,
  },

  name: {
    fontSize: FONT_SIZES.small,
    fontWeight: FONT_SIZES.semiBold,
    color: COLORS.title,
  },
  username:{
    fontSize: 12,
    color: COLORS.border,
  },

  permissionButton: {
    minWidth: 100,
    paddingVertical:4,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "transparent",
    justifyContent:"center",
    alignItems: "center",
  },

  permissionButtonPressed: {
    backgroundColor:COLORS.cardBg,
  },

  permissionText:{
    fontSize: FONT_SIZES.small,
    fontWeight: FONT_SIZES.lightBold,
    color: COLORS.title,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },

  menu: {
    backgroundColor: COLORS.accent,
    borderRadius: 12,
    width: 220,
    paddingVertical: SPACING.sm,
  },

  menuItem:{
    paddingVertical:  SPACING.sm,
    paddingHorizontal: SPACING.lg,
  },

  menuText: {
    fontSize: FONT_SIZES.standard,
    color: COLORS.title,
  },

  divider: {
    height: 1,
    backgroundColor:COLORS.divider,
    marginVertical: SPACING.xs,
  },

  danger: {
    color: "red",
  },

  primary:{
    color:COLORS.primary,
  },
});
