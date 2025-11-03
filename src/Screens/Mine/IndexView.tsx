import {ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
// import {useSafeAreaInsets} from "react-native-safe-area-context";
import GStyles, {appSize} from "../../Components/GStyles";
import {useSafeAreaInsets} from "react-native-safe-area-context";
// import {LaunchIcon} from "../../Resources/Svgs/LaunchIcon";

function IndexView(props:any) {

    const insets = useSafeAreaInsets();
    return(<ImageBackground source={require('../../Resources/bg.png')} style={[GStyles.ph12,GStyles.ac,{flex:1,paddingTop:insets.top}]}>
        <ScrollView>
            <View style={{backgroundColor:'#fff',width:'100%',height:appSize(300),borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}}>

            </View>

            <View style={[GStyles.row,GStyles.jcBetween,{marginTop:appSize(12),gap:appSize(12),width:'100%',height:appSize(64)}]}>
                <View style={{backgroundColor:'#fff',height:'100%',width:'70%',borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}}></View>
                <View style={{backgroundColor:'#fff',height:'100%',flex:1,borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}}></View>
            </View>

            <View style={[GStyles.row,GStyles.jcBetween,{marginTop:appSize(12),gap:appSize(12),width:'100%',height:appSize(64)}]}>
                <View style={{backgroundColor:'#fff',height:'100%',width:'50%',borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}}></View>
                <TouchableOpacity onPress={()=>{
                    props.navigation.push('SelfieImageList')
                }} style={{backgroundColor:'#fff',height:'100%',flex:1,borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}}></TouchableOpacity>
            </View>
        </ScrollView>
    </ImageBackground>)
}

export default IndexView