import React from "react";
import LottieView from "lottie-react-native";
import {appSize} from "../../Components/GStyles";

export default function BikeAnimation(props:any) {

    return (<LottieView source={require("./Bike.json")} style={[{width:appSize(300), height:appSize(300)},props.style]} autoPlay loop/>);
}