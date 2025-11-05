import {ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
// import {useSafeAreaInsets} from "react-native-safe-area-context";
import GStyles, {appSize} from "../../Components/GStyles";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import BikeAnimation from "../../Resources/Lotties/BikeAnimation";
import ImageAnimation from "../../Resources/Lotties/ImageAnimation";
import ButtonAnimation from "../../Resources/Lotties/ButtonAnimation";
// import {LaunchIcon} from "../../Resources/Svgs/LaunchIcon";

function IndexView(props:any) {

    const insets = useSafeAreaInsets();
    return(<ImageBackground source={require('../../Resources/bg.png')} style={[GStyles.ph12,GStyles.ac,{flex:1,paddingTop:insets.top}]}>
        <ScrollView>
            <View style={[GStyles.ac,{backgroundColor:'#fffdddff',overflow:'hidden',width:'100%',height:appSize(200),borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}]}>
                <BikeAnimation />
            </View>

            <View style={[GStyles.row,GStyles.jcBetween,{marginTop:appSize(12),gap:appSize(12),width:'100%',height:appSize(100)}]}>

                <View style={[GStyles.jc,GStyles.ac,{backgroundColor:'#fffdddff',height:appSize(100),flex:1,borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}]}>

                </View>

                <TouchableOpacity onPress={()=>{
                    props.navigation.push('SelfieImageList')
                }} style={{backgroundColor:'#fffdddff',height:appSize(100),width:appSize(100),borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}}>
                    <ImageAnimation />
                </TouchableOpacity>
            </View>

            <View style={[GStyles.jc,GStyles.ac,{width:'100%',height:appSize(100),marginTop:appSize(120)}]}>
                <TouchableOpacity>
                    <ButtonAnimation />
                </TouchableOpacity>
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