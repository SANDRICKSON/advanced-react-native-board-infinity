import { StyleSheet, Text, View, VirtualizedList } from "react-native";

type Item = {
    id: number;
    name: string;
};

const data: Item[] = Array.from({ length: 1000 }, (_, index) => ({
    id: index,
    name: `Item ${index + 1}`,
}));

const getItem = (data: Item[], index: number): Item => {
    return data[index];
};

const getItemCount = (data: Item[]) => {
    return data.length;
};

export default function OptimizedList() {
    return (
        <View style={styles.container}>
            <VirtualizedList
                data={data}
                initialNumToRender={10}
                getItem={getItem}
                getItemCount={getItemCount}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.itemText}>{item.name}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
    },
    item: {
        padding: 20,
        marginVertical: 8,
        marginHorizontal: 16,
        borderBottomColor: "#ccc",
    },
    itemText: {
        fontSize: 20,
    },
});