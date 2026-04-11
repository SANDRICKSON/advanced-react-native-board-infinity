import React, {useEffect, useRef, useState} from "react";
import {RNCamera} from "react-native-camera";
import {Button, PermissionsAndroid, StyleSheet, Text, View} from "react-native";

const App: React.FC = () => {
    const [hasPermission, setHasPermission] = useState<boolean>(false)
    const cameraRef = useRef<RNCamera | null>(null)
    useEffect(() => {
        const checkPermissions = async () => {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA,
                {
                    title:"Camera Permission",
                    message:"This app needs to access your camera",
                    buttonNeutral:"Ask Me Later",
                    buttonNegative:"Cancel",
                    buttonPositive:"Ok",
                }
            )
            setHasPermission(granted === PermissionsAndroid.RESULTS.GRANTED)
        }
        checkPermissions()
    },[])
    const takePicture = async () =>{
        if(cameraRef.current){
            try{
                const data = await cameraRef.current.takePictureAsync();
                console.log(data.uri)
            }catch (error){
                console.error(error)
            }
        }
    }

    if(!hasPermission){
        return (
            <Text>No Access Camera</Text>
        )
    }

    return (
        <View style={styles.container}>
            <RNCamera  style={styles.camera} ref={cameraRef} type={RNCamera.Constants.Type.back}>
                <View>
                    <Button title="Take Picture" onPress={takePicture}></Button>
                </View>
            </RNCamera>
        </View>
    )


}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    camera:{
        flex: 1,

    }
})