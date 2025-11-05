import React from "react";
import LottieView from "lottie-react-native";
import {appSize, WINDOW_HEIGHT, WINDOW_WIDTH} from "../../Components/GStyles";

export default function ImageAnimation(props:any) {
    return (<LottieView containerStyle={[{height:appSize(100),width:appSize(100)},props.style]} source={require("./Image.json")}style={{width: "100%", height: "100%"}} autoPlay loop/>);
}