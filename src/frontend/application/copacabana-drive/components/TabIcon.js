import { View, Image } from 'react-native';
import { styles } from '../styles/tabs._layout.styles';

const TabIcon = ({ iconSource, focused, color }) => {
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