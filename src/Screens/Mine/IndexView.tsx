import {ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
// import {useSafeAreaInsets} from "react-native-safe-area-context";
import GStyles, {appSize} from "../../Components/GStyles";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import BikeAnimation from "../../Resources/Lotties/BikeAnimation";
import ImageAnimation from "../../Resources/Lotties/ImageAnimation";
import ButtonAnimation from "../../Resources/Lotties/ButtonAnimation";
import {useEffect, useState} from "react";
import {mmkvStorage} from "../../Components/Storage";
// import {LaunchIcon} from "../../Resources/Svgs/LaunchIcon";

function IndexView(props:any) {

    const insets = useSafeAreaInsets();

    const [servList,setServList] = useState([])

    useEffect(()=>{
        setServList(JSON.parse(mmkvStorage.getItem('servList') as string))
    },[])


    return(<ImageBackground source={require('../../Resources/bg.png')} style={[GStyles.ph12,GStyles.ac,{flex:1,paddingTop:insets.top}]}>
        <ScrollView>
            <View style={[GStyles.ac,{backgroundColor:'#fffdddff',overflow:'hidden',width:'100%',height:appSize(200),borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}]}>
                <BikeAnimation />
            </View>

            <View style={[GStyles.row,GStyles.jcBetween,{marginTop:appSize(12),gap:appSize(12),width:'100%',height:appSize(100)}]}>

                <TouchableOpacity onPress={()=>{
                    props.navigation.push('Setting')
                }} style={[GStyles.jc,GStyles.ac,{backgroundColor:'#fffdddff',height:appSize(100),flex:1,borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}]}>

                </TouchableOpacity>

                <TouchableOpacity onPress={()=>{
                    props.navigation.push('SelfieImageList')
                }} style={{backgroundColor:'#fffdddff',height:appSize(100),width:appSize(100),borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}}>
                    <ImageAnimation />
                </TouchableOpacity>
            </View>

            <View style={{width:'100%'}}>

                {servList.map((value, index, array)=> {
                    const {name, serverAdress} = value
                    return(<TouchableOpacity key={"Touch"+index} onPress={()=>{
                        props.navigation.push('SelfieImageList',{prefix:"http://"+serverAdress})
                    }} style={{backgroundColor:'#fffdddff',height:appSize(44),justifyContent:'center',paddingHorizontal:appSize(12),width:'100%',borderRadius:appSize(10),marginTop:appSize(12),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}}>
                        <Text style={{color:'#000000',fontSize:appSize(12)}}>{name}:{serverAdress}</Text>
                    </TouchableOpacity>)
                })}



            </View>



            {/*<View style={[GStyles.row,GStyles.jcBetween,{marginTop:appSize(12),gap:appSize(12),width:'100%',height:appSize(64)}]}>*/}
            {/*    <View style={{backgroundColor:'#fffdddff',height:'100%',width:'50%',borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}}></View>*/}
            {/*    <TouchableOpacity onPress={()=>{*/}
            {/*        props.navigation.push('SelfieImageList')*/}
            {/*    }} style={{backgroundColor:'#fffdddff',height:'100%',flex:1,borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}}></TouchableOpacity>*/}
            {/*</View>*/}
        </ScrollView>
    </ImageBackground>)
}

export default IndexView