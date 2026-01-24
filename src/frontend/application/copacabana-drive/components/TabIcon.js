import { View, Image } from 'react-native';
import {useTheme} from "../hooks/ThemeContext";
import {useMemo} from "react";
import {getStyles} from "../styles/tabs._layout.styles";

const TabIcon = ({ iconSource, focused, color }) => {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);


    return (
        <View style = {[
            styles.iconContainer,
            focused && styles.activeIconContainer
        ]}>
            <Image
                source={iconSource}
                style={{ width: 20, height: 20, tintColor: color }}
                resizeMode="contain"
            />
        </View>
    )
}

export default TabIcon;