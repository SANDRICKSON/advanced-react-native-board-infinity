import { Stack } from "expo-router";

export default function App() {
    return (
        <Stack
            screenOptions={{
                gestureEnabled: true,
                animation: "slide_from_right",
            }}
        >
            <Stack.Screen name="Home" />
            <Stack.Screen name="Details" />
        </Stack>
    );
}