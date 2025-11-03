import GStyles, {appSize} from "../../Components/GStyles";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {Image, ImageBackground, Text, TouchableOpacity, View} from "react-native";
import DataList from "../../Components/DataList";


function SelfieImageListView(props) {

    const insets = useSafeAreaInsets(); // npx @react-native-community/cli init AwesomeProject



    function renderRow(item) {
        console.log(item) // pic_path

        if (item.item.type==2){
            return(<View style={{height:appSize(120),paddingHorizontal:appSize(4),paddingVertical:appSize(4),borderStyle:'solid',backgroundColor:'red',marginTop:appSize(10),borderRadius:appSize(10)}}>
                {/*<Text>Package Info</Text>*/}

                <View style={{backgroundColor:'#fff',flex:1,borderRadius:appSize(7.5)}}>
                    <View style={[GStyles.jc,GStyles.ac,{height:appSize(30),width:appSize(80),backgroundColor:'red',borderBottomRightRadius:appSize(10)}]}>
                        <Text>1</Text>
                    </View>
                </View>
            </View>)
        }
        return(<TouchableOpacity onPress={()=>{
            props.navigation.push('SelfieImageDetail')
        }} activeOpacity={0.75}  style={[GStyles.ph12,GStyles.pv12,GStyles.jcBetween,{backgroundColor:'#ffffff',marginTop:appSize(10),borderRadius:appSize(10)}]}>
            <Text style={{fontSize:appSize(12)}} numberOfLines={1}>{item.item.subjectCn}</Text>
            <View style={[GStyles.row,GStyles.ac,{gap:appSize(12),marginTop:appSize(10)}]}>
                <Image source={{uri:item.item.pic_path}} resizeMode="cover" style={{height:80,width:80,backgroundColor:"#123",borderRadius:appSize(5)}}/>
                <Image source={{uri:item.item.pic_path}} resizeMode="cover" style={{height:80,width:80,backgroundColor:"#123",borderRadius:appSize(5)}}/>
                <Image source={{uri:item.item.pic_path}} resizeMode="cover" style={{height:80,width:80,backgroundColor:"#123",borderRadius:appSize(5)}}/>
            </View>
        </TouchableOpacity>)
    }

    return(<ImageBackground source={require('../../Resources/bg.png')} style={[GStyles.ph12,GStyles.ac,{flex:1,paddingBottom:insets.bottom}]}>
        <DataList renderRow={renderRow}/>
    </ImageBackground>)
}

export default SelfieImageListView