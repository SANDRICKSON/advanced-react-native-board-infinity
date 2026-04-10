import {Dimensions,StyleSheet, Animated, View,Button} from 'react-native';
import {useEffect, useRef} from "react";
import {opacity} from "react-native-reanimated/src/Colors";


const numColumns = 3;

export default function HomeScreen() {

    const fadeAnim = useRef(new Animated.Value(0)).current;

    const fadeIn = () => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
        }).start()
    }


    const fadeOut = () => {
        Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
        }).start()
    }

    useEffect(() => {

        fadeIn();
    }, []);
    return (
        <View style={styles.container}>
            <Animated.View style={[styles.fadingContainer, {opacity:fadeAnim}]}>
                <View style={[styles.buttonContainer]}>
                    <Button title="Fade In" onPress={() => fadeIn()}></Button>
                    <Button title="Fade Out" onPress={() => fadeOut()}></Button>
                </View>
            </Animated.View>
        </View>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
    },
    fadingContainer: {
        padding:20,
        backgroundColor: 'powderblue',
    },

    buttonContainer: {
        flexDirection: 'row',
        marginTop:20
    }
});