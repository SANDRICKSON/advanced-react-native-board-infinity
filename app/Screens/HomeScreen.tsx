import { Button, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
    const router = useRouter();

    // @ts-ignore
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Home Screen</Text>

            <Button
                title="Go to Details"
                onPress={() => router.push("/Screens/DetailsScreen")}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
    },
    text: {
        fontSize: 18,
    },
});