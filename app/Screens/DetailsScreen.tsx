import {StyleSheet, View} from "react-native";

export default function DetailsScreen() {
    return (
        <View style={styles.container}>

        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
    },
    card: {
        width: 120,
        height: 120,
        alignSelf: 'center',
        borderRadius: 10,
    },
});