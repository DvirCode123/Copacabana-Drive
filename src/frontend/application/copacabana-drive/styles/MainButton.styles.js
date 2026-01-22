import { StyleSheet } from "react-native";
import { COLORS, FONT_SIZES, SPACING} from "./Theme";

export const styles = StyleSheet.create({
    button: {
        backgroundColor: COLORS.secondary,
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.lg,
        borderRadius: SPACING.md,
        alignItems: 'center',
        justifyContent: 'center',
        width: '90%',
    },
    buttonText: {
        color: COLORS.accent,
        fontSize: FONT_SIZES.standard,
        fontWeight: FONT_SIZES.semiBold
    }
})