import React from "react";
import { Stack } from "expo-router";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from "react-native-reanimated";

import { Gesture, GestureDetector } from "react-native-gesture-handler";

export default function Index() {
    const translateX = useSharedValue(0);

    const panGesture = Gesture.Pan()
        .onUpdate((event) => {
            translateX.value = event.translationX;
        })
        .onEnd(() => {
            translateX.value = withSpring(0);
        });

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: translateX.value }],
        };
    });

    return (
        <>
            <Stack.Screen options={{ title: "Home" }} />

            <GestureDetector gesture={panGesture}>
                <Animated.View
                    style={[
                        {
                            width: 100,
                            height: 100,
                            backgroundColor: "blue",
                        },
                        animatedStyle,
                    ]}
                />
            </GestureDetector>
        </>
    );
}