import React, { useState, useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import userService from '../../services/userService';

/**
 * Displays a user's avatar and name based on their ID.
 */
const UserDisplay = ({ userId }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isLogin = true;

        const fetchUser = async () => {
            if (!userId) return;
            try {
                const userData = await userService.getUser(userId);

                if (isLogin) {
                    if (userData && !userData.error) {
                        setUser(userData);
                    }
                    setLoading(false);
                }
            } catch (error) {
                console.error("Failed to fetch user", error);
                if (isLogin) setLoading(false);
            }
        };

        fetchUser();
        return () => { isLogin = false };
    }, [userId]);

    if (loading) {
        return <Text>Loading...</Text>;
    }

    if (!user) {
        return <Text>Unknown User</Text>;
    }

    const displayName = `${user.firstName} ${user.lastName}`;

    return (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image
                source={{ uri: user.image }}
                style={{ width: 25, height: 25, borderRadius: 14 }}
            />
            <Text style={{ marginLeft: 5 }} numberOfLines={1} ellipsizeMode="tail">
                {displayName}
            </Text>
        </View>
    );
};

export default UserDisplay;