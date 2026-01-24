import { StyleSheet } from "react-native";
import { FONT_SIZES, SPACING} from "./Theme";

export const getStyles = (theme) => StyleSheet.create({
    button: {
        backgroundColor: theme.secondary,
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.lg,
        borderRadius: SPACING.md,
        alignItems: 'center',
        justifyContent: 'center',
        width: '90%',
    },
    buttonText: {
        color: theme.accent,
        fontSize: FONT_SIZES.standard,
        fontWeight: FONT_SIZES.semiBold
    }
})