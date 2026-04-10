import React, { useCallback, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

const ChildComponent = React.memo(
    ({ count, onPress }: { count: number; onPress: () => void }) => {
        console.log("ChildComponent re-rendered");

        return (
            <View style={styles.childContainer}>
                <Text>Child Count: {count}</Text>
                <Button title="Increment Child" onPress={onPress} />
            </View>
        );
    }
);

const ParentComponent = () => {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    const handlePress = useCallback(() => {
        setCount((prev) => prev + 1);
    }, []);

    return (
        <View style={styles.parentContainer}>
            <Text>Parent Count: {count}</Text>

            <Button title="Change Text" onPress={() => setText("Hello React!")} />

            <ChildComponent count={count} onPress={handlePress} />
        </View>
    );
};

export default function Index() {
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>Hello Everyone!</Text>
            <ParentComponent />
        </View>
    );
}

const styles = StyleSheet.create({
    childContainer: {
        marginTop: 20,
        alignItems: "center",
    },
    parentContainer: {
        marginVertical: 20,
        justifyContent: "space-between",
        alignItems: "center",
    },
});