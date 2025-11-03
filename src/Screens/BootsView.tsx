import {TouchableOpacity, View,Text} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import GStyles, {WINDOW_HEIGHT, WINDOW_WIDTH} from "../Components/GStyles";
import {useEffect} from "react";
import LoaderAnimation from "../Resources/Lotties/LoaderAnimation";

function BootsView(props) {



    useEffect(()=>{
        setTimeout(()=>{
            props.navigation.replace('AppBottomTab')
        },1000)
    },[])


    const insets = useSafeAreaInsets();
    return(<View style={{flex:1,paddingTop:insets.top,backgroundColor:'#EA4335'}}>
    {/*return(<View style={{flex:1,paddingTop:insets.top,backgroundColor:'#fff',alignItems:'flex-end'}}>*/}
        <View style={[GStyles.ph12,{width:'100%',alignItems:'flex-end'}]}>
            <TouchableOpacity onPress={()=>{
                props.navigation.replace('AppBottomTab')
            }}>
                <Text style={{color:'#fff',fontStyle:12,fontWeight:'600'}}>Skip</Text>
            </TouchableOpacity>
        </View>

        <LoaderAnimation style={{marginTop:WINDOW_HEIGHT/2-WINDOW_WIDTH/2-100}} />
    </View>)
}

export default BootsView