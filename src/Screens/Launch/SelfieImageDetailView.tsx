import { ScrollView, View,Text} from "react-native";
import GStyles, {appSize, WINDOW_HEIGHT, WINDOW_WIDTH} from "../../Components/GStyles";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {useNavigation} from "@react-navigation/core";
import {useEffect, useState} from "react";
import AutoImage from "../../Components/AutoImage";

function SelfieImageDetailView(props) {

    const navigation = useNavigation();

    const [prefixUrl,setPrefixUrl] = useState('')



    useEffect(()=>{

        navigation.setOptions({title: props.route.params.param.title})
        if (props?.route?.params?.prefix){
            setPrefixUrl(props?.route?.params?.prefix)
        }
    },[])

    const insets = useSafeAreaInsets();

    return(<View style={[GStyles.ac,{flex:1,paddingBottom:insets.bottom,width:'100%',height:WINDOW_HEIGHT}]}>

        <ScrollView style={{height:WINDOW_HEIGHT}}>
            <View style={[GStyles.ph12]}>
                <Text style={{fontSize:12,color:'#fff'}} numberOfLines={2}>{props.route.params.param.title}</Text>
            </View>
            <View style={[GStyles.ph12,GStyles.ac,{flex:1,width:WINDOW_WIDTH,gap:appSize(10),marginTop:appSize(12)}]}>
                {new Array(props.route.params.param.image_count).fill(0).map((value, index, array) => {
                    return(<View key={index} >
                        <View style={[GStyles.jc,GStyles.ac,{right:0,position:"absolute",zIndex:99,backgroundColor:'#ffffff50',width:20,height:20,borderBottomLeftRadius:appSize(5)}]}>
                            <Text style={{fontSize:12,color:'#fff'}}>{index+1}</Text>
                        </View>
                        <AutoImage width={WINDOW_WIDTH-appSize(24)} imgUrl={prefixUrl+"/images/"+props.route.params.param.image_paths+(index+1)+'.jpg'} />
                    </View>)
                })}
            </View>
        </ScrollView>
    </View>)
}

export default SelfieImageDetailView;