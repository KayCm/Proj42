import GStyles, {appSize} from "../../Components/GStyles";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {ImageBackground, Text, TouchableOpacity, View} from "react-native";
import DataList from "../../Components/DataList";
import FastImage from "@d11/react-native-fast-image";
import {useEffect, useState} from "react";
import {useNavigation} from "@react-navigation/core";

function SelfieImageListView(props) {

    const insets = useSafeAreaInsets(); // npx @react-native-community/cli init AwesomeProject

    const navigation = useNavigation();

    const [PREFIX_URL,setPREFIX_URL] = useState('')

    console.log(props?.route?.params?.type)
    console.log(props?.route?.params?.prefix)

    useEffect(()=>{

        navigation.setOptions({title:props?.route?.params?.type.toUpperCase()})

        if (props?.route?.params?.prefix){
            setPREFIX_URL(props?.route?.params?.prefix)
        }


    },[])

    if (!PREFIX_URL){
        return (<Text style={{color:'#fff'}}>PREFIX URL NULL</Text>)
    }

    function renderRow(item) {


        if (item.item == null){
            return null
        }

        const IMG_PREFIX = PREFIX_URL;

        return(<TouchableOpacity onPress={()=>{
            props.navigation.push('SelfieImageDetail',{param:item.item,prefix:PREFIX_URL})
        }} activeOpacity={0.75}  style={[GStyles.ph12,GStyles.pv12,GStyles.jcBetween,{backgroundColor:'#ffffff',marginTop:appSize(10),borderRadius:appSize(5)}]}>

            <View style={[GStyles.jc,GStyles.ac,{right:0,position:"absolute",zIndex:99,backgroundColor:'red',width:appSize(20),height:appSize(20),borderBottomLeftRadius:appSize(5),borderTopRightRadius:appSize(5)}]}>
                <Text style={{fontSize:appSize(10),fontWeight:'800',color:'#fff'}}>{item.item.category.toUpperCase().substring(0,1)}</Text>
            </View>

            <View style={[GStyles.row,GStyles.ac,GStyles.jcBetween]}>
                <Text style={{fontSize:appSize(12),flex:1}} numberOfLines={1}>[{item.item.image_count}P]{item.item.title}</Text>
            </View>

            <View style={[GStyles.row,GStyles.ac,{gap:appSize(12),marginTop:appSize(10)}]}>
                <FastImage source={{uri:IMG_PREFIX+item.item.image_paths+'1.jpg',priority: FastImage.priority.normal,}} resizeMode="cover" style={{height:80,flex:1,backgroundColor:"#00000050",borderRadius:appSize(5)}}/>
                <FastImage source={{uri:IMG_PREFIX+item.item.image_paths+'2.jpg',priority: FastImage.priority.normal,}} resizeMode="cover" style={{height:80,flex:1,backgroundColor:"#00000050",borderRadius:appSize(5)}}/>
                <FastImage source={{uri:IMG_PREFIX+item.item.image_paths+'3.jpg',priority: FastImage.priority.normal,}} resizeMode="cover" style={{height:80,flex:1,backgroundColor:"#00000050",borderRadius:appSize(5)}}/>
                <FastImage source={{uri:IMG_PREFIX+item.item.image_paths+'4.jpg',priority: FastImage.priority.normal,}} resizeMode="cover" style={{height:80,flex:1,backgroundColor:"#00000050",borderRadius:appSize(5)}}/>
            </View>
        </TouchableOpacity>)
    }

    return(<ImageBackground source={require('../../Resources/bg.png')} style={[GStyles.ph12,GStyles.ac,{flex:1,paddingBottom:insets.bottom}]}>
        <DataList renderRow={renderRow} Category={props?.route?.params?.type} URL={PREFIX_URL+"/imgs"}/>
    </ImageBackground>)
}

export default SelfieImageListView