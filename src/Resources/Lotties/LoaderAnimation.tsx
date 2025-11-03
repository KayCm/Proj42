import React from "react";
import LottieView from "lottie-react-native";
import {appSize, WINDOW_HEIGHT, WINDOW_WIDTH} from "../../Components/GStyles";

export default function LoaderAnimation(props:any) {
    return (<LottieView containerStyle={[{height:WINDOW_WIDTH,width:WINDOW_WIDTH,backgroundColor:'#EA4335'},props.style]} source={require("./Loader.json")}style={{width: "100%", height: "100%"}} autoPlay loop/>);
}