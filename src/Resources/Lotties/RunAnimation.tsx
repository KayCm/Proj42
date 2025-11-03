import React from "react";
import LottieView from "lottie-react-native";
import {WINDOW_HEIGHT, WINDOW_WIDTH} from "../../Components/GStyles";

export default function RunAnimation(props:any) {
    return (<LottieView containerStyle={[{height:WINDOW_HEIGHT,width:WINDOW_WIDTH,backgroundColor:'#EA4335'},props.style]} source={require("./run.json")}style={{width: "100%", height: "100%"}} autoPlay loop/>);
}