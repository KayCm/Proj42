import React from "react";
import LottieView from "lottie-react-native";
import {appSize } from "../../Components/GStyles";

export default function ButtonAnimation(props:any) {
    return (<LottieView containerStyle={{height:appSize(100),width:appSize(200)}} source={require("./Button.json")}style={{width: "100%", height: "100%"}} autoPlay loop/>);
}