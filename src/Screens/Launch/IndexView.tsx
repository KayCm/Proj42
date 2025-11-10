import {ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import GStyles, {appSize} from "../../Components/GStyles";
import {BlurView} from "@react-native-community/blur";
import FlyAnimation from "../../Resources/Lotties/FlyAnimation";


function IndexView(props:any) {

    // adb -s emulator-5554 reverse tcp:8081 tcp:8081

    const insets = useSafeAreaInsets();
    return(<ImageBackground source={require('../../Resources/bg1.png')} style={[GStyles.ph12,GStyles.ac,{flex:1,paddingTop:insets.top}]}>

        <FlyAnimation style={{}} />

        <BlurView
            style={{position: "absolute", top: 0, left: 0, bottom: 0, right: 0}}
            blurType="dark"
            blurAmount={5}
            reducedTransparencyFallbackColor="red"
        />


        {/*<View style={[GStyles.row,GStyles.ac,GStyles.ph12,GStyles.jcBetween,{width:'100%',height:appSize(44)}]}>*/}

        {/*    <TouchableOpacity>*/}
        {/*        <Text style={{fontSize:14,color:'#fff'}}>Func1</Text>*/}
        {/*    </TouchableOpacity>*/}

        {/*    <TouchableOpacity>*/}
        {/*        <Text style={{fontSize:14,color:'#fff'}}>Func2</Text>*/}
        {/*    </TouchableOpacity>*/}

        {/*    <TouchableOpacity>*/}
        {/*        <Text style={{fontSize:14,color:'#fff'}}>Func3</Text>*/}
        {/*    </TouchableOpacity>*/}
        {/*</View>*/}



        {/*<View style={[GStyles.row,{width:'100%',height:'60%'}]}>*/}

        {/*    <View style={{height:'100%',width:'70%',backgroundColor:'#123'}}>*/}

        {/*    </View>*/}

        {/*    <View style={{height:'100%',flex:1,backgroundColor:'#456'}}>*/}

        {/*    </View>*/}

        {/*</View>*/}

        {/*<View style={{width:'100%',flex:1,backgroundColor:'green'}}>*/}

        {/*</View>*/}


    </ImageBackground>)
}

export default IndexView