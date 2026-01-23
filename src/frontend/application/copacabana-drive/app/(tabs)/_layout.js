import { Tabs } from 'expo-router'
import { styles } from '../../styles/tabs._layout.styles'
import { COLORS } from '../../styles/Theme';
import TabIcon from '../../components/TabIcon';

import HomeFill from '../../assets/icons/house-door-fill.png';
import HomeOutline from '../../assets/icons/house-door.png';

import StarFill from '../../assets/icons/star-fill.png';
import StarOutline from '../../assets/icons/star.png';

import PeopleFill from '../../assets/icons/people-fill.png';
import PeopleOutline from '../../assets/icons/people.png';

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
                            iconSource={focused ? HomeFill : HomeOutline}
                            focused={focused}
                            color={color}
                        />
                    )
                }} />
                <Tabs.Screen name={"starred"} options={{
                    tabBarLabel: "Starred",
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            iconSource={focused ? StarFill : StarOutline}
                            focused={focused}
                            color={color}
                        />
                    )
                }} />
                <Tabs.Screen name={"shared"} options={{
                    tabBarLabel: "Shared with me",
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            iconSource={focused ? PeopleFill : PeopleOutline}
                            focused={focused}
                            color={color}
                        />
                    )
                }} />
            </Tabs>
    )
}