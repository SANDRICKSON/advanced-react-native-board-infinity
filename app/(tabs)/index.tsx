import { Dimensions, FlatList, StyleSheet, Text, View } from 'react-native';

const numColumns = 3;

const data = Array.from({ length: 30 }, (_, index) => ({
    key: index.toString(),
    text: `Item ${index + 1}`,
}));

export default function HomeScreen() {
    const renderItem = ({ item }: { item: { key: string; text: string } }) => (
        <View style={styles.gridItem}>
            <Text>{item.text}</Text>
        </View>
    );

    return (
        <FlatList
            data={data}
            renderItem={renderItem}
            numColumns={numColumns}
            keyExtractor={(item) => item.key}
            contentContainerStyle={styles.container}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal:10,
        backgroundColor: '#f5f5f5',
    },
    textItem: {
        marginVertical: 16,
        fontSize: 18,
    },
    gridItem: {
        flex: 1,
        margin: 10,
        backgroundColor: '#fff',
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
        height: Dimensions.get('window').width / numColumns - 20,
    },
});