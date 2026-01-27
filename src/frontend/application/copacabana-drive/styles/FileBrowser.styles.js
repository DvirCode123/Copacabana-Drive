import { StyleSheet } from "react-native";
import { SPACING, FONT_SIZES } from "./Theme";

export const getStyles = (theme) => StyleSheet.create({
    container: {
    flex: 1,
    width: '100%', // חובה כדי שייפרס לרוחב
    alignItems: 'stretch', // במקום center, כדי שהילדים יתפסו את כל הרוחב
}
})