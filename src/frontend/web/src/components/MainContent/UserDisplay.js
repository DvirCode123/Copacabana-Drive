import React, { useState, useEffect } from 'react';
import userService from '../../services/userService';

const UserDisplay = ({ userId }) => {
    const [user, setUser] = useState(null)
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
                    setLoading(false)
                }
            } catch (error) {
                console.error("Failed to fetch user", error);
                if (isLogin) setLoading(false);
            }
        };

        fetchUser();
        return () => { isLogin = false }
    }, [userId]);

    if (loading) {
        return <span className="text-muted" style={{ fontSize: '0.85rem' }}>Loading...</span>;
    }

    if (!user) {
        return <span className="text-muted">Unknown User</span>;
    }

    const avatarStyle = {
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        objectFit: 'cover',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontWeight: 'bold',
        fontSize: '0.8rem',
    };

    const displayName =`${user.firstName} ${user.lastName}`;

    return (
        <div className="d-flex align-items-center gap-2">

            <img
                src={user.image}
                alt={displayName}
                style={avatarStyle}
            />
            <span className="user-name-text">
                {displayName}
            </span>
        </div>
    );
}

export default UserDisplay;