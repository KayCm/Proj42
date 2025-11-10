import FastImage from "@d11/react-native-fast-image";
import {useState} from "react";


function AutoImage(props) {

    const [imageHeight, setImageHeight] = useState(0);
    const [imageWidth, setImageWidth] = useState(0);
    return(<FastImage onLoad={(event)=>{
        const {width, height} = event.nativeEvent;
        setImageHeight(height)
        setImageWidth(width)
    }} source={{uri:props.imgUrl,priority: FastImage.priority.high,}} id={"img"} resizeMode={'contain'}
                      style={{width:props.width,height: (props.width/imageWidth)*imageHeight,backgroundColor:'#fff'}}/>)
}

export default AutoImage;