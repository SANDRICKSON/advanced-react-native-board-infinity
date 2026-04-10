import {Profiler} from "react";
import {FlatList, Text} from "react-native";

const MyList =  () =>{
    const data = Array.from({length:1000},(_,i) =>`Item: ${i +1}`);
    const handleRender = (id:string,phase:string,actualDuration:number) =>{
        console.log(`${id}:${phase} in ${actualDuration}ms`);
    }

    return(
        <Profiler onRender={handleRender} id="MyList">
            <FlatList

            data={data}
            keyExtractor={(item) => item}
            renderItem={({item})=><Text>{item}</Text>}
            getItemLayout={(data,index)=>({
                length:50,
                offset:50 * index,index
            })}
            >

            </FlatList>
        </Profiler>
    )
}