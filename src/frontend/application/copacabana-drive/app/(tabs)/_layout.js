import { Tabs } from 'expo-router'
import { getStyles } from '../../styles/tabs._layout.styles'
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/ThemeContext';
import TabIcon from '../../components/TabIcon';
import Topbar from '../../components/Topbar';
import { TopbarProvider } from '../../hooks/useTopbar';

import HomeFill from '../../assets/icons/house-door-fill.png';
import HomeOutline from '../../assets/icons/house-door.png';

import StarFill from '../../assets/icons/star-fill.png';
import StarOutline from '../../assets/icons/star.png';

import PeopleFill from '../../assets/icons/people-fill.png';
import PeopleOutline from '../../assets/icons/people.png';
import {useMemo} from "react";
import {View} from "react-native";

export default function TabsLayout() {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);
    const insets = useSafeAreaInsets();


    return (
        <TopbarProvider>
            <View style={{ flex: 1, backgroundColor: theme.background }}>
                <View style={{ paddingTop: insets.top }}>
                    <Topbar/>
                </View>

                <Tabs screenOptions={{
                    headerShown: false,
                    tabBarStyle: {
                        ...styles.tabBar,
                        height: 60 + insets.bottom, 
                        paddingBottom: insets.bottom + 10,
                        backgroundColor: theme.background,    },
                        tabBarItemStyle: {
                        height: 60,
                        paddingTop: 10,
                    },
                    tabBarSafeAreaInsets: { bottom: 0, top: 0, left: 0, right: 0 },
                    tabBarActiveTintColor: theme.title,
                    tabBarInactiveTintColor: theme.secondary
                }}>
                    <Tabs.Screen name={"home"} options={{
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

                    <Tabs.Screen
                        name="recent"
                        options={{
                            href: null,
                            headerShown: false
                        }}
                    />

                    <Tabs.Screen
                        name="trash"
                        options={{
                            href: null,
                            headerShown: false
                        }}
                    />

                </Tabs>
            </View>
        </TopbarProvider>
    )
}