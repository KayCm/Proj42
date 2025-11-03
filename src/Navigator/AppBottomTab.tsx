import {View, Text, StyleSheet} from "react-native";
import {useTheme} from "@react-navigation/core";
import {useLinkBuilder} from "@react-navigation/native";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {  PlatformPressable } from '@react-navigation/elements';


import LaunchScreen from "./../Screens/Launch/IndexView"
import MineScreen from "./../Screens/Mine/IndexView"
import {LaunchIcon} from "../Resources/Svgs/LaunchIcon";
import {LaunchIconOn} from "../Resources/Svgs/LaunchIconOn";
import {MineIcon} from "../Resources/Svgs/MineIcon";
import {MineIconOn} from "../Resources/Svgs/MineIconOn";
import {useSafeAreaInsets} from "react-native-safe-area-context";

function AppBottomTabBar({ state, descriptors, navigation }) {
    const { colors } = useTheme();
    const { buildHref } = useLinkBuilder();
    const insets = useSafeAreaInsets();

    return (<View style={{ flexDirection: 'row',position:'absolute',bottom:0,width:'100%',paddingBottom:insets.bottom,justifyContent:'center',alignItems:'center',height:64+insets.bottom }}>
        <View style={{ flexDirection: 'row',height:64,width:'80%',backgroundColor:'#ffffff95',borderRadius:30,borderWidth:StyleSheet.hairlineWidth,borderColor:'#80808060' }}>
            {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                        canPreventDefault: true,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name, route.params);
                    }
                };

                const onLongPress = () => {
                    navigation.emit({
                        type: 'tabLongPress',
                        target: route.key,
                    });
                };
                let Icon:any = null;
                switch (label) {
                    default:
                    case 'Launch':{
                        Icon = isFocused ?  <LaunchIconOn /> : <LaunchIcon />
                        break;
                    }
                    case 'Mine':{
                        Icon = isFocused ?  <MineIconOn /> : <MineIcon />
                        break;
                    }
                }

                return (<PlatformPressable key={index} href={buildHref(route.name, route.params)}
                                           accessibilityState={isFocused ? { selected: true } : {}}
                                           accessibilityLabel={options.tabBarAccessibilityLabel}
                                           testID={options.tabBarButtonTestID}
                                           onPress={onPress}
                                           onLongPress={onLongPress}
                                           style={{ flex: 1,justifyContent:'center',alignItems:'center'}}>
                            {Icon}
                            <Text style={{ color: isFocused ? "#d81e06" : '#1C1C1E',marginTop:6,fontSize:12,fontWeight:isFocused ?"600":"300"}}>
                                {label}
                            </Text>
                    </PlatformPressable>
                );
            })}
        </View>
    </View>)

    // return (<View style={{ flexDirection: 'row',height:64,backgroundColor:'#fff',borderTopColor:'#808080',borderTopWidth:StyleSheet.hairlineWidth }}>
    //         {state.routes.map((route, index) => {
    //             const { options } = descriptors[route.key];
    //             const label =
    //                 options.tabBarLabel !== undefined
    //                     ? options.tabBarLabel
    //                     : options.title !== undefined
    //                         ? options.title
    //                         : route.name;
    //
    //             const isFocused = state.index === index;
    //
    //             const onPress = () => {
    //                 const event = navigation.emit({
    //                     type: 'tabPress',
    //                     target: route.key,
    //                     canPreventDefault: true,
    //                 });
    //
    //                 if (!isFocused && !event.defaultPrevented) {
    //                     navigation.navigate(route.name, route.params);
    //                 }
    //             };
    //
    //             const onLongPress = () => {
    //                 navigation.emit({
    //                     type: 'tabLongPress',
    //                     target: route.key,
    //                 });
    //             };
    //
    //             return (<PlatformPressable key={index} href={buildHref(route.name, route.params)}
    //                                        accessibilityState={isFocused ? { selected: true } : {}}
    //                                        accessibilityLabel={options.tabBarAccessibilityLabel}
    //                                        testID={options.tabBarButtonTestID}
    //                                        onPress={onPress}
    //                                        onLongPress={onLongPress}
    //                                        style={{ flex: 1,justifyContent:'center',alignItems:'center'}}>
    //                     <View style={{height:20,width:20,backgroundColor:'#123'}}></View>
    //                     <Text style={{ color: isFocused ? colors.primary : colors.text,marginTop:5}}>
    //                         {label}
    //                     </Text>
    //                 </PlatformPressable>
    //             );
    //         })}
    //     </View>
    // );
}

export default function AppBottomTab() {
    const Tab = createBottomTabNavigator();
    return (
        <Tab.Navigator tabBar={(props) => <AppBottomTabBar {...props} />}>
            <Tab.Screen name="Launch" component={LaunchScreen} options={{headerShown:false}} />
            <Tab.Screen name="Mine" component={MineScreen} options={{headerShown:false}}  />
        </Tab.Navigator>
    );
}
