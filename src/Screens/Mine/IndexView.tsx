import {ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
// import {useSafeAreaInsets} from "react-native-safe-area-context";
import GStyles, {appSize, WINDOW_WIDTH} from "../../Components/GStyles";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import BikeAnimation from "../../Resources/Lotties/BikeAnimation";
import ImageAnimation from "../../Resources/Lotties/ImageAnimation";
import ButtonAnimation from "../../Resources/Lotties/ButtonAnimation";
import {useEffect, useState} from "react";
import {mmkvStorage} from "../../Components/Storage";
// import * as console from "console";
// import {LaunchIcon} from "../../Resources/Svgs/LaunchIcon";

function IndexView(props:any) {

    const insets = useSafeAreaInsets();

    const [servList,setServList] = useState([])

    useEffect(()=>{
        const listStr = mmkvStorage.getItem('servList')
        console.log(listStr)
        if (listStr){
            setServList(JSON.parse(listStr as string))
        }
    },[])



    return(<ImageBackground source={require('../../Resources/bg.png')} style={[GStyles.ph12,GStyles.ac,{flex:1,paddingTop:insets.top}]}>
        <ScrollView>
            <View style={[GStyles.ac,{backgroundColor:'#fffdddff',overflow:'hidden',width:'100%',height:appSize(200),borderRadius:appSize(10),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}]}>
                <BikeAnimation />
            </View>

            <View style={{width:'100%'}}>

                {servList.map((value, index, array)=> {
                    const {name, serverAdress} = value
                    return(<View key={"Touch"+index}  style={[GStyles.row,GStyles.ac,GStyles.jcBetween,{backgroundColor:'#fffdddff',height:appSize(44),paddingHorizontal:appSize(12),width:'100%',borderRadius:appSize(10),marginTop:appSize(12),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}]}>

                        <View style={[GStyles.row,GStyles.ac]}>
                            <Text style={{color:'#000000',fontSize:appSize(12)}}>{name}:{serverAdress}</Text>
                        </View>


                        <View style={[GStyles.row,GStyles.ac,{gap:appSize(5)}]}>

                            <TouchableOpacity style={[{backgroundColor:'#EA433590',width:appSize(50),height:appSize(22),borderRadius:appSize(5)},GStyles.jc,GStyles.ac]} onPress={()=>{
                                props.navigation.push('SelfieImageList',{prefix:"http://"+serverAdress,type:'Digest'})
                            }}>
                                <Text style={{color:"#fff",fontSize:appSize(12)}}>Digest</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={[{backgroundColor:'#EA433590',width:appSize(50),height:appSize(22),borderRadius:appSize(5)},GStyles.jc,GStyles.ac]} onPress={()=>{
                                props.navigation.push('SelfieImageList',{prefix:"http://"+serverAdress,type:'MyLove'})
                            }}>
                                <Text style={{color:"#fff",fontSize:appSize(12)}}>MyLove</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={[{backgroundColor:'#EA433590',width:appSize(50),height:appSize(22),borderRadius:appSize(5)},GStyles.jc,GStyles.ac]} onPress={()=>{
                                props.navigation.push('SelfieImageList',{prefix:"http://"+serverAdress,type:'Original'})
                            }}>
                                <Text style={{color:"#fff",fontSize:appSize(12)}}>Original</Text>
                            </TouchableOpacity>

                        </View>
                    </View>)
                })}


                <TouchableOpacity onPress={()=>{
                    props.navigation.push('Setting')
                }} style={[GStyles.row,GStyles.ac,GStyles.jc,{backgroundColor:'#fffdddff',height:appSize(44),paddingHorizontal:appSize(12),width:WINDOW_WIDTH-appSize(24),borderRadius:appSize(10),marginTop:appSize(12),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}]}>
                    <Text style={{color:'#000000',fontSize:appSize(14)}}>Add Server</Text>

                </TouchableOpacity>


                <TouchableOpacity onPress={()=>{
                    const listStr = mmkvStorage.getItem('servList')
                    if (listStr){
                        setServList(JSON.parse(listStr as string))
                    }
                }} style={[GStyles.row,GStyles.ac,GStyles.jc,{backgroundColor:'#fffdddff',height:appSize(44),paddingHorizontal:appSize(12),width:'100%',borderRadius:appSize(10),marginTop:appSize(12),borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060'}]}>
                    <Text style={{color:'#000000',fontSize:appSize(14)}}>Refresh</Text>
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