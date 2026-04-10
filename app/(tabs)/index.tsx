import {ScrollView, StyleSheet, Text, View} from 'react-native';


export default function HomeScreen() {
    return (
        <ScrollView style={styles.container}>
            <View>
                {Array.from({length:50},(_,index)=>(
                    <Text style={styles.textItem} key={index}>This is Item {index + 1}</Text>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 10,
        backgroundColor: '#F5F5F5',
    },
    textItem:{
        marginVertical: 16,
        fontSize:18
    }
});
