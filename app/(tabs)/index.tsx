import {Dimensions, FlatList, SafeAreaView, StyleSheet,  View} from 'react-native';
import {Button, Card, Provider as PaperProvider, Text} from "react-native-paper";

const numColumns = 3;

export default function HomeScreen() {
    return (
        <PaperProvider>
            <SafeAreaView style={styles.container}>
                <Card style={styles.card}>
                    <Card.Title title="Welcome to React Native Paper"/>
                    <Card.Content>
                        <Text variant="bodyMedium">
                            Welcome to React Native Paper
                        </Text>
                    </Card.Content>
                    <Card.Actions>
                        <Button mode="contained" onPress={() => {
                            console.log('Button pressed');
                        }}>Press Me</Button>
                    </Card.Actions>
                </Card>
            </SafeAreaView>
        </PaperProvider>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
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
    card:{
        backgroundColor: '#fff',
        borderRadius: 5,
        justifyContent:'center',
        alignItems: 'center',
    }
});