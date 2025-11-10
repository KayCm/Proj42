import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {DarkTheme, NavigationContainer} from "@react-navigation/native";
import AppBottomTab from "./AppBottomTab";
import ProfileView from "../Screens/Mine/ProfileView";
import BootsView from "../Screens/BootsView";
import SelfieImageListView from "../Screens/Launch/SelfieImageListView";
import SelfieImageDetailView from "../Screens/Launch/SelfieImageDetailView";
import {BlurView} from "@react-native-community/blur";
import {StyleSheet} from "react-native";
import SettingView from "../Screens/Mine/SettingView";


export default function AppNavigator() {

    const Stack = createNativeStackNavigator();
    return (<NavigationContainer theme={DarkTheme}>
        <Stack.Navigator initialRouteName="Boot" screenOptions={null}>
            <Stack.Group>
                <Stack.Screen name="Boot" component={BootsView} options={{headerShown:false,animation:'fade'}} />
                <Stack.Screen name="AppBottomTab" component={AppBottomTab} options={{headerShown:false,animation:'fade'}} />
                <Stack.Screen name="Profile" component={ProfileView} options={{headerShown:true,animation:'slide_from_right',headerBackButtonDisplayMode: "minimal",headerBackTitle:'',}} />
                <Stack.Screen name="SelfieImageList" component={SelfieImageListView} options={{headerBackground: () => (<BlurView tint="dark" intensity={100} style={StyleSheet.absoluteFill}/>),headerShown:true,headerTitleAlign:'center',animation:'slide_from_right',headerBackButtonDisplayMode: "minimal",title:'Selfie',}} />
                <Stack.Screen name="SelfieImageDetail" component={SelfieImageDetailView} options={{headerBackground: () => (<BlurView tint="dark" intensity={100} style={StyleSheet.absoluteFill}/>),headerShown:true,headerTitleAlign:'center',animation:'slide_from_right',headerBackButtonDisplayMode: "minimal",title:'Selfie',}} />
                <Stack.Screen name="Setting" component={SettingView} options={{headerBackground: () => (<BlurView tint="dark" intensity={100} style={StyleSheet.absoluteFill}/>),headerShown:true,headerTitleAlign:'center',animation:'slide_from_right',headerBackButtonDisplayMode: "minimal",title:'Settings',}} />
            </Stack.Group>
        </Stack.Navigator>
    </NavigationContainer>)
}
