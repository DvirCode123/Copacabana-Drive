import { Tabs } from 'expo-router'
import { View, Image } from 'react-native'
import { styles } from '../../styles/tabs._layout.styles'
import { COLORS } from '../../styles/Theme';
import TabIcon from '../../components/TabIcon';

import HomeIcon from '../../assets/icons/house-door-fill.png';
import StarIcon from '../../assets/icons/star.png';
import PeopleIcon from '../../assets/icons/people.png';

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
                    tabBarLabel: "Home",
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            iconSource={HomeIcon}
                            focused={focused}
                            color={color}
                        />
                    )
                }} />
                <Tabs.Screen name={"starred"} options={{
                    tabBarLabel: "Starred",
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            iconSource={StarIcon}
                            focused={focused}
                            color={color}
                        />
                    )
                }} />
                <Tabs.Screen name={"shared"} options={{
                    tabBarLabel: "Shared with me",
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            iconSource={PeopleIcon}
                            focused={focused}
                            color={color}
                        />
                    )
                }} />
            </Tabs>
    )
}