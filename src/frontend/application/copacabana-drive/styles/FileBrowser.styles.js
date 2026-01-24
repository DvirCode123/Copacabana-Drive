import { StyleSheet } from "react-native";
import { SPACING, FONT_SIZES } from "./Theme";

export const getStyles = (theme) => StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.accent,
    }
})