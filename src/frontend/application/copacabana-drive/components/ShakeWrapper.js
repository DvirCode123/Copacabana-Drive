import React, { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

/**
 * Shake the animation wrapper component for error messages on input fields
 * @param error - whether there is an error
 * @param children - the children elements which will be shaken
 * @param style - the style of the wrapper
 * @returns {JSX.Element}
 * @constructor
 */
export default function ShakeWrapper ({ error, children, style }) {
    const shakeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (error) {
            Animated.sequence([
                Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
                Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
                Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
                Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true })
            ]).start();
        }
    }, [error]);

    return (
        <Animated.View style={[style, { transform: [{ translateX: shakeAnim }] }]}>
            {children}
        </Animated.View>
    );
};