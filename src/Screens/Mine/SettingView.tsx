import {Text, TextInput, TouchableOpacity, View} from "react-native";
import GStyles, {appSize, WINDOW_WIDTH} from "../../Components/GStyles";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {useEffect, useState} from "react";
import {mmkvStorage} from "../../Components/Storage";

function SettingView(props:any) {

    const insets = useSafeAreaInsets();

    const [servName,setServName] = useState('')
    const [servAddress,setServAddress] = useState('')
    const [servList,setServList] = useState([])

    useEffect(()=>{
        const listStr = mmkvStorage.getItem('servList')
        if (listStr){
            setServList(JSON.parse(listStr as string))
        }
    },[])


    // const serverList = []

    const addInArr =(arr:[],obj:any)=>{

        const newList = [...arr,obj]

        return newList;

    }

    const delWithName = (arr:[],name:String) => {

        const index = arr.findIndex(item => item.name === name);
        if (index > -1) {
            arr.splice(index, 1); // 删除该元素
        }
        return arr
    }

    return(<View style={[GStyles.ph12,GStyles.ac,{flex:1,paddingTop:insets.top}]}>

        <TextInput onChangeText={text => {
            setServName(text)
        }} value={servName} style={{marginTop:appSize(5),fontSize:13,color:'#000000',backgroundColor:"#ffffff",width:'100%',height:appSize(44),borderRadius:appSize(2),paddingHorizontal:appSize(6)}}  placeholder={'Name'}/>
        <TextInput onChangeText={text => {
            setServAddress(text)
        }} value={servAddress} style={{marginTop:appSize(8),color:'#000000',backgroundColor:"#ffffff",width:'100%',height:appSize(44),borderRadius:appSize(2),paddingHorizontal:appSize(6)}}  placeholder={'Server'}/>

        <TouchableOpacity onPress={()=>{

            const newList = addInArr(servList,{
                name:servName,
                serverAdress:servAddress
            })

            setServList(newList)
            mmkvStorage.setItem("servList",JSON.stringify(newList))

            setServName('')
            setServAddress('')
        }} style={[{width:WINDOW_WIDTH/2,height:appSize(40),backgroundColor:'#EA4335',borderRadius:appSize(5),marginTop:appSize(12)},GStyles.ac,GStyles.jc]}>
            <Text style={{color:'#fff',fontWeight:'600'}}>Apply</Text>
        </TouchableOpacity>

        <View style={{marginTop:appSize(20),width:'100%',gap:appSize(10)}}>
            {servList.map((value, index, array)=>{
                const {name,serverAdress} = value
                return(<View key={"btn"+index} style={[GStyles.jcBetween,GStyles.row,GStyles.ac,{backgroundColor:'#fff',gap:appSize(2.5),borderRadius:appSize(2.5),width:'100%',height:appSize(64),paddingHorizontal:appSize(10)}]} >
                    <View>
                        <Text>{name}</Text>
                        <Text>{serverAdress}</Text>
                    </View>


                    <TouchableOpacity onPress={()=>{
                        const newList = delWithName(servList,name)
                        setServList(newList)
                        mmkvStorage.setItem("servList",JSON.stringify(newList))
                    }}>
                        <Text>Delete</Text>
                    </TouchableOpacity>
                </View>)
            })}
        </View>


    </View>)
}

export default SettingView