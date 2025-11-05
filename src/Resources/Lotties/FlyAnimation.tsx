import React from "react";
import LottieView from "lottie-react-native";
import {WINDOW_HEIGHT, WINDOW_WIDTH} from "../../Components/GStyles";

export default function FlyAnimation(props:any) {
    return (<LottieView source={require("./Flying.json")}style={[{width:WINDOW_WIDTH, height:WINDOW_HEIGHT,position: "absolute", top: 0, left: 0, bottom: 0, right: 0},props.style]} autoPlay loop/>);
}