import { Tabs } from 'expo-router'
import { View, Image } from 'react-native'
import { styles } from '../../styles/tabs._layout.styles'
import { COLORS } from '../../styles/Theme';

import HomeIcon from '../../assets/icons/house-door-fill.png';
import StarIcon from '../../assets/icons/star.png';
import PeopleIcon from '../../assets/icons/people.png';

const TabIcon = ({ IconComponent, focused, color, pngSource }) => {
    return (
        <View style={[
            styles.iconContainer,
            focused && styles.activeIconContainer
        ]}>
            <Image
                source={IconComponent}
                style={{ width: 22, height: 22, tintColor: color }}
                resizeMode="contain"
            />
        </View>
    );
};

export default function TabsLayout() {
    return (
            <Tabs screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarLabelStyle: styles.tabBarLabel,
                tabBarActiveTintColor: COLORS.title,
                tabBarInactiveTintColor: COLORS.secondary
            }}>
                <Tabs.Screen name={"index"} options={{
                    tabBarLabel: "Files",
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            IconComponent={HomeIcon}
                            focused={focused}
                            color={color}
                        />
                    )
                }} />
                <Tabs.Screen name={"starred"} options={{
                    tabBarLabel: "Starred",
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            IconComponent={StarIcon}
                            focused={focused}
                            color={color}
                        />
                    )
                }} />
                <Tabs.Screen name={"shared"} options={{
                    tabBarLabel: "Shared with me",
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            IconComponent={PeopleIcon}
                            focused={focused}
                            color={color}
                        />
                    )
                }} />
            </Tabs>
    )
}